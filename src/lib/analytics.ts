/**
 * Événements Google Analytics et pixel Meta. Sans effet tant qu'ils ne sont pas chargés
 * (pas d'identifiant ou cookies refusés). Aucune donnée personnelle n'est envoyée (ni nom, ni e-mail, ni téléphone).
 */
type Gtag = (command: "event", name: string, params?: Record<string, string | number>) => void;
type Fbq = (command: "track", name: string, params?: Record<string, string | number>) => void;

/** Événements du site → événements standard Meta (optimisation et mesure des publicités Facebook / Instagram). */
const META_EVENTS: Record<string, string> = {
  generate_lead: "Lead",
  whatsapp_click: "Contact",
  phone_click: "Contact",
  newsletter_academy_inscription: "CompleteRegistration",
};

export function track(name: string, params?: Record<string, string | number>) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: Gtag; fbq?: Fbq };
  w.gtag?.("event", name, params);
  const meta = META_EVENTS[name];
  if (meta && w.fbq) {
    // Seulement le parcours (démo, devis, guide…), jamais de donnée personnelle
    const source = params?.parcours ?? params?.source;
    w.fbq("track", meta, source ? { content_name: String(source) } : undefined);
  }
}
