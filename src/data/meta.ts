/**
 * Métadonnées de la démo. Généré par /proto:kit, modifiable.
 * DEMO_NOW est l'horloge figée de la démo : toutes les dates mockées se placent autour.
 */
export const APP_NAME = "Yankee Burger";
export const APP_TAGLINE = "Un max de goût. Zéro file.";
export const DEMO_NOTICE = "Prototype de démonstration · données fictives";
export const DEMO_NOW = "2026-12-08T12:20:00+01:00";

export const ROLES = ["client", "cuisine", "gerant"] as const;
export type Role = (typeof ROLES)[number];

export const ROLE_LABELS: Record<Role, string> = {
  "client": "Inès Haddad",
  "cuisine": "Cuisine",
  "gerant": "Gérant",
};
