/**
 * Créneaux, commandes et réglages du restaurant au départ de la démo
 * (mardi 8 décembre 2026, 12:20, en plein rush).
 *
 * États semés :
 *  - créneau 12:30 COMPLET (8/8), 12:45 « 2 places » (6/8), 13:00 calme, 11:30–12:15 passés ;
 *  - Y-44 en préparation EN RETARD (créneau 12:15 dépassé) ;
 *  - Y-45 PRÊTE mais non retirée depuis 12 min ;
 *  - Y-47 et Y-48 « À lancer » (lancement auto / J'arrive) ;
 *  - Y-50 programmée 12:45, Y-51 en LIVRAISON programmée 12:45.
 */
import type { Formula } from "./menu";

export type Fulfillment = "retrait" | "livraison";
export type Payment = "cb" | "applepay" | "titre_resto" | "sur_place";

export type OrderStatus =
  | "programmee" // payée, créneau à venir, pas encore lancée
  | "a_lancer" // « J'arrive » ou 10 min avant le créneau
  | "en_preparation"
  | "prete"
  | "retiree"
  | "en_livraison"
  | "livree";

export const STATUS_LABELS: Record<OrderStatus, string> = {
  programmee: "Programmée",
  a_lancer: "À lancer",
  en_preparation: "En préparation",
  prete: "Prête",
  retiree: "Retirée",
  en_livraison: "En livraison",
  livree: "Livrée",
};

export interface OrderLine {
  id: string;
  productId: string;
  formula: Formula;
  double: boolean;
  /** ids des couches retirées (« SANS oignons ») */
  removed: string[];
  drink?: string;
  qty: number;
  unitPrice: number;
  /** Tournée : à qui est cette ligne */
  owner?: string;
  /** ligne offerte par une récompense Stars */
  rewardId?: string;
}

export interface Order {
  id: string;
  /** Numéro d'appel affiché au comptoir */
  code: string;
  customerId: string;
  customerName: string;
  lines: OrderLine[];
  total: number;
  fulfillment: Fulfillment;
  slotId: string;
  payment: Payment;
  status: OrderStatus;
  placedAt: string;
  arrivingAt?: string;
  startedAt?: string;
  readyAt?: string;
  handedAt?: string;
  groupId?: string;
  deliveryAddress?: string;
  starsEarned?: number;
}

export interface Slot {
  id: string;
  /** ISO, début du créneau de 15 min */
  start: string;
  capacity: number;
  /** commandes déjà prises (app + téléphone + comptoir) */
  booked: number;
}

const day = "2026-12-08";
const at = (hhmm: string) => `${day}T${hhmm}:00+01:00`;
const slotId = (hhmm: string) => `s-${hhmm.replace(":", "")}`;

const SLOT_TIMES = ["11:30", "11:45", "12:00", "12:15", "12:30", "12:45", "13:00", "13:15", "13:30", "13:45", "14:00"];
const BOOKED: Record<string, number> = {
  "11:30": 3, "11:45": 5, "12:00": 7, "12:15": 8, "12:30": 8, "12:45": 6, "13:00": 4, "13:15": 3, "13:30": 2, "13:45": 1, "14:00": 0,
};

export const SLOTS: Slot[] = SLOT_TIMES.map((t) => ({ id: slotId(t), start: at(t), capacity: 8, booked: BOOKED[t] ?? 0 }));

export const slotLabel = (s: Slot) =>
  new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" }).format(new Date(s.start));

let n = 0;
const line = (productId: string, formula: Formula, unitPrice: number, extra: Partial<OrderLine> = {}): OrderLine => ({
  id: `l-seed-${++n}`, productId, formula, double: false, removed: [], qty: 1, unitPrice, ...extra,
});

