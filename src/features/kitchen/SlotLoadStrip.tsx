import { slotLabel, type Order, type Slot } from "@/data/orders";
import { cn } from "@/lib/utils";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ms } from "./kitchen-utils";

const SHOWN = 6;

/** Charge par créneau : places réservées sur la capacité, et tickets encore sur l'écran. */
export function SlotLoadStrip({ slots, orders, clock }: { slots: Slot[]; orders: Order[]; clock: string }) {
  const items = slots
    .map((slot) => ({ slot, tickets: orders.filter((o) => o.slotId === slot.id).length }))
    .filter(({ slot, tickets }) => tickets > 0 || ms(slot.start) > ms(clock))
    .slice(0, SHOWN);

  if (items.length === 0) return <p className="rounded-card bg-navy-2 p-4 text-sm text-surface/70">Plus de créneau à venir ce midi.</p>;

  return (
    <ul aria-label="Charge par créneau" className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
      {items.map(({ slot, tickets }) => {
        const closed = slot.capacity === 0;
        const left = slot.capacity - slot.booked;
        const full = !closed && left <= 0;
        return (
          <li key={slot.id} className={cn("space-y-1.5 rounded-2xl border-2 border-transparent bg-navy-2 px-3 py-2", full && "border-primary")}>
            <p className="flex items-baseline justify-between gap-2">
              <span className="font-display text-xl tabular-nums text-accent">{slotLabel(slot)}</span>
              <span className="font-display text-xl tabular-nums">{closed ? "Fermé" : `${slot.booked}/${slot.capacity}`}</span>
            </p>
            <ProgressBar
              value={closed ? 0 : slot.booked / slot.capacity}
              tone={full ? "primary" : left <= 2 ? "warning" : "success"}
              label={`Charge du créneau ${slotLabel(slot)}`}
              trackClassName="bg-navy-3"
            />
            <p className="text-xs font-bold text-surface/70">
              {full ? "Complet · " : ""}
              {tickets} ticket{tickets > 1 ? "s" : ""} à l'écran
            </p>
          </li>
        );
      })}
    </ul>
  );
}
