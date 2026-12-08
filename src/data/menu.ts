/**
 * Carte Yankee Burger — reprise de la maquette du site (prix 2026, fictifs pour la démo).
 * Les burgers « composables » ont une liste de couches (`layers`) affichée par l'écran Composer (F1).
 */

export type CategoryId = "boeuf" | "chicken" | "classiques" | "doubles" | "texmex" | "desserts";

export interface Category {
  id: CategoryId;
  label: string;
  emoji: string;
}

export const CATEGORIES: Category[] = [
  { id: "boeuf", label: "Bœuf", emoji: "🍔" },
  { id: "chicken", label: "Chicken", emoji: "🐔" },
  { id: "classiques", label: "Les classiques", emoji: "⭐" },
  { id: "doubles", label: "Menus doublés", emoji: "✌️" },
  { id: "texmex", label: "Tex Mex & sides", emoji: "🌶️" },
  { id: "desserts", label: "Desserts maison", emoji: "🍰" },
];

export type Tag = "hot" | "veg" | "new" | "xxl" | "best";

export const TAG_LABELS: Record<Tag, string> = {
  hot: "🌶 Épicé",
  veg: "🌱 Végé",
  new: "Nouveau",
  xxl: "XXL",
  best: "⭐ Best-seller",
};

/** Type de couche : sert à la couleur et à la forme dans l'empilement animé. */
export type LayerKind = "bun-top" | "bun-bottom" | "patty" | "chicken" | "fish" | "veggie" | "cheese" | "bacon" | "salad" | "tomato" | "onion" | "pickle" | "mushroom" | "rings" | "sauce";

export interface Layer {
  id: string;
  label: string;
  kind: LayerKind;
  /** Le client peut la retirer (« SANS oignons ») */
  removable: boolean;
}

export interface Product {
  id: string;
  cat: CategoryId;
  name: string;
  desc: string;
  emoji: string;
  tags: Tag[];
  /** Burger seul / en menu (burger + frites maison + boisson) */
  solo?: number;
  menu?: number;
  /** Version double (Spicy Cancun) */
  doubleSolo?: number;
  doubleMenu?: number;
  /** Prix fixe (menus doublés, sides, desserts) ; `from` = « dès » */
  price?: number;
  from?: boolean;
  layers?: Layer[];
  /** Disponibilité au départ de la démo (rupture semée : Chicken Club) */
  available: boolean;
  unavailableReason?: string;
}

const L = (id: string, label: string, kind: LayerKind, removable = true): Layer => ({ id, label, kind, removable });
const TOP = L("pain-haut", "Pain brioché", "bun-top", false);
const BOTTOM = L("pain-bas", "Pain brioché", "bun-bottom", false);

