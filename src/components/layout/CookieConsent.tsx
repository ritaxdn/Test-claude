"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Script from "next/script";
import type { Locale } from "@/lib/i18n/config";

const KEY = "cellulift-consent"; // "accepted" | "refused" | "audience" (mesure seule) | "ads" (publicité seule)

/** Mesure d'audience : Google Analytics et Microsoft Clarity. Publicité : pixel Meta. */
const allowsAudience = (v: string | null) => v === "accepted" || v === "audience";
const allowsAds = (v: string | null) => v === "accepted" || v === "ads";
// Identifiant Google Analytics 4 de Cellulift (surchargeable par la variable NEXT_PUBLIC_GA_ID).
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-0MVP9EQYZ4";
// Identifiant du pixel Meta (Facebook / Instagram) de Cellulift (surchargeable par la variable NEXT_PUBLIC_META_PIXEL_ID).
// Chargé uniquement après acceptation des cookies.
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "1987456479328156";
// Identifiant Microsoft Clarity (enregistrements anonymes des visites, cartes de clics).
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID || "ytopy1tfoy";

// Clics suivis dans Google Analytics : appel, e-mail, WhatsApp, prise de rendez-vous, boutons vers le formulaire.
const CLICK_TRACKING = `document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';var n=h.indexOf('tel:')===0?'clic_telephone':h.indexOf('mailto:')===0?'clic_email':/wa\\.me|whatsapp/.test(h)?'clic_whatsapp':/cal\\.com/.test(h)?'clic_rendez_vous':/[?&]sujet=/.test(h)?'clic_bouton_contact':null;if(n)gtag('event',n,{lien:h,page:location.pathname});},true);`;

const t = {
  fr: {
    text: "Nous utilisons des cookies de mesure d'audience et de publicité (Google, Meta, Microsoft), uniquement avec votre accord.",
    accept: "Accepter",
    refuse: "Refuser",
    more: "En savoir plus",
    customize: "Personnaliser",
    audience: "Mesure d'audience",
    audienceText: "Statistiques de visite (Google Analytics) et cartes de clics anonymes (Microsoft Clarity), pour améliorer le site.",
    ads: "Publicité",
    adsText: "Mesure de nos publicités Facebook et Instagram (pixel Meta) et affichage de nos annonces aux visiteurs du site.",
    save: "Enregistrer mes choix",
  },
  en: {
    text: "We use analytics and advertising cookies (Google, Meta, Microsoft), only with your consent.",
    accept: "Accept",
    refuse: "Decline",
    more: "Learn more",
    customize: "Customise",
    audience: "Analytics",
    audienceText: "Visit statistics (Google Analytics) and anonymous click maps (Microsoft Clarity), to improve the website.",
    ads: "Advertising",
    adsText: "Measuring our Facebook and Instagram ads (Meta pixel) and showing our ads to website visitors.",
    save: "Save my choices",
  },
} as const;

/**
 * Script lu avant le premier affichage (dans <head>) : si un choix est déjà enregistré, il marque <html>
 * et le CSS masque le bandeau. Le bandeau peut ainsi être rendu côté serveur, visible dès le premier
 * affichage pour un nouveau visiteur, sans apparaître tardivement (ce qui pénalisait le LCP).
 */
export const CONSENT_PRELOAD = `try{var v=localStorage.getItem("${KEY}");if(v)document.documentElement.setAttribute("data-consent",v)}catch(e){}`;

/** Lit le choix enregistré (le stockage peut être indisponible : navigation privée, etc.). */
function readChoice() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

/**
 * Bandeau de consentement aux cookies. Google Analytics, Microsoft Clarity et le pixel Meta ne se chargent
 * qu'après acceptation. Le lien « Cookies » du pied de page rouvre le bandeau (événement « open-cookie-consent »).
 */
