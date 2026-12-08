/** Petites règles communes aux écrans de commande (lot L-A). */
import { useNavigate } from "react-router-dom";
import type { Drink, Product } from "@/data/menu";
import { useDemo } from "@/store/demo-store";
import { fmtEuro } from "@/lib/utils";

export const DEFAULT_DRINK: Drink = "Coca-Cola";

/** Bouton retour des en-têtes propres au lot : page précédente, sinon l'accueil. */
export function useGoBack() {
  const navigate = useNavigate();
  return () => {
    if ((window.history.state?.idx ?? 0) > 0) navigate(-1);
    else navigate("/");
  };
}

/** Produits à prix fixe qui comprennent une boisson (menus doublés, formules sides). */
export const includesDrink = (p: Product) => p.cat === "doubles" || p.id === "frites-boisson" || p.id === "wings-menu";

/** « dès 3,20 € » pour un prix fixe, « 10,90 € · menu 14,80 € » pour un burger. */
export function priceLabel(p: Product) {
  if (p.price != null) return `${p.from ? "dès " : ""}${fmtEuro(p.price)}`;
  return `${fmtEuro(p.solo ?? 0)} · menu ${fmtEuro(p.menu ?? 0)}`;
}

/** Une Tournée validée est figée : renvoie `true` (et explique) quand l'ajout doit être refusé. */
export function refusedByValidatedGroup() {
  const { group, pushToast } = useDemo.getState();
  if (group?.status !== "validee") return false;
  pushToast({ tone: "warning", title: "Tournée déjà validée", body: "La commande est figée : choisis le créneau depuis le panier." });
  return true;
}

/** Ajout direct d'un produit à prix fixe depuis la carte. */
export function quickAdd(p: Product) {
  if (refusedByValidatedGroup()) return;
  const { addToCart, pushToast } = useDemo.getState();
  const drink = includesDrink(p) ? DEFAULT_DRINK : undefined;
  addToCart({ productId: p.id, formula: "seul", double: false, removed: [], qty: 1, drink });
  const details = [fmtEuro(p.price ?? 0), p.from ? "plus petite portion" : null, drink ? `boisson : ${drink}` : null];
  pushToast({ tone: "success", title: `${p.name} ajouté au panier`, body: details.filter(Boolean).join(" · ") });
}
