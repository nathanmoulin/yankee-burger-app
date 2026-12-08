/**
 * Yankee Stars — fidélité à paliers (F5). 1 € = 1 ★ (× multiplicateur du palier).
 * Paliers calculés sur le nombre de commandes retirées sur 12 mois. Stars seulement en commande directe.
 */

export type TierId = "rookie" | "yankee" | "legend";

export interface Tier {
  id: TierId;
  label: string;
  minOrders: number;
  multiplier: number;
  perks: string[];
}

export const TIERS: Tier[] = [
  { id: "rookie", label: "Rookie", minOrders: 0, multiplier: 1, perks: ["1 € = 1 ★", "Frites maison offertes à la 1re commande"] },
  { id: "yankee", label: "Yankee", minOrders: 5, multiplier: 1.25, perks: ["1 € = 1,25 ★", "Un classique offert au passage de palier", "Accès aux offres « heures creuses »"] },
  { id: "legend", label: "Legend", minOrders: 15, multiplier: 1.5, perks: ["1 € = 1,5 ★", "Créneau prioritaire au rush", "Burger offert le jour de ton anniversaire"] },
];

export const tierFor = (ordersCount: number): Tier =>
  [...TIERS].reverse().find((t) => ordersCount >= t.minOrders) ?? TIERS[0]!;

export const nextTier = (ordersCount: number): Tier | undefined => TIERS.find((t) => t.minOrders > ordersCount);

export interface Reward {
  id: string;
  label: string;
  cost: number;
  emoji: string;
  /** produit offert (prix ramené à 0 dans le panier) */
  productId: string;
  /** « seul » par défaut */
  formula?: "seul" | "menu";
}

export const REWARDS: Reward[] = [
  { id: "r-frites", label: "Frites maison", cost: 40, emoji: "🍟", productId: "frites" },
  { id: "r-classique", label: "Un classique (Giant, Biggy, Fish ou Crousty)", cost: 70, emoji: "🍔", productId: "giant" },
  { id: "r-menu", label: "Un menu bœuf au choix", cost: 120, emoji: "⭐", productId: "yankee", formula: "menu" },
];

/** Étoiles gagnées pour un montant payé, selon le palier AVANT la commande. */
export const starsFor = (amount: number, tier: Tier) => Math.floor(amount * tier.multiplier);
