/**
 * Événements Google Analytics (et « Lead » pour le pixel Meta). Sans effet tant qu'ils ne sont pas chargés (pas d'identifiant ou cookies refusés).
 * Aucune donnée personnelle n'est envoyée (ni nom, ni e-mail, ni téléphone).
 */
type Gtag = (command: "event", name: string, params?: Record<string, string | number>) => void;

export function track(name: string, params?: Record<string, string | number>) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  gtag?.("event", name, params);
  // Pixel Meta (chargé seulement après acceptation des cookies) : les demandes commerciales et le guide deviennent des « Lead ».
  const fbq = (window as unknown as { fbq?: (command: "track", event: string, params?: Record<string, string | number>) => void }).fbq;
  if (fbq && name === "generate_lead") {
    const parcours = params?.parcours ?? params?.source;
    fbq("track", "Lead", parcours ? { content_name: String(parcours) } : undefined);
  }
}
