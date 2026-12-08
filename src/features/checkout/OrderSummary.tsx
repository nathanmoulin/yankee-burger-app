import { RESTAURANT, type Order } from "@/data/orders";
import { useDemo } from "@/store/demo-store";
import { itemCount, itemsLabel } from "@/lib/order";
import { fmtEuro } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { OrderLines } from "./OrderLines";
import { PAYMENT_LABELS } from "./shared";

/** Contenu d'une commande passée : articles, total, règlement, contact du restaurant. */
export function OrderSummary({ order }: { order: Order }) {
  const pushToast = useDemo((s) => s.pushToast);
  const toPay = order.payment === "sur_place" && order.status !== "retiree";

  return (
    <div className="space-y-3 text-ink">
      <p className="text-sm font-bold">
        {order.customerName} · {itemsLabel(itemCount(order.lines))}
      </p>
      <OrderLines lines={order.lines} />
      <div className="flex items-baseline justify-between gap-3 border-t border-line pt-3">
        <span className="text-sm font-bold">
          {toPay ? "À régler au comptoir" : order.payment === "sur_place" ? "Réglé au comptoir" : `Payé · ${PAYMENT_LABELS[order.payment]} (simulé)`}
        </span>
        <span className="shrink-0 text-base font-bold tabular-nums">{fmtEuro(order.total)}</span>
      </div>
      <Button
        variant="ghost"
        className="w-full"
        onClick={() => pushToast({ tone: "info", title: "Simulé dans la démo", body: `Appel du restaurant : ${RESTAURANT.phone}` })}
      >
        Un souci ? Appeler le restaurant
      </Button>
    </div>
  );
}
