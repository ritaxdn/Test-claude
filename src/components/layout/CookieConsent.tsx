"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import type { Locale } from "@/lib/i18n/config";

// v2 : ajout du pixel Meta. Nouvelle clé pour redemander leur accord aux visiteurs qui avaient accepté l'ancien bandeau.
const KEY = "cellulift-consent-v2"; // "accepted" | "refused"
// Identifiant Google Analytics 4 de Cellulift (surchargeable par la variable NEXT_PUBLIC_GA_ID).
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-0MVP9EQYZ4";
// Identifiant Microsoft Clarity (enregistrements anonymes des visites, cartes de clics).
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID || "ytopy1tfoy";
// Identifiant du pixel Meta (Facebook / Instagram Ads) de Cellulift (surchargeable par NEXT_PUBLIC_META_PIXEL_ID).
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "1987456479328156";
// Clics WhatsApp et téléphone envoyés au pixel Meta comme « Contact » (aucune donnée personnelle).
const META_CLICK_TRACKING = `document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||!window.fbq)return;var h=a.getAttribute('href')||'';if(/wa\\.me|whatsapp/.test(h))fbq('track','Contact',{content_name:'whatsapp'});else if(h.indexOf('tel:')===0)fbq('track','Contact',{content_name:'telephone'});},true);`;

// Clics suivis dans Google Analytics : appel, e-mail, WhatsApp, prise de rendez-vous, boutons vers le formulaire.
const CLICK_TRACKING = `document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';var n=h.indexOf('tel:')===0?'clic_telephone':h.indexOf('mailto:')===0?'clic_email':/wa\\.me|whatsapp/.test(h)?'clic_whatsapp':/cal\\.com/.test(h)?'clic_rendez_vous':/[?&]sujet=/.test(h)?'clic_bouton_contact':null;if(n)gtag('event',n,{lien:h,page:location.pathname});},true);`;

const t = {
  fr: {
    text: "Nous utilisons des cookies de mesure d'audience et de publicité (Google, Meta) pour améliorer le site et nos annonces, uniquement avec votre accord.",
    accept: "Accepter",
    refuse: "Refuser",
    more: "En savoir plus",
  },
  en: {
    text: "We use analytics and advertising cookies (Google, Meta) to improve the website and our ads, only with your consent.",
    accept: "Accept",
    refuse: "Decline",
    more: "Learn more",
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
 * Bandeau de consentement aux cookies. Google Analytics, Clarity et le pixel Meta ne se chargent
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

  const decide = (value: "accepted" | "refused") => {
    try {
      localStorage.setItem(KEY, value);
    } catch {}
    setChoice(value);
  };

  const c = t[locale];
  return (
    <>
      {GA_ID && choice === "accepted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});${CLICK_TRACKING}`}
          </Script>
        </>
      )}
      {CLARITY_ID && choice === "accepted" && (
        <Script id="clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
        </Script>
      )}
      {META_PIXEL_ID && choice === "accepted" && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');${META_CLICK_TRACKING}`}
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
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => decide("accepted")}
              className="glass-strong relative rounded-full px-5 py-2 font-sans text-sm font-medium text-deep transition-colors hover:bg-white"
            >
              {c.accept}
            </button>
            <button
              type="button"
              onClick={() => decide("refused")}
              className="rounded-full border border-deep/20 px-5 py-2 font-sans text-sm text-deep transition-colors hover:bg-white/70"
            >
              {c.refuse}
            </button>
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
