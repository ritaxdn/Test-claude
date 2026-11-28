"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

export type FicheSection = { id: string; label: string; content: ReactNode };

/**
 * Fiche machine : le visiteur choisit dans un menu déroulant la partie qu'il veut voir
 * (pour qui, rentabilité, indications, preuves, technique, accompagnement).
 * Toutes les parties restent dans le HTML (lisibles par Google) ; seule la partie choisie est affichée.
 * L'adresse garde le choix (#rentabilite…) pour pouvoir partager un lien direct.
 */
export function FicheSections({
  sections,
  chooseLabel,
  nextLabel,
}: {
  sections: FicheSection[];
  chooseLabel: string;
  nextLabel: string;
}) {
  const [active, setActive] = useState(sections[0]?.id);

  // Ouverture directe sur une partie : /technologies/la-queen#preuves
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (sections.some((s) => s.id === id)) setActive(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [sections]);

  const choose = (id: string, scroll = false) => {
    setActive(id);
    history.replaceState(null, "", `#${id}`);
    if (scroll) document.getElementById("fiche-menu")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const index = sections.findIndex((s) => s.id === active);
  const next = sections[index + 1];

  return (
    <div className="mt-16">
      {/* Menu déroulant (natif : simple au doigt sur téléphone), collé sous le header au défilement */}
      <div id="fiche-menu" className="sticky top-20 z-30 scroll-mt-24 md:top-24">
        <label className="glass-strong relative mx-auto flex max-w-xl items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5">
          <span className="shrink-0 font-sans text-sm text-deep-soft">{chooseLabel}</span>
          <select
            value={active}
            onChange={(e) => choose(e.target.value)}
            className="w-full cursor-pointer appearance-none rounded-full bg-deep py-2.5 pl-5 pr-10 font-sans text-[0.95rem] text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--rainbow-2)]"
          >
            {sections.map((s, i) => (
              <option key={s.id} value={s.id}>
                {`${i + 1}. ${s.label}`}
              </option>
            ))}
          </select>
          <ChevronDown size={18} className="pointer-events-none absolute right-5 text-white" aria-hidden />
        </label>
      </div>

      {sections.map((s) => (
        <section key={s.id} id={`partie-${s.id}`} hidden={s.id !== active} aria-label={s.label} className="mt-8">
          {s.content}
        </section>
      ))}

      {next && (
        <div className="mt-6 flex justify-center">
          <button type="button" onClick={() => choose(next.id, true)} className="btn-link">
            {nextLabel} : {next.label}
            <ChevronRight size={16} strokeWidth={2} className="chev" aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}
