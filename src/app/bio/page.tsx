import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, ChevronRight, GraduationCap, Phone } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/SocialIcons";
import { upcomingSessions } from "@/content/academy-sessions";
import { bio } from "@/content/bio";
import { company } from "@/content/company";

// Régénérée toutes les heures : une session Academy passée disparaît d'elle-même.
export const revalidate = 3600;

const row = "flex min-h-[4.25rem] items-center justify-between gap-4 py-3.5 transition-opacity hover:opacity-70";
const h2 = "font-sans text-xl font-semibold tracking-tight";

const MONTHS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

/** Grand lien en verre, avec son icône. */
function BigLink({ href, title, text, icon }: { href: string; title: string; text: string; icon: React.ReactNode }) {
  return (
    <Link href={href} className="glass-strong flex min-h-[5.25rem] items-center gap-4 rounded-[1.5rem] px-5 py-4 transition-transform hover:-translate-y-0.5">
      <span className="shrink-0 text-deep" aria-hidden>{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-sans text-[1.15rem] font-semibold tracking-tight">{title}</span>
        <span className="mt-0.5 block font-sans text-[0.95rem] leading-snug text-deep-soft">{text}</span>
      </span>
      <ChevronRight size={20} className="shrink-0 text-deep-soft" aria-hidden />
    </Link>
  );
}

export default function BioPage() {
  const sessions = upcomingSessions();
  const agencies = company.showrooms.filter((s) => s.address);

  return (
    <main className="mx-auto max-w-[30rem] px-5 pb-14 pt-7">
      <header className="text-center">
        <Link href="/fr" className="inline-block" aria-label="Cellulift, accueil du site">
          <Image src="/images/brand/cellulift-logo.png" alt="Cellulift" width={640} height={334} priority unoptimized className="w-[12rem]" />
        </Link>
        <h1 className="mx-auto mt-4 max-w-[17.5rem] !font-sans text-[1.06rem] leading-snug text-deep-soft">{bio.title}</h1>
      </header>

      <nav className="mt-6 grid gap-3" aria-label="Liens principaux">
        <BigLink {...bio.guide} icon={<BookOpen size={26} strokeWidth={1.5} />} />
        <BigLink {...bio.academy} icon={<GraduationCap size={26} strokeWidth={1.5} />} />

        <section className="glass-strong rounded-[1.5rem] px-5 pb-5 pt-4" aria-labelledby="formations">
          <h2 id="formations" className="font-sans text-[1.15rem] font-semibold tracking-tight">Prochaines formations</h2>
          {sessions.length === 0 ? (
            <Link href="/fr/academy" className="btn-link mt-2 py-2">
              Être informé des prochaines dates
              <ChevronRight size={16} strokeWidth={2} className="chev" aria-hidden />
            </Link>
          ) : (
            <ul className="divide-y divide-deep/10">
              {sessions.map((s) => {
                const [, m, d] = s.start.split("-");
                const full = s.status === "full";
                return (
                  <li key={s.start + s.title} className="py-4 last:pb-0">
                    <div className="flex gap-4">
                      <div className="w-[3.4rem] shrink-0 text-center">
                        <span className="display block text-[2.3rem]">{d}</span>
                        <span className="mt-1.5 block font-sans text-[0.95rem] text-deep-soft">{MONTHS[Number(m) - 1]}</span>
                      </div>
                      <div className="min-w-0">
                        <h3 className="!font-sans text-[1.06rem] !font-medium leading-snug">{s.title}</h3>
                        {s.subtitle && <p className="mt-1.5 font-sans text-[0.95rem]">{s.subtitle}</p>}
                        <p className="mt-0.5 font-sans text-[0.95rem] text-deep-soft">{[s.place, s.time?.fr].filter(Boolean).join(", ")}</p>
                      </div>
                    </div>
                    {full ? (
                      <p className="mt-4 text-center font-sans text-[0.95rem] text-deep-soft">Complet</p>
                    ) : (
                      <a href={s.link ?? `/fr/contact?sujet=masterclass&session=${s.start}`} className="btn btn-primary mt-4 w-full !min-h-[3.1rem] !text-[1.02rem] !font-medium">
                        S&apos;inscrire
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </nav>

      <div className="mt-3 grid gap-3">
        <Link href={bio.demo.href} className="btn btn-secondary !min-h-[3.4rem] !text-[1.06rem] !font-medium">{bio.demo.label}</Link>
        <a href={bio.whatsapp.href} target="_blank" rel="noopener noreferrer" className="btn btn-secondary !min-h-[3.4rem] !text-[1.06rem] !font-medium">
          <WhatsAppIcon size={21} aria-hidden />
          {bio.whatsapp.label}
        </a>
      </div>

      <section className="mt-11" aria-labelledby="machines">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="machines" className={h2}>Nos machines</h2>
          <Link href="/fr/technologies" className="btn-link py-2">
            Tout voir
            <ChevronRight size={16} strokeWidth={2} className="chev" aria-hidden />
          </Link>
        </div>
        <ul className="no-scrollbar -mx-5 mt-3 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5">
          {bio.rail.map((m) => (
            <li key={m.href} className="w-[10.5rem] shrink-0 snap-start">
              <Link href={m.href} className="block">
                <Image
                  src={m.image}
                  alt={m.name}
                  width={420}
                  height={525}
                  sizes="11rem"
                  className="aspect-[4/5] w-full rounded-[1.25rem] bg-deep object-cover"
                />
                <span className="mt-2.5 block font-sans text-[0.95rem] font-medium leading-tight">{m.name}</span>
                <span className="mt-1 block font-sans text-[0.9rem] leading-snug text-deep-soft">{m.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Link href="/fr/support" className="glass mt-10 flex min-h-[4.75rem] items-center justify-between gap-4 rounded-[1.5rem] px-5 py-4">
        <span>
          <span className="block font-sans text-[1.06rem] font-medium">Déjà client ?</span>
          <span className="mt-0.5 block font-sans text-[0.95rem] text-deep-soft">Contacter le service après-vente</span>
        </span>
        <ChevronRight size={20} className="shrink-0 text-deep-soft" aria-hidden />
      </Link>

      <section className="mt-10" aria-labelledby="agences">
        <h2 id="agences" className={h2}>Nous rendre visite</h2>
        <ul className="mt-2 divide-y divide-deep/10">
          {agencies.map((a) => (
            <li key={a.id}>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Cellulift, ${a.address}, ${a.city.fr}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={row}
              >
                <span>
                  <span className="block font-sans text-[1.06rem] font-medium">{a.city.fr}</span>
                  <span className="mt-0.5 block font-sans text-[0.95rem] text-deep-soft">{a.address}</span>
                </span>
                <ArrowUpRight size={20} className="shrink-0 text-deep-soft" aria-label="Ouvrir l'itinéraire" />
              </a>
            </li>
          ))}
        </ul>
        <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="btn btn-secondary mt-3 w-full !min-h-[3.25rem]">
          <Phone size={18} strokeWidth={1.6} aria-hidden />
          {company.phone}
        </a>
      </section>

      <section className="mt-10" aria-labelledby="comptes">
        <h2 id="comptes" className={h2}>Nos autres comptes</h2>
        <ul className="mt-2 divide-y divide-deep/10">
          {bio.instagram.map((i) => (
            <li key={i.handle}>
              <a href={i.url} target="_blank" rel="noopener noreferrer" className="flex min-h-[3.5rem] items-center gap-3 py-2 transition-opacity hover:opacity-70">
                <InstagramIcon width={22} height={22} aria-hidden />
                <span className="font-sans text-[1.06rem] font-medium">{i.handle}</span>
                <span className="ml-auto text-right font-sans text-[0.95rem] text-deep-soft">{i.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="signal-line mt-10" aria-hidden />
      <p className="mt-5 flex justify-between gap-4 font-sans text-[0.9rem] text-deep-soft">
        <Link href="/fr" className="py-1 underline-offset-4 hover:underline">cellulift.ma</Link>
        <Link href="/fr/privacy" className="py-1 underline-offset-4 hover:underline">Confidentialité</Link>
      </p>
    </main>
  );
}
