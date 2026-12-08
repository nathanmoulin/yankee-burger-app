import type { Order, Slot } from "@/data/orders";
import { itemCount } from "@/lib/order";

/** Au-delà, une commande prête est signalée « pas encore retirée ». */
export const LONG_WAIT_MIN = 10;

/** Les dates semées (+01:00) et celles du store (UTC) se comparent en millisecondes, jamais en texte. */
export const ms = (iso: string) => new Date(iso).getTime();

export const minutesSince = (iso: string | undefined, clock: string) =>
  iso ? Math.max(0, Math.floor((ms(clock) - ms(iso)) / 60_000)) : 0;

/** Tri par heure de retrait ; à heure égale, la plus grosse commande d'abord, puis la plus ancienne. */
export function byPickup(slots: Slot[]) {
  const start = new Map(slots.map((s) => [s.id, ms(s.start)]));
  return (a: Order, b: Order) =>
    (start.get(a.slotId) ?? 0) - (start.get(b.slotId) ?? 0) ||
    itemCount(b.lines) - itemCount(a.lines) ||
    ms(a.placedAt) - ms(b.placedAt);
}

/** Colonne « À lancer » : les « J'arrive » passent devant (le plus récent en tête), puis l'heure de retrait. */
export function byLaunch(slots: Slot[]) {
  const pickup = byPickup(slots);
  const arrival = (o: Order) => (o.arrivingAt ? ms(o.arrivingAt) : 0);
  return (a: Order, b: Order) => arrival(b) - arrival(a) || pickup(a, b);
}
