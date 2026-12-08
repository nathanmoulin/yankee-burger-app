/** Chiffres du midi : base semée (src/data/stats) + commandes vivantes du store. */
import { CUSTOMERS, type Customer } from "@/data/customers";
import { tierFor, type TierId } from "@/data/loyalty";
import { productById } from "@/data/menu";
import { slotLabel, type Order, type Settings, type Slot } from "@/data/orders";
import { RUSH_BY_SLOT, TIER_SPLIT, TODAY_BASE, TOP_PRODUCTS } from "@/data/stats";

export const ms = (iso: string) => new Date(iso).getTime();
const round2 = (n: number) => Math.round(n * 100) / 100;
const sum = (orders: Order[]) => orders.reduce((total, o) => total + o.total, 0);

export function dayTotals(orders: Order[], settings: Pick<Settings, "platformRate" | "paymentRate">) {
  const revenue = round2(TODAY_BASE.revenue + sum(orders));
  const count = TODAY_BASE.orders + orders.length;
  const liveGroups = orders.filter((o) => o.groupId);
  const groups = TODAY_BASE.groupOrders + liveGroups.length;
  const platformFee = round2(revenue * settings.platformRate);
  const paymentFee = round2(revenue * settings.paymentRate);
  return {
    revenue,
    count,
    basket: count ? revenue / count : 0,
    inProgress: orders.filter((o) => o.status !== "retiree" && o.status !== "livree").length,
    platformFee,
    paymentFee,
    saved: round2(platformFee - paymentFee),
    groups,
    groupShare: count ? groups / count : 0,
    groupBasket: liveGroups.length ? sum(liveGroups) / liveGroups.length : null,
  };
}

export interface RushPoint {
  label: string;
  today: number;
  lastWeek: number;
  upcoming: boolean;
}

/** Commandes par créneau : aujourd'hui = places réservées en direct, comparées à mardi dernier. */
export function rushPoints(slots: Slot[], clock: string): RushPoint[] {
  return RUSH_BY_SLOT.map((stat) => {
    const slot = slots.find((s) => slotLabel(s) === stat.label);
    return { label: stat.label, today: slot?.booked ?? stat.orders, lastWeek: stat.lastWeek, upcoming: !!slot && ms(slot.start) > ms(clock) };
  });
}

export function topProducts(orders: Order[], limit = 5) {
  const counts = new Map(TOP_PRODUCTS.map((t) => [t.productId, t.count]));
  for (const order of orders) {
    for (const line of order.lines) counts.set(line.productId, (counts.get(line.productId) ?? 0) + line.qty);
  }
  return [...counts]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([id, count]) => ({ id, count, product: productById(id) }));
}

/** Répartition par palier, ajustée quand un client change de palier pendant la démo. */
export function tierSplit(customers: Customer[]): Record<TierId, number> {
  const split: Record<TierId, number> = { ...TIER_SPLIT };
  for (const c of customers) {
    const seed = CUSTOMERS.find((x) => x.id === c.id);
    if (!seed) continue;
    const before = tierFor(seed.ordersCount).id;
    const after = tierFor(c.ordersCount).id;
    if (before !== after) {
      split[before] -= 1;
      split[after] += 1;
    }
  }
  return split;
}
