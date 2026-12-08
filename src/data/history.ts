/**
 * Les 4 commandes d'Inès retirées avant la démo (fictives) : 16 + 13 + 13 + 16 = 58 ★,
 * son solde au départ, au palier Rookie (1 € = 1 ★).
 * Partagé par les écrans Stars (historique des gains) et Compte (commandes passées).
 */
import type { OrderLine } from "@/data/orders";
import { DEMO_NOW } from "@/data/meta";
import { dayKey, fmtDayShort } from "@/lib/utils";

export interface PastOrder {
  id: string;
  date: string;
  lines: OrderLine[];
  total: number;
  starsEarned: number;
}

const line = (id: string, productId: string, formula: OrderLine["formula"], unitPrice: number, extra: Partial<OrderLine> = {}): OrderLine => ({
  id, productId, formula, unitPrice, double: false, removed: [], qty: 1, ...extra,
});

/** De la plus récente à la plus ancienne. */
export const PAST_ORDERS: PastOrder[] = [
  {
    id: "past-4", date: "2026-12-01T12:34:00+01:00", total: 16.3, starsEarned: 16,
    lines: [line("past-4a", "spicy-cancun", "menu", 13.4, { removed: ["oignons"], drink: "Coca-Cola zéro" }), line("past-4b", "frites", "seul", 2.9)],
  },
  {
    id: "past-3", date: "2026-11-24T12:48:00+01:00", total: 13.4, starsEarned: 13,
    lines: [line("past-3a", "spicy-cancun", "menu", 13.4, { drink: "Coca-Cola zéro" })],
  },
  {
    id: "past-2", date: "2026-11-17T19:12:00+01:00", total: 13.4, starsEarned: 13,
    lines: [line("past-2a", "giant", "menu", 9.9, { drink: "Ice Tea pêche" }), line("past-2b", "tiramisu", "seul", 3.5)],
  },
  {
    id: "past-1", date: "2026-10-27T13:05:00+01:00", total: 16.7, starsEarned: 16,
    lines: [line("past-1a", "m4", "seul", 13.8, { drink: "Fanta orange" }), line("past-1b", "frites", "seul", 2.9)],
  },
];

/** « Aujourd'hui » ou « 24 nov. » */
export const dayLabel = (iso: string) => (dayKey(iso) === dayKey(DEMO_NOW) ? "Aujourd'hui" : fmtDayShort(iso));