export function CookieConsent({ locale }: { locale: Locale }) {
  // null au rendu serveur : le bandeau fait partie du HTML (masqué par CSS si un choix existe déjà)
  const [choice, setChoice] = useState<string | null>(null);

  useEffect(() => {
    setChoice(readChoice()); // eslint-disable-line react-hooks/set-state-in-effect
    const reopen = () => {
      document.documentElement.removeAttribute("data-consent");
      setChoice(null);
    };
    window.addEventListener("open-cookie-consent", reopen);
    return () => window.removeEventListener("open-cookie-consent", reopen);
  }, []);

  // Pixel Meta : une page vue à chaque changement de page (navigation sans rechargement de Next.js).
  // La première page vue est envoyée par le script d'initialisation.
  const pathname = usePathname();
  const firstPath = useRef(true);
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    (window as unknown as { fbq?: (c: string, e: string) => void }).fbq?.("track", "PageView");
  }, [pathname]);

  const decide = (value: "accepted" | "refused" | "audience" | "ads") => {
    try {
      localStorage.setItem(KEY, value);
    } catch {}
    setChoice(value);
    setCustom(false);
  };

  // Personnaliser : deux cases, décochées par défaut (aucun consentement présumé)
  const [custom, setCustom] = useState(false);
  const [wantAudience, setWantAudience] = useState(false);
  const [wantAds, setWantAds] = useState(false);
  const saveCustom = () =>
    decide(wantAudience && wantAds ? "accepted" : wantAudience ? "audience" : wantAds ? "ads" : "refused");

  const c = t[locale];
  return (
    <>
      {GA_ID && allowsAudience(choice) && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});${CLICK_TRACKING}`}
          </Script>
        </>
      )}
      {META_PIXEL_ID && allowsAds(choice) && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}
        </Script>
      )}
      {CLARITY_ID && allowsAudience(choice) && (
        <Script id="clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
        </Script>
      )}
      {choice === null && (
        <div
          role="dialog"
          aria-live="polite"
          aria-label="Cookies"
          className="cookie-banner glass-strong fixed inset-x-3 bottom-24 z-50 mx-auto max-w-xl rounded-[1.5rem] p-5 sm:bottom-5"
        >
          <p className="font-sans text-sm leading-relaxed text-deep">
            {c.text}{" "}
            <Link href={`/${locale}/privacy`} className="underline underline-offset-2">
              {c.more}
            </Link>
          </p>
          {custom && (
            <fieldset className="mt-4 space-y-3 border-t border-deep/10 pt-4">
              <legend className="sr-only">{c.customize}</legend>
              {[
                { label: c.audience, text: c.audienceText, checked: wantAudience, set: setWantAudience },
                { label: c.ads, text: c.adsText, checked: wantAds, set: setWantAds },
              ].map((o) => (
                <label key={o.label} className="flex cursor-pointer items-start gap-3 font-sans text-sm text-deep">
                  <input
                    type="checkbox"
                    checked={o.checked}
                    onChange={(e) => o.set(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#1d1b26]"
                  />
                  <span>
                    <span className="font-medium">{o.label}</span>
                    <span className="block text-deep-soft">{o.text}</span>
                  </span>
                </label>
              ))}
            </fieldset>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => decide("accepted")} className="btn btn-primary btn-sm">
              {c.accept}
            </button>
            <button type="button" onClick={() => decide("refused")} className="btn btn-secondary btn-sm">
              {c.refuse}
            </button>
            {custom ? (
              <button type="button" onClick={saveCustom} className="btn btn-secondary btn-sm">
                {c.save}
              </button>
            ) : (
              <button type="button" onClick={() => setCustom(true)} className="btn-link ml-1 text-sm underline underline-offset-4" aria-expanded={false}>
                {c.customize}
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}

/** Lien du pied de page pour modifier son choix. */
export function CookieSettingsLink({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event("open-cookie-consent"))} className="hover:text-deep">
      {label}
    </button>
  );
}
