import type { OrderLine } from "@/data/orders";
import { productById } from "@/data/menu";
import { lineTitle, removedLabels } from "@/lib/order";
import { cn, fmtEuro } from "@/lib/utils";
import { ProductArt } from "@/features/menu/visuals";

/** Détail des articles : vignette, propriétaire (Tournée), boisson, « SANS … » et prix en pastille. */
export function OrderLines({ lines, className }: { lines: OrderLine[]; className?: string }) {
  return (
    <ul className={cn("divide-y divide-line", className)}>
      {lines.map((line) => {
        const product = productById(line.productId);
        const details = [line.owner, line.drink].filter(Boolean).join(" · ");
        const removed = removedLabels(line);
        return (
          <li key={line.id} className="flex items-start gap-3 py-3">
            <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-full bg-cream-2">
              {product && <ProductArt product={product} size="thumb" />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold leading-snug">
                {line.qty > 1 && `${line.qty} × `}
                {lineTitle(line)}
              </span>
              {details && <span className="block text-xs text-ink-2">{details}</span>}
              {removed.length > 0 && <span className="block text-xs font-bold text-danger-ink">{removed.join(" · ")}</span>}
            </span>
            <span className="shrink-0 whitespace-nowrap rounded-full bg-navy px-3 py-1 text-xs font-bold tabular-nums text-cream">
              {line.rewardId ? "Offert" : fmtEuro(line.unitPrice * line.qty)}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
