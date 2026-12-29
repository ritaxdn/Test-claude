import { company } from "./company";
import { technologies } from "./technologies";

/**
 * Page « lien en bio » d'Instagram : cellulift.ma/bio
 * Tout ce qui change souvent est ici : machines mises en avant, liens.
 * Les prochaines formations viennent de academy-sessions.ts (une date passée disparaît toute seule).
 */

/** Machines du carrousel, dans l'ordre (slug + phrase courte). La machine doit avoir une photo. */
const railItems: [slug: string, text: string][] = [
  ["hanover-5g", "Laser endolift"],
  ["steel-muscle", "Moins de graisse, plus de muscle"],
  ["la-queen", "Épilation, vasculaire, pigments, IPL"],
  ["skin-analyser-g7", "Diagnostic cutané"],
  ["slimax-lipo-7", "Graisse et relâchement"],
  ["led-bio-light", "LED visage et corps"],
];

const machine = (slug: string) => {
  const t = technologies.find((x) => x.slug === slug);
  if (!t?.images?.length) throw new Error(`Page /bio : machine sans photo ou inconnue (${slug})`);
  return { name: t.name, image: t.images[0], href: `/fr/technologies/${slug}` };
};

export const bio = {
  title: "Technologies médico-esthétiques pour professionnels",
  guide: { title: "Guide gratuit", text: "Choisir sa technologie : 7 questions avant d'investir", href: "/fr/guide" },
  academy: { title: "Cellulift Academy", text: "Se former à nos technologies", href: "/fr/academy" },
  demo: { label: "Demander une démo", href: "/fr/contact?sujet=demo" },
  whatsapp: {
    label: "Écrire sur WhatsApp",
    href: `https://wa.me/${company.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
      "Bonjour Cellulift, je viens d'Instagram et je souhaite une démonstration."
    )}`,
  },
  rail: railItems.map(([slug, text]) => ({ ...machine(slug), text })),
  instagram: [
    { handle: "@cellulift.academy", text: "Formations", url: company.social.instagramAcademy.url },
    { handle: "@cellulift.sav", text: "Service après-vente", url: "https://www.instagram.com/cellulift.sav/" },
  ],
};
