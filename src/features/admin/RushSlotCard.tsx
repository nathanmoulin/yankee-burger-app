import { slotLabel, SLOTS, type Settings, type Slot } from "@/data/orders";
import { slotState, type SlotState } from "@/store/demo-store";
import { cn } from "@/lib/utils";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Stepper } from "@/components/ui/Stepper";
import { ms } from "./day-stats";

const MAX_CAPACITY = 20;

/** État vu par le gérant : la capacité 0 se lit « Fermé », et « trop proche » se distingue de « passé ». */
function managerState(slot: Slot, state: SlotState, clock: string): { label: string; tone: BadgeTone } {
  if (ms(slot.start) <= ms(clock)) return { label: "Passé", tone: "neutral" };
  if (slot.capacity === 0) return { label: "Fermé", tone: "navy" };
  const left = slot.capacity - slot.booked;
  if (left <= 0) return { label: "Complet", tone: "danger" };
  if (state === "pause") return { label: "En pause", tone: "warning" };
  if (state === "passe") return { label: "Trop proche", tone: "neutral" };
  if (state === "presque") return { label: `${left} place${left > 1 ? "s" : ""}`, tone: "warning" };
  return { label: "Ouvert", tone: "success" };
}

export function RushSlotCard({ slot, clock, settings, onCapacity }: {
  slot: Slot;
  clock: string;
  settings: Settings;
  onCapacity: (capacity: number) => void;
}) {
  const state = slotState(slot, { clock, settings });
  const past = ms(slot.start) <= ms(clock);
  const closed = slot.capacity === 0;
  const full = !closed && slot.booked >= slot.capacity;
  const info = managerState(slot, state, clock);
  const time = slotLabel(slot);
  const defaultCapacity = SLOTS.find((s) => s.id === slot.id)?.capacity ?? 8;

  return (
    <li
      className={cn(
        "flex flex-col gap-2 rounded-card border-2 border-line bg-surface p-3 shadow-soft",
        !past && full && "border-primary bg-primary-50",
        !past && state === "pause" && !full && !closed && "border-dashed border-warning",
        !past && closed && "border-dashed border-ink-3 bg-surface-2",
        past && "bg-surface-2 opacity-60 shadow-none",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-1">
        <span className="font-display text-[28px] tabular-nums leading-none">{time}</span>
        <Badge tone={info.tone}>{info.label}</Badge>
      </div>
      <p className="text-sm text-ink-2">
        <strong className="text-xl tabular-nums text-ink">{slot.booked}/{slot.capacity}</strong> réservées
      </p>
      <ProgressBar
        value={closed ? (slot.booked > 0 ? 1 : 0) : slot.booked / slot.capacity}
        tone={full || closed ? "primary" : slot.capacity - slot.booked <= 2 ? "warning" : "success"}
        label={`Remplissage du créneau ${time}`}
      />
      {slot.booked > slot.capacity && !past && <p className="text-xs font-bold text-danger">Les commandes déjà prises sont conservées.</p>}
      {past ? (
        <p className="mt-auto py-2 text-xs text-ink-2">Créneau terminé</p>
      ) : (
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
          <Stepper value={slot.capacity} onChange={onCapacity} min={0} max={MAX_CAPACITY} label={`capacité du créneau ${time}`} />
          <button
            type="button"
            onClick={() => onCapacity(closed ? defaultCapacity : 0)}
            className="cursor-pointer rounded-full px-2 py-1 text-xs font-bold text-ink-2 underline underline-offset-2 hover:text-primary"
          >
            {closed ? "Rouvrir" : "Fermer"}
          </button>
        </div>
      )}
    </li>
  );
}