export const PRODUCTS: Product[] = [
  {
    id: "manhattan", cat: "boeuf", name: "Manhattan", emoji: "🍔", tags: ["xxl"], solo: 10.9, menu: 14.8, available: true,
    desc: "Deux grands steaks pur bœuf fraîchement hachés, double emmental, salade, tomate, oignons rouges, cornichons, sauce mayo poivre.",
    layers: [TOP, L("sauce", "Sauce mayo poivre", "sauce"), L("salade", "Salade", "salad"), L("tomate", "Tomate", "tomato"), L("oignons", "Oignons rouges", "onion"), L("cornichons", "Cornichons", "pickle"), L("emmental-2", "Emmental", "cheese"), L("steak-2", "Steak frais haché", "patty", false), L("emmental-1", "Emmental", "cheese"), L("steak-1", "Steak frais haché", "patty", false), BOTTOM],
  },
  {
    id: "yankee", cat: "boeuf", name: "Yankee", emoji: "🍔", tags: ["xxl", "best"], solo: 10.9, menu: 14.8, available: true,
    desc: "Deux grands steaks pur bœuf fraîchement hachés, double cheddar, salade, tomate, onion rings, sauce tartare.",
    layers: [TOP, L("sauce", "Sauce tartare", "sauce"), L("rings", "Onion rings", "rings"), L("salade", "Salade", "salad"), L("tomate", "Tomate", "tomato"), L("cheddar-2", "Cheddar", "cheese"), L("steak-2", "Steak frais haché", "patty", false), L("cheddar-1", "Cheddar", "cheese"), L("steak-1", "Steak frais haché", "patty", false), BOTTOM],
  },
  {
    id: "spicy-cancun", cat: "boeuf", name: "Spicy Cancun", emoji: "🌶️", tags: ["hot"], solo: 9.5, menu: 13.4, doubleSolo: 12.9, doubleMenu: 16.8, available: true,
    desc: "Grand steak pur bœuf fraîchement haché, bacon de veau, cheddar épicé, salade, tomate, oignons, sauce algérienne barbecue.",
    layers: [TOP, L("sauce", "Sauce algérienne BBQ", "sauce"), L("salade", "Salade", "salad"), L("tomate", "Tomate", "tomato"), L("oignons", "Oignons", "onion"), L("bacon", "Bacon de veau", "bacon"), L("cheddar", "Cheddar épicé", "cheese"), L("steak", "Steak frais haché", "patty", false), BOTTOM],
  },
  {
    id: "frenchy", cat: "boeuf", name: "Frenchy", emoji: "🍔", tags: [], solo: 8.9, menu: 12.8, available: true,
    desc: "Grand steak pur bœuf fraîchement haché, bleu, oignons caramélisés, salade, tomate, champignons, sauce ketchup et mayonnaise.",
    layers: [TOP, L("sauce", "Ketchup-mayo", "sauce"), L("salade", "Salade", "salad"), L("tomate", "Tomate", "tomato"), L("champignons", "Champignons", "mushroom"), L("oignons", "Oignons caramélisés", "onion"), L("bleu", "Bleu", "cheese"), L("steak", "Steak frais haché", "patty", false), BOTTOM],
  },
  {
    id: "bbq-chili", cat: "boeuf", name: "BBQ Chili", emoji: "🔥", tags: ["hot"], solo: 8.9, menu: 12.8, available: true,
    desc: "Grand steak pur bœuf fraîchement haché, double cheddar, onion rings, sauce mayo et chili thaï.",
    layers: [TOP, L("sauce", "Mayo & chili thaï", "sauce"), L("rings", "Onion rings", "rings"), L("cheddar-2", "Cheddar", "cheese"), L("cheddar-1", "Cheddar", "cheese"), L("steak", "Steak frais haché", "patty", false), BOTTOM],
  },
  {
    id: "bbq-biggy", cat: "boeuf", name: "BBQ Biggy", emoji: "🍔", tags: [], solo: 8.9, menu: 12.4, available: true,
    desc: "Grand steak pur bœuf fraîchement haché, bacon de veau, emmental, oignons caramélisés, salade, tomate, sauce barbecue et Biggy.",
    layers: [TOP, L("sauce", "Sauce BBQ & Biggy", "sauce"), L("salade", "Salade", "salad"), L("tomate", "Tomate", "tomato"), L("oignons", "Oignons caramélisés", "onion"), L("bacon", "Bacon de veau", "bacon"), L("emmental", "Emmental", "cheese"), L("steak", "Steak frais haché", "patty", false), BOTTOM],
  },
  {
    id: "queens", cat: "boeuf", name: "Queens", emoji: "🍔", tags: [], solo: 8.9, menu: 12.4, available: true,
    desc: "Grand steak pur bœuf fraîchement haché, cheddar, salade, tomate, oignons rouges, cornichons, sauce ketchup et mayonnaise.",
    layers: [TOP, L("sauce", "Ketchup-mayo", "sauce"), L("salade", "Salade", "salad"), L("tomate", "Tomate", "tomato"), L("oignons", "Oignons rouges", "onion"), L("cornichons", "Cornichons", "pickle"), L("cheddar", "Cheddar", "cheese"), L("steak", "Steak frais haché", "patty", false), BOTTOM],
  },
  {
    id: "frenchy-pepper", cat: "boeuf", name: "Frenchy Pepper", emoji: "🍔", tags: [], solo: 8.9, menu: 12.4, available: true,
    desc: "Grand steak pur bœuf fraîchement haché, double emmental, oignons caramélisés, champignons, sauce poivre.",
    layers: [TOP, L("sauce", "Sauce poivre", "sauce"), L("champignons", "Champignons", "mushroom"), L("oignons", "Oignons caramélisés", "onion"), L("emmental-2", "Emmental", "cheese"), L("emmental-1", "Emmental", "cheese"), L("steak", "Steak frais haché", "patty", false), BOTTOM],
  },
  {
    id: "veggie", cat: "boeuf", name: "Veggie", emoji: "🌱", tags: ["veg"], solo: 6.5, menu: 9.8, available: true,
    desc: "Steak végétal, emmental, iceberg, tomate, oignons caramélisés, champignons, sauce Biggy.",
    layers: [TOP, L("sauce", "Sauce Biggy", "sauce"), L("iceberg", "Iceberg", "salad"), L("tomate", "Tomate", "tomato"), L("champignons", "Champignons", "mushroom"), L("oignons", "Oignons caramélisés", "onion"), L("emmental", "Emmental", "cheese"), L("steak-veg", "Steak végétal", "veggie", false), BOTTOM],
  },
  {
    id: "chicken-spicy", cat: "chicken", name: "Chicken Spicy", emoji: "🐔", tags: ["hot"], solo: 8.9, menu: 12.4, available: true,
    desc: "Escalope de poulet panée, emmental, salade, tomate, oignons rouges, sauce algérienne.",
    layers: [TOP, L("sauce", "Sauce algérienne", "sauce"), L("salade", "Salade", "salad"), L("tomate", "Tomate", "tomato"), L("oignons", "Oignons rouges", "onion"), L("emmental", "Emmental", "cheese"), L("poulet", "Escalope panée", "chicken", false), BOTTOM],
  },
  {
    id: "chicken-club", cat: "chicken", name: "Chicken Club", emoji: "🐔", tags: [], solo: 7.9, menu: 11.8,
    available: false, unavailableReason: "Plus de chèvre frais : livraison attendue ce midi",
    desc: "Escalope de poulet panée, fromage de chèvre frais, salade, tomate, sauce Biggy.",
    layers: [TOP, L("sauce", "Sauce Biggy", "sauce"), L("salade", "Salade", "salad"), L("tomate", "Tomate", "tomato"), L("chevre", "Chèvre frais", "cheese"), L("poulet", "Escalope panée", "chicken", false), BOTTOM],
  },
  {
    id: "chicken-country", cat: "chicken", name: "Chicken Country", emoji: "🐔", tags: [], solo: 7.5, menu: 11.4, available: true,
    desc: "Escalope de poulet panée, cheddar, salade, tomate, oignons rouges, sauce ketchup et mayonnaise.",
    layers: [TOP, L("sauce", "Ketchup-mayo", "sauce"), L("salade", "Salade", "salad"), L("tomate", "Tomate", "tomato"), L("oignons", "Oignons rouges", "onion"), L("cheddar", "Cheddar", "cheese"), L("poulet", "Escalope panée", "chicken", false), BOTTOM],
  },
  {
    id: "giant", cat: "classiques", name: "Giant", emoji: "🍔", tags: [], solo: 5.9, menu: 9.9, available: true,
    desc: "Steak classique pur bœuf fraîchement haché, cheddar, salade, sauce Giant.",
    layers: [TOP, L("sauce", "Sauce Giant", "sauce"), L("salade", "Salade", "salad"), L("cheddar", "Cheddar", "cheese"), L("steak", "Steak classique", "patty", false), BOTTOM],
  },
  {
    id: "biggy", cat: "classiques", name: "Biggy", emoji: "🍔", tags: [], solo: 5.9, menu: 9.9, available: true,
    desc: "Steak classique pur bœuf fraîchement haché, emmental, salade, tomate, sauce Biggy.",
    layers: [TOP, L("sauce", "Sauce Biggy", "sauce"), L("salade", "Salade", "salad"), L("tomate", "Tomate", "tomato"), L("emmental", "Emmental", "cheese"), L("steak", "Steak classique", "patty", false), BOTTOM],
  },
  {
    id: "fish", cat: "classiques", name: "Fish", emoji: "🐟", tags: ["new"], solo: 5.9, menu: 9.9, available: true,
    desc: "Poisson pané, salade, cornichons, cheddar, sauce tartare.",
    layers: [TOP, L("sauce", "Sauce tartare", "sauce"), L("salade", "Salade", "salad"), L("cornichons", "Cornichons", "pickle"), L("cheddar", "Cheddar", "cheese"), L("poisson", "Poisson pané", "fish", false), BOTTOM],
  },
  {
    id: "crousty", cat: "classiques", name: "Crousty", emoji: "🐔", tags: [], solo: 5.0, menu: 8.9, available: true,
    desc: "Burger de poulet pané, emmental, salade, sauce tartare.",
    layers: [TOP, L("sauce", "Sauce tartare", "sauce"), L("salade", "Salade", "salad"), L("emmental", "Emmental", "cheese"), L("poulet", "Poulet pané", "chicken", false), BOTTOM],
  },
  { id: "m1", cat: "doubles", name: "M1", emoji: "✌️", tags: [], price: 11.6, available: true, desc: "2 Crousty Chicken + frites + boisson." },
  { id: "m2", cat: "doubles", name: "M2", emoji: "✌️", tags: [], price: 12.8, available: true, desc: "Biggy + Crousty Chicken + frites + boisson." },
  { id: "m3", cat: "doubles", name: "M3", emoji: "✌️", tags: [], price: 12.6, available: true, desc: "Giant + Crousty Chicken + frites + boisson." },
  { id: "m4", cat: "doubles", name: "M4", emoji: "✌️", tags: ["best"], price: 13.8, available: true, desc: "Giant + Biggy + frites + boisson." },
  { id: "m5", cat: "doubles", name: "M5", emoji: "✌️", tags: [], price: 13.8, available: true, desc: "Crousty + 3 crispy wings + frites + boisson." },
  { id: "m6", cat: "doubles", name: "M6", emoji: "✌️", tags: [], price: 13.8, available: true, desc: "3 tenders + Biggy + frites + boisson." },
  { id: "m7", cat: "doubles", name: "M7", emoji: "✌️", tags: [], price: 10.8, available: true, desc: "Fish + 5 nuggets + frites + boisson." },
  { id: "m8", cat: "doubles", name: "M8", emoji: "✌️", tags: [], price: 9.8, available: true, desc: "Crousty Chicken + 5 nuggets + frites + boisson." },
  { id: "wings", cat: "texmex", name: "Wings ou Tenders", emoji: "🍗", tags: ["hot"], price: 4.6, from: true, available: true, desc: "Seuls : x3 4,60 € · x5 6,80 € · x7 9,80 € · x10 14,80 €" },
  { id: "wings-menu", cat: "texmex", name: "Wings/Tenders en menu", emoji: "🍗", tags: ["xxl"], price: 10.9, from: true, available: true, desc: "x5 10,90 € · x7 12,90 € · Duo x10 19,80 € · Family x18 32,40 €" },
  { id: "mex-box", cat: "texmex", name: "Mex Box", emoji: "📦", tags: ["best"], price: 6.0, available: true, desc: "4 chili cheese + 4 mozza sticks + 6 onion rings." },
  { id: "nuggets", cat: "texmex", name: "Nuggets", emoji: "🍗", tags: [], price: 3.2, from: true, available: true, desc: "x4 3,20 € · x8 5,40 € · x16 9,80 €" },
  { id: "onion-rings", cat: "texmex", name: "Onion rings", emoji: "🧅", tags: [], price: 2.5, from: true, available: true, desc: "x6 2,50 € · x10 3,90 €" },
  { id: "chili-cheese", cat: "texmex", name: "Chili cheese", emoji: "🌶️", tags: ["hot"], price: 3.8, from: true, available: true, desc: "x4 3,80 € · x8 6,00 €" },
  { id: "mozza-sticks", cat: "texmex", name: "Mozza sticks", emoji: "🧀", tags: [], price: 3.8, from: true, available: true, desc: "x4 3,80 € · x8 6,00 €" },
  { id: "chicken-donuts", cat: "texmex", name: "Chicken donuts", emoji: "🍩", tags: [], price: 2.5, from: true, available: true, desc: "x1 2,50 € · x2 4,60 € · x3 6,40 €" },
  { id: "frites", cat: "texmex", name: "Frites maison", emoji: "🍟", tags: ["veg"], price: 2.9, available: true, desc: "Coupées et cuites chaque jour." },
  { id: "frites-boisson", cat: "texmex", name: "Frites + boisson", emoji: "🥤", tags: [], price: 4.4, available: true, desc: "La portion de frites maison et une boisson au choix." },
  { id: "tiramisu", cat: "desserts", name: "Tiramisu", emoji: "🍰", tags: [], price: 3.5, available: true, desc: "Dessert maison." },
  { id: "cheesecake", cat: "desserts", name: "Cheesecake", emoji: "🍰", tags: [], price: 3.5, available: true, desc: "Dessert maison." },
  { id: "salade-fruits", cat: "desserts", name: "Salade de fruits", emoji: "🍓", tags: ["veg"], price: 3.5, available: true, desc: "Fruits frais de saison, dessert maison." },
];

export const DRINKS = ["Coca-Cola", "Coca-Cola zéro", "Fanta orange", "Ice Tea pêche", "Oasis tropical", "Eau minérale"] as const;
export type Drink = (typeof DRINKS)[number];

export type Formula = "seul" | "menu";

/** Prix unitaire d'un produit selon la formule et la version double. */
export function unitPrice(p: Product, formula: Formula, double = false): number {
  if (p.price != null) return p.price;
  if (double && p.doubleSolo != null && p.doubleMenu != null) return formula === "menu" ? p.doubleMenu : p.doubleSolo;
  return (formula === "menu" ? p.menu : p.solo) ?? 0;
}

export const productById = (id: string) => PRODUCTS.find((p) => p.id === id);

/** Écart Seul → Menu affiché en upsell (« +3,90 € frites maison + boisson »). */
export const menuUpsell = (p: Product) => (p.menu != null && p.solo != null ? Math.round((p.menu - p.solo) * 100) / 100 : null);
