import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { cartTotal, useDemo } from "@/store/demo-store";
import { fmtEuro } from "@/lib/utils";
import { itemCount, itemsLabel } from "@/lib/order";

/** Barre flottante « 3 articles · 41,40 € ››› » ; invisible quand le panier est vide. */
export function CartBar() {
  const cart = useDemo((s) => s.cart);
  if (cart.length === 0) return null;

  return (
    <div className="shrink-0 px-3 pb-2 pt-1">
      <Link to="/panier" className="flex h-14 items-center gap-3 rounded-full bg-primary pl-5 pr-2 text-surface shadow-cta transition active:scale-[0.98]">
        <ShoppingBag className="size-5 shrink-0" />
        <span className="min-w-0 flex-1 truncate text-sm font-bold">{itemsLabel(itemCount(cart))} · {fmtEuro(cartTotal(cart))}</span>
        <span className="rounded-full bg-surface px-4 py-2 font-display text-lg uppercase leading-none text-primary" aria-hidden="true">›››</span>
      </Link>
    </div>
  );
}