export const ORDERS: Order[] = [
  {
    id: "o-44", code: "Y-44", customerId: "c-mehdi", customerName: "Mehdi K.", fulfillment: "retrait", slotId: slotId("12:15"), payment: "titre_resto",
    status: "en_preparation", placedAt: at("11:58"), startedAt: at("12:09"),
    lines: [line("manhattan", "menu", 14.8, { drink: "Coca-Cola" }), line("mex-box", "seul", 6.0)], total: 20.8,
  },
  {
    id: "o-45", code: "Y-45", customerId: "c-sarah", customerName: "Sarah L.", fulfillment: "retrait", slotId: slotId("12:15"), payment: "cb",
    status: "prete", placedAt: at("11:49"), startedAt: at("12:01"), readyAt: at("12:08"),
    lines: [line("veggie", "menu", 9.8, { drink: "Eau minérale" })], total: 9.8,
  },
  {
    id: "o-46", code: "Y-46", customerId: "c-julien", customerName: "Julien M.", fulfillment: "retrait", slotId: slotId("12:30"), payment: "applepay",
    status: "en_preparation", placedAt: at("12:02"), arrivingAt: at("12:14"), startedAt: at("12:15"),
    lines: [line("bbq-chili", "menu", 12.8, { drink: "Fanta orange" }), line("tiramisu", "seul", 3.5)], total: 16.3,
  },
  {
    id: "o-47", code: "Y-47", customerId: "c-lina", customerName: "Lina B.", fulfillment: "retrait", slotId: slotId("12:30"), payment: "cb",
    status: "a_lancer", placedAt: at("11:40"),
    lines: [line("frenchy", "menu", 12.8, { removed: ["champignons"], drink: "Coca-Cola zéro" })], total: 12.8,
  },
  {
    id: "o-48", code: "Y-48", customerId: "c-thomas", customerName: "Thomas B.", fulfillment: "retrait", slotId: slotId("12:30"), payment: "titre_resto",
    status: "a_lancer", placedAt: at("12:05"), arrivingAt: at("12:19"),
    lines: [line("yankee", "menu", 14.8, { drink: "Coca-Cola" }), line("wings", "seul", 6.8)], total: 21.6,
  },
  {
    id: "o-50", code: "Y-50", customerId: "c-nora", customerName: "Nora V.", fulfillment: "retrait", slotId: slotId("12:45"), payment: "cb",
    status: "programmee", placedAt: at("12:11"),
    lines: [line("chicken-spicy", "menu", 12.4, { drink: "Oasis tropical" })], total: 12.4,
  },
  {
    id: "o-51", code: "Y-51", customerId: "c-bastien", customerName: "Bastien R.", fulfillment: "livraison", slotId: slotId("12:45"), payment: "cb",
    status: "programmee", placedAt: at("12:13"), deliveryAddress: "12 rue des Trois-Fontanot, Nanterre (1,1 km)",
    lines: [line("giant", "menu", 9.9, { drink: "Coca-Cola" }), line("crousty", "menu", 8.9, { drink: "Ice Tea pêche" })], total: 21.3,
  },
];

/** Numéro d'appel de la prochaine commande créée pendant la démo. */
export const NEXT_ORDER_NUMBER = 52;

export interface Settings {
  /** Fin de la pause en ISO ; null = pas de pause */
  pausedUntil: string | null;
  deliveryEnabled: boolean;
  deliveryFee: number;
  deliveryZoneKm: number;
  /** Minutes avant le créneau où la commande passe « À lancer » si le client n'a pas appuyé sur J'arrive */
  autoLaunchMinutes: number;
  /** Taux de commission plateforme (indicatif, à valider avec le restaurant) */
  platformRate: number;
  /** Frais de paiement en ligne */
  paymentRate: number;
}

export const SETTINGS: Settings = {
  pausedUntil: null,
  deliveryEnabled: true,
  deliveryFee: 2.5,
  deliveryZoneKm: 2,
  autoLaunchMinutes: 10,
  platformRate: 0.3,
  paymentRate: 0.015,
};

/** Adresse unique retenue pour la démo (hypothèse à valider : la maquette en cite deux). */
export const RESTAURANT = {
  name: "Yankee Burger",
  address: "47 Esplanade Charles de Gaulle, 92000 Nanterre",
  phone: "01 47 29 15 72",
  hours: "11:30 – 14:30 · 18:30 – 22:30",
};
