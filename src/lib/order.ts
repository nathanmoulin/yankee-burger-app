/** Libellés et règles d'affichage partagés par le client, la cuisine et le gérant. */
import { productById } from "@/data/menu";
import type { Order, OrderLine, Slot } from "@/data/orders";

/** « Spicy Cancun · Menu » (les produits à prix fixe n'ont pas de formule). */
export function lineTitle(line: OrderLine) {
  const p = productById(line.productId);
  if (!p) return line.productId;
  const parts = [p.name];
  if (line.double) parts.push("Double");
  if (p.price == null) parts.push(line.formula === "menu" ? "Menu" : "Seul");
  return parts.join(" · ");
}

/** « SANS oignons » pour chaque couche retirée. */
export function removedLabels(line: Pick<OrderLine, "productId" | "removed">) {
  const layers = productById(line.productId)?.layers ?? [];
  // deux tranches de même nom ne donnent qu'une mention
  return [...new Set(line.removed.map((id) => `SANS ${(layers.find((l) => l.id === id)?.label ?? id).toLowerCase()}`))];
}

export const itemCount = (lines: OrderLine[]) => lines.reduce((n, l) => n + l.qty, 0);

/** « 3 articles » */
export const itemsLabel = (n: number) => `${n} article${n > 1 ? "s" : ""}`;

/** Minutes de retard : à lancer ou en préparation alors que l'heure du créneau est dépassée. */
export function lateMinutes(order: Order, slot: Slot | undefined, clock: string) {
  if (!slot || (order.status !== "a_lancer" && order.status !== "en_preparation")) return 0;
  return Math.max(0, Math.floor((new Date(clock).getTime() - new Date(slot.start).getTime()) / 60_000));
}
