import type { Role } from "@/data/meta";

export const ROLE_HOME: Record<Role, string> = { client: "/", cuisine: "/cuisine", gerant: "/gerant" };

/** Routes de l'application (SPEC §2), hors 404. */
export const ROUTE_PATTERNS = [
  "/", "/carte", "/produit/:id", "/panier", "/creneau", "/paiement", "/suivi/:id", "/stars", "/tournee", "/compte",
  "/cuisine", "/cuisine/comptoir",
  "/gerant", "/gerant/rush", "/gerant/carte",
];

export const roleOfPath = (pathname: string): Role =>
  /^\/cuisine(\/|$)/.test(pathname) ? "cuisine" : /^\/gerant(\/|$)/.test(pathname) ? "gerant" : "client";
