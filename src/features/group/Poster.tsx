import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Affiche navy du haut des écrans de la Tournée : mot ton sur ton coupé aux bords (G1). */
export function Poster({ word, className, children }: { word: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn("relative overflow-hidden bg-navy px-5 text-cream", className)}>
      <p aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 flex select-none justify-center whitespace-nowrap font-display text-display-bg uppercase text-navy-2">
        {word}
      </p>
      <div className="relative">{children}</div>
    </div>
  );
}
