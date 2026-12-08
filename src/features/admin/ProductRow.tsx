import { Pencil } from "lucide-react";
import type { Product } from "@/data/menu";
import { cn, fmtEuro } from "@/lib/utils";
import { ProductVisual } from "@/components/ProductCard";
import { TagBadge } from "@/components/ui/Badge";
import { Switch } from "@/components/ui/Switch";

function prices(p: Product) {
  if (p.price != null) return [`${p.from ? "dès " : ""}${fmtEuro(p.price)}`];
  const list = [`Seul ${fmtEuro(p.solo ?? 0)} · Menu ${fmtEuro(p.menu ?? 0)}`];
  if (p.doubleSolo != null && p.doubleMenu != null) list.push(`Double ${fmtEuro(p.doubleSolo)} · Menu ${fmtEuro(p.doubleMenu)}`);
  return list;
}

export const ruptureReason = (p: Product) => p.unavailableReason ?? "Retiré de la vente par le gérant";

/** Ligne de la carte côté gérant : état de vente, raison, prix en lecture seule. */
export function ProductRow({ product, available, note, onToggle, onPrice }: {
  product: Product;
  available: boolean;
  /** mention après un changement fait pendant la visite */
  note?: string;
  onToggle: (available: boolean) => void;
  onPrice: () => void;
}) {
  return (
    <li className={cn("flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3", !available && "bg-primary-50")}>
      <div className="flex min-w-0 flex-1 basis-56 items-center gap-3">
        <ProductVisual product={product} size="sm" className={cn(!available && "opacity-40 grayscale")} />
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-1.5">
            <span className="font-bold">{product.name}</span>
            {product.tags.map((t) => <TagBadge key={t} tag={t} />)}
          </p>
          {available ? (
            <p className={cn("text-xs", note ? "font-bold text-success" : "truncate text-ink-3")}>{note ?? product.desc}</p>
          ) : (
            <p className="text-xs font-bold text-danger">{ruptureReason(product)}</p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onPrice}
        aria-label={`Modifier le prix : ${product.name}`}
        className="flex cursor-pointer items-center gap-2 rounded-xl px-2 py-1 text-left text-sm tabular-nums text-ink-2 hover:bg-surface-2"
      >
        <span>
          {prices(product).map((p) => <span key={p} className="block">{p}</span>)}
        </span>
        <Pencil className="size-3.5 shrink-0 text-ink-3" />
      </button>

      <div className="ml-auto flex w-32 items-center justify-end gap-2">
        <span className={cn("text-xs font-bold uppercase", available ? "text-success" : "text-danger")}>{available ? "En vente" : "Rupture"}</span>
        <Switch checked={available} onChange={onToggle} label={`${product.name} en vente`} />
      </div>
    </li>
  );
}
