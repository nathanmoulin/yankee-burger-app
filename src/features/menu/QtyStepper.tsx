import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const BUTTON = "grid size-touch cursor-pointer place-items-center rounded-full transition-transform duration-(--duration-press) active:scale-97 disabled:cursor-not-allowed disabled:opacity-35 disabled:active:scale-100";

/** `bar` : pied de fiche, à hauteur de la barre d'action. `line` : ligne du panier, sur navy. */
const TONES = { bar: "h-bar bg-cream-2 px-1 text-navy", line: "h-touch bg-navy-2 text-cream" };

/** Quantité à boutons de 44 px (G6). */
export function QtyStepper({ value, onChange, label, min = 1, max = 9, tone = "bar" }: {
  value: number;
  onChange: (value: number) => void;
  label: string;
  min?: number;
  max?: number;
  tone?: keyof typeof TONES;
}) {
  return (
    <div className={cn("flex shrink-0 items-center rounded-full", TONES[tone])}>
      <button type="button" className={BUTTON} aria-label={`Diminuer : ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}>
        <Minus className="size-4" aria-hidden="true" />
      </button>
      <span className="min-w-6 text-center font-bold tabular-nums" aria-live="polite">{value}</span>
      <button type="button" className={BUTTON} aria-label={`Augmenter : ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        <Plus className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
