import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { archivo, cormorant, instrumentSans, jetbrainsMono } from "@/lib/fonts";
import { SITE_URL } from "@/lib/site";
import { AttributionCapture } from "@/components/layout/AttributionCapture";
import { ClickTracking } from "@/components/layout/ClickTracking";
import "../globals.css";

const title = "CELLULIFT | Démo, machines, formations et SAV";
const description = "Demandez une démonstration, découvrez nos technologies médico-esthétiques, nos formations et notre SAV.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/bio" },
  // Page de redirection pour Instagram : hors de Google, pour ne pas concurrencer l'accueil.
  robots: { index: false, follow: true },
  openGraph: { type: "website", siteName: "CELLULIFT", url: `${SITE_URL}/bio`, title, description, locale: "fr_MA", images: [`${SITE_URL}/fr/opengraph-image`] },
};

// Mise en page à part : ni menu, ni pied de page, ni bandeau cookies (aucun cookie de mesure n'est posé ici ;
// le bandeau s'affiche dès que le visiteur ouvre une page du site).
export default function BioLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${archivo.variable} ${instrumentSans.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="pearl-bg min-h-full text-deep">
        {children}
        <ClickTracking />
        {/* Sans paramètre dans l'adresse, la demande arrive au CRM avec la source « instagram / bio » */}
        <AttributionCapture source="instagram" medium="bio" />
        <Analytics />
      </body>
    </html>
  );
}
