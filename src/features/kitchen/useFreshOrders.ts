import { useEffect, useReducer } from "react";
import { ORDERS } from "@/data/orders";

const FLASH_MS = 6000;

/** Commandes déjà vues par la cuisine (hors store : simple confort d'affichage). */
const seen = new Set(ORDERS.map((o) => o.id));

/**
 * Renvoie les commandes jamais affichées sur l'écran cuisine, même passées pendant que l'équipe
 * n'était pas à l'écran. Elles sont marquées vues après le flash.
 */
export function useFreshOrders(ids: string[]) {
  const [, refresh] = useReducer((n: number) => n + 1, 0);
  const fresh = ids.filter((id) => !seen.has(id));
  const key = fresh.join(",");

  useEffect(() => {
    if (!key) return;
    const t = setTimeout(() => {
      for (const id of key.split(",")) seen.add(id);
      refresh();
    }, FLASH_MS);
    return () => clearTimeout(t);
  }, [key]);

  return new Set(fresh);
}
