/**
 * Statistiques du gérant (F12) au départ de la démo — commandes déjà RETIRÉES ce midi
 * avant 12:20 et historique de la semaine. Les commandes vivantes du store s'y ajoutent.
 * Chiffres fictifs, cohérents entre eux (CA = commandes × panier moyen, à l'arrondi).
 */

export interface SlotStat {
  /** « 11:30 » */
  label: string;
  orders: number;
  /** même créneau mardi dernier, avant l'app (pics de file) */
  lastWeek: number;
}

export const TODAY_BASE = {
  /** commandes retirées avant 12:20 (hors commandes vivantes du store) */
  orders: 31,
  revenue: 402.6,
  /** part des commandes passées en Tournée */
  groupOrders: 4,
  newCustomers: 5,
};

export const RUSH_BY_SLOT: SlotStat[] = [
  { label: "11:30", orders: 3, lastWeek: 2 },
  { label: "11:45", orders: 5, lastWeek: 3 },
  { label: "12:00", orders: 7, lastWeek: 6 },
  { label: "12:15", orders: 8, lastWeek: 14 },
  { label: "12:30", orders: 8, lastWeek: 15 },
  { label: "12:45", orders: 6, lastWeek: 11 },
  { label: "13:00", orders: 4, lastWeek: 7 },
  { label: "13:15", orders: 3, lastWeek: 4 },
  { label: "13:30", orders: 2, lastWeek: 3 },
];

export const TOP_PRODUCTS = [
  { productId: "yankee", count: 9 },
  { productId: "spicy-cancun", count: 7 },
  { productId: "m4", count: 5 },
  { productId: "chicken-spicy", count: 4 },
  { productId: "mex-box", count: 4 },
];

/** CA en direct des 7 derniers jours (pour la tendance) */
export const WEEK_REVENUE = [
  { day: "mer.", revenue: 612.4 },
  { day: "jeu.", revenue: 688.9 },
  { day: "ven.", revenue: 841.2 },
  { day: "sam.", revenue: 903.5 },
  { day: "dim.", revenue: 0 },
  { day: "lun.", revenue: 574.3 },
  { day: "mar.", revenue: 402.6 },
];

/** Répartition des clients de l'app par palier */
export const TIER_SPLIT = { rookie: 214, yankee: 96, legend: 31 };
