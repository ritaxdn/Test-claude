// Prochaines formations Cellulift Academy (mêmes sessions que le site du Dr Dadoun, inscriptions Cal.com).
// Une session passée disparaît automatiquement. Champs vides = non affichés.

export type AcademySession = {
  start: string; // AAAA-MM-JJ
  date: { fr: string; en: string };
  title: string;
  subtitle?: string; // intervenant(s), organisateur
  place?: string;
  time?: { fr: string; en: string };
  seats?: number;
  status?: "open" | "full";
  link?: string; // lien d'inscription Cal.com
};

export const academyCalendarUrl = "https://cal.com/celluliftacademy";

export const academySessions: AcademySession[] = [
  {
    start: "2026-10-03",
    date: { fr: "Samedi 3 octobre 2026", en: "Saturday, October 3, 2026" },
    title: "Biofiller vs Acide hyaluronique : volumisation ou régénération tissulaire ?",
    place: "Cellulift, Casablanca",
    time: { fr: "À partir de 14h", en: "From 2 pm" },
    seats: 20,
    link: "https://cal.com/biofiller-vs-acide-hyaluronique-volumisation-ou-regeneration-tissulaire",
  },
  {
    start: "2026-10-10",
    date: { fr: "Samedi 10 octobre 2026", en: "Saturday, October 10, 2026" },
    title: "Endolifting : jusqu'où peut aller le tightening sans chirurgie ?",
    subtitle: "Dr Dadoun × Dr Kahak",
    link: "https://cal.com/endolifting-jusqu-ou-peut-aller-le-tightening-sans-chirurgie",
  },
  {
    start: "2027-01-09",
    date: { fr: "Samedi 9 janvier 2027", en: "Saturday, January 9, 2027" },
    title: "Cicatrices périnéales et CO₂ fractionné en gynécologie",
    subtitle: "Dr Ghita Sabra Essouiti",
    place: "Cellulift, Casablanca",
    time: { fr: "14h", en: "2 pm" },
  },
];

export const upcomingSessions = () => {
  const today = new Date().toISOString().slice(0, 10);
  return academySessions.filter((s) => s.start >= today).sort((a, b) => a.start.localeCompare(b.start));
};
