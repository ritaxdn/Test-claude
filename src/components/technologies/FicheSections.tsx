import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export type FicheSection = { id: string; label: string; content: ReactNode };

/**
 * Fiche machine en accordéon : les parties (pour qui, rentabilité, indications, preuves, technique,
 * accompagnement) sont listées comme des titres ; le visiteur clique pour dérouler celles qu'il veut lire.
 * Balises natives <details>/<summary> : sans JavaScript, accessibles au clavier, texte lisible par Google.
 */
export function FicheSections({ sections }: { sections: FicheSection[] }) {
  return (
    <div className="mx-auto mt-16 max-w-5xl border-t border-deep/15">
      {sections.map((s, i) => (
        <details key={s.id} id={s.id} className="group scroll-mt-24 border-b border-deep/15">
          <summary className="flex cursor-pointer list-none items-center gap-4 py-6 marker:hidden md:gap-6 md:py-7 [&::-webkit-details-marker]:hidden">
            <span className="data-label w-6 shrink-0 text-deep-soft">{String(i + 1).padStart(2, "0")}</span>
            <span className="flex-1 font-sans text-xl font-medium text-deep md:text-2xl">{s.label}</span>
            <span className="glass-strong flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-deep transition-transform duration-300 group-open:rotate-180">
              <ChevronDown size={18} aria-hidden />
            </span>
          </summary>
          <div className="pb-8">{s.content}</div>
        </details>
      ))}
    </div>
  );
}
