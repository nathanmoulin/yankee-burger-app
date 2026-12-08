/**
 * Clients (fictifs). Inès est la persona principale : 4 commandes sur 12 mois (Rookie),
 * 58 ★. La commande de la démo la fait passer Yankee et débloque le classique offert (70 ★).
 */
export interface Customer {
  id: string;
  name: string;
  firstName: string;
  phone: string;
  /** Commandes retirées sur 12 mois (sert au palier) */
  ordersCount: number;
  stars: number;
  /** Retraits honorés : « payer sur place » autorisé à partir de 3 */
  pickupsHonored: number;
  /** Produit et formule de la dernière commande (« Mon habituel », F7) */
  usual?: { productId: string; formula: "seul" | "menu"; label: string };
  favoriteSlot?: string;
}

export const ME_ID = "c-ines";

/** Adresse de livraison enregistrée d'Inès (fictive). */
export const SAVED_ADDRESS = "Résidence universitaire, Nanterre (0,9 km)";

export const CUSTOMERS: Customer[] = [
  {
    id: ME_ID, name: "Inès Haddad", firstName: "Inès", phone: "06 12 48 73 90", ordersCount: 4, stars: 58, pickupsHonored: 4,
    usual: { productId: "spicy-cancun", formula: "menu", label: "Spicy Cancun en menu · Coca zéro" }, favoriteSlot: "12:45",
  },
  { id: "c-mehdi", name: "Mehdi Kaci", firstName: "Mehdi", phone: "06 33 21 08 54", ordersCount: 22, stars: 64, pickupsHonored: 22 },
  { id: "c-sarah", name: "Sarah Lemoine", firstName: "Sarah", phone: "07 81 22 45 10", ordersCount: 9, stars: 41, pickupsHonored: 9 },
  { id: "c-julien", name: "Julien Marchand", firstName: "Julien", phone: "06 70 14 92 33", ordersCount: 3, stars: 27, pickupsHonored: 3 },
  { id: "c-lina", name: "Lina Benali", firstName: "Lina", phone: "06 45 90 12 87", ordersCount: 16, stars: 133, pickupsHonored: 16 },
  { id: "c-thomas", name: "Thomas Briand", firstName: "Thomas", phone: "06 02 66 31 49", ordersCount: 6, stars: 18, pickupsHonored: 6 },
  { id: "c-aicha", name: "Aïcha Traoré", firstName: "Aïcha", phone: "07 52 09 33 18", ordersCount: 1, stars: 12, pickupsHonored: 1 },
  { id: "c-nora", name: "Nora Vidal", firstName: "Nora", phone: "06 91 27 64 02", ordersCount: 11, stars: 87, pickupsHonored: 11 },
  { id: "c-bastien", name: "Bastien Royer", firstName: "Bastien", phone: "06 18 73 50 26", ordersCount: 2, stars: 30, pickupsHonored: 2 },
];

/** Amis de la Tournée (F6) : ils « rejoignent » un par un pendant la démo (simulé). */
export interface GroupFriend {
  name: string;
  /** Ce qu'il choisit une fois qu'il a rejoint */
  pick: { productId: string; formula: "seul" | "menu"; removed: string[]; drink?: string; note?: string };
}

export const GROUP_FRIENDS: GroupFriend[] = [
  { name: "Léo", pick: { productId: "yankee", formula: "menu", removed: [], drink: "Coca-Cola" } },
  { name: "Maya", pick: { productId: "chicken-country", formula: "menu", removed: ["oignons"], drink: "Ice Tea pêche", note: "Voulait un Chicken Club (rupture) → Chicken Country" } },
  { name: "Yanis", pick: { productId: "m4", formula: "seul", removed: [], drink: "Fanta orange" } },
];
