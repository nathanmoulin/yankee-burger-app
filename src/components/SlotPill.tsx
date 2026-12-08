import { slotLabel, type Slot } from "@/data/orders";
import type { SlotState } from "@/store/demo-store";
import { cn } from "@/lib/utils";

/** Aplat, ligne d'état et jauge : l'état se lit à la forme et au mot, pas à la seule couleur. */
const STYLES: Record<SlotState, { box: string; hint: string; gauge: string }> = {
  libre: { box: "border-line bg-surface text-navy hover:border-navy", hint: "text-success-ink", gauge: "bg-success" },
  presque: { box: "border-accent bg-accent text-navy", hint: "text-navy", gauge: "bg-navy" },
  complet: { box: "border-surface-2 bg-surface-2 text-ink-2", hint: "text-danger-ink", gauge: "bg-danger" },
  passe: { box: "border-line bg-transparent text-ink-2", hint: "text-ink-2", gauge: "bg-ink-3" },
  pause: { box: "border-line bg-surface-2 text-ink-2", hint: "text-warning-ink", gauge: "bg-warning" },
};

function hint(state: SlotState, left: number) {
  if (state === "complet") return "Complet";
  if (state === "passe") return "Passé";
  if (state === "pause") return "Pause";
  if (state === "presque") return `${left} place${left > 1 ? "s" : ""}`;
  return "Libre";
}

/**
 * Créneau de 15 min. Reste cliquable quand il n'est pas réservable (`aria-disabled`) :
 * l'écran explique alors le refus (toast « Complet »).
 */
export function SlotPill({ slot, state, selected, note, onClick }: {
  slot: Slot;
  state: SlotState;
  selected?: boolean;
  /** remplace la ligne d'état (« Trop juste ») */
  note?: string;
  onClick: () => void;
}) {
  const blocked = state === "complet" || state === "passe" || state === "pause";
  const style = STYLES[state];
  const filled = Math.min(100, Math.round((slot.booked / slot.capacity) * 100));

  return (
    <button
      type="button"
      onClick={onClick}
      aria-disabled={blocked}
      aria-pressed={selected}
      className={cn(
        "flex min-h-20 min-w-0 flex-col items-center justify-center rounded-client-sm border px-1 py-2 transition-transform duration-(--duration-press)",
        blocked ? "cursor-not-allowed" : "cursor-pointer active:scale-97",
        style.box,
        selected && "border-navy bg-navy text-cream shadow-client-float hover:border-navy",
      )}
    >
      <span className={cn("font-display text-title tabular-nums", state === "complet" && "line-through")}>{slotLabel(slot)}</span>
      <span className={cn("text-xs font-bold", style.hint, selected && "text-accent")}>{note ?? hint(state, slot.capacity - slot.booked)}</span>
      <span aria-hidden="true" className={cn("mt-1.5 block h-1 w-10 overflow-hidden rounded-full bg-navy/15", selected && "bg-navy-3")}>
        <span className={cn("block h-full rounded-full", style.gauge, selected && "bg-accent")} style={{ width: `${filled}%` }} />
      </span>
    </button>
  );
}
