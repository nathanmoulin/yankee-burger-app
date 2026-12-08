import { Trash2 } from "lucide-react";
import { productById } from "@/data/menu";
import type { OrderLine } from "@/data/orders";
import { GROUP_FRIENDS } from "@/data/customers";
import { useDemo } from "@/store/demo-store";
import { lineTitle, removedLabels } from "@/lib/order";
import { fmtEuro } from "@/lib/utils";
import { QtyStepper } from "./QtyStepper";
import { ProductArt } from "./visuals";

/** Ligne du panier sur le panneau navy (G9), sans carte. `frozen` : Tournée validée, plus de modification. */
export function CartLineRow({ line, frozen }: { line: OrderLine; frozen: boolean }) {
  const available = useDemo((s) => s.availability[line.productId] ?? false);
  const inGroup = useDemo((s) => s.group !== null);
  const updateCartQty = useDemo((s) => s.updateCartQty);
  const removeCartLine = useDemo((s) => s.removeCartLine);

  const product = productById(line.productId);
  const title = lineTitle(line);
  const removed = removedLabels(line);
  const note = inGroup ? GROUP_FRIENDS.find((f) => f.name === line.owner && f.pick.productId === line.productId)?.pick.note : undefined;

  return (
    <li className="flex gap-3 py-4">
      <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-full bg-navy-2">
        {product && <ProductArt product={product} size="thumb" off={!available} />}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="min-w-0 text-base font-bold leading-snug">{title}</p>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-cream px-3 py-1 text-sm font-bold tabular-nums text-navy">
            {line.rewardId ? "Offert" : fmtEuro(line.unitPrice * line.qty)}
          </span>
        </div>
        {removed.length > 0 && (
          <p className="mt-1 flex flex-wrap gap-1">
            {removed.map((r) => <span key={r} className="rounded-full bg-primary-600 px-2 py-0.5 text-xs font-bold text-surface">{r}</span>)}
          </p>
        )}
        {line.drink && <p className="mt-1 text-xs text-cream-muted">Boisson : {line.drink}</p>}
        {line.rewardId && <p className="mt-1 text-xs font-bold text-accent">★ Offert avec tes Yankee Stars</p>}
        {note && <p className="mt-1 text-xs italic text-cream-muted">{note}</p>}
        {!available && <p className="mt-1 text-xs font-bold text-accent">En rupture : retire cette ligne pour commander.</p>}

        <div className="mt-2 flex min-h-touch items-center gap-2">
          {frozen || line.rewardId ? (
            <span className="text-xs font-bold text-cream-muted">Quantité : {line.qty}</span>
          ) : (
            <QtyStepper tone="line" value={line.qty} onChange={(qty) => updateCartQty(line.id, qty)} label={title} />
          )}
          {/* une ligne tombée en rupture reste retirable, même sur une Tournée figée */}
          {(!frozen || !available) && (
            <button
              type="button"
              onClick={() => removeCartLine(line.id)}
              aria-label={`Retirer ${title}`}
              className="ml-auto grid size-touch cursor-pointer place-items-center rounded-full text-cream-muted transition-transform duration-(--duration-press) hover:bg-navy-2 hover:text-cream active:scale-97"
            >
              <Trash2 className="size-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </li>
  );
}
