import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { ChevronRight } from "lucide-react";
import { useDemo } from "@/store/demo-store";
import { ME_ID } from "@/data/customers";
import { productById } from "@/data/menu";
import { slotLabel, type Order, type OrderLine } from "@/data/orders";
import { fmtEuro, fmtTime } from "@/lib/utils";
import { itemCount, itemsLabel, lineTitle, removedLabels } from "@/lib/order";
import { PillBar } from "@/features/menu/PillBar";
import { ProductArt } from "@/features/menu/visuals";
import { StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Sheet } from "@/components/ui/Modal";
import { PAST_ORDERS, dayLabel, type PastOrder } from "@/data/history";

const isDone = (o: Order) => o.status === "retiree" || o.status === "livree";

const summary = (lines: OrderLine[]) => lines.map((l) => `${l.qty > 1 ? `${l.qty} × ` : ""}${lineTitle(l)}`).join(", ");

const useMyOrders = () => useDemo(useShallow((s) => s.orders.filter((o) => o.customerId === ME_ID)));

/** La commande du jour en tête : celles en cours d'abord, puis celles déjà retirées. */
export function TodayOrders() {
  const navigate = useNavigate();
  const mine = useMyOrders();
  const slots = useDemo((s) => s.slots);
  const orders = [...mine].reverse().sort((a, b) => Number(isDone(a)) - Number(isDone(b)));

  if (orders.length === 0) {
    return (
      <div className="flex items-center gap-3 border-b border-line pb-3">
        <p className="min-w-0 flex-1 text-sm text-ink-2">Pas de commande aujourd'hui.</p>
        <Button variant="ghost" onClick={() => navigate("/carte")}>
          Voir la carte
        </Button>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {orders.map((o) => {
        const slot = slots.find((x) => x.id === o.slotId);
        const done = isDone(o);
        const when = done
          ? `${o.status === "livree" ? "Livrée" : "Retirée"}${o.handedAt ? ` à ${fmtTime(o.handedAt)}` : ""}`
          : `${o.fulfillment === "livraison" ? "Livraison" : "Retrait"}${slot ? ` à ${slotLabel(slot)}` : ""}`;
        return (
          <li key={o.id} className="rounded-client-md bg-surface p-4 shadow-client-sticker">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-display-sm uppercase tabular-nums text-navy">{o.code}</h3>
              <StatusBadge status={o.status} />
            </div>
            <p className="mt-1 text-base font-bold">
              {when} · {fmtEuro(o.total)}
              {o.starsEarned != null && <span className="text-success-ink"> · +{o.starsEarned} ★</span>}
            </p>
            <p className="line-clamp-2 text-xs text-ink-2">{summary(o.lines)}</p>
            <PillBar tone="navy" size="compact" className="mt-3" onClick={() => navigate(`/suivi/${o.id}`)}>
              {done ? "Voir le détail" : "Suivre ma commande"}
            </PillBar>
          </li>
        );
      })}
    </ul>
  );
}

/** Commandes des semaines précédentes, en lignes ; le détail s'ouvre en feuille basse. */
export function PastOrders() {
  const [selected, setSelected] = useState<PastOrder | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const addAgain = (order: PastOrder) => {
    const { addToCart, availability, pushToast } = useDemo.getState();
    const available = order.lines.filter((l) => availability[l.productId]);
    for (const { productId, formula, double, removed, drink, qty } of available) {
      addToCart({ productId, formula, double, removed, drink, qty });
    }
    setSheetOpen(false);
    if (available.length === 0) pushToast({ tone: "warning", title: "Tout est en rupture", body: "Jette un œil à la carte." });
    else {
      pushToast({
        tone: "success",
        title: `${itemsLabel(itemCount(available))} dans le panier`,
        body: available.length < order.lines.length ? "Les produits en rupture n'ont pas été ajoutés." : undefined,
      });
    }
  };

  return (
    <>
      <ul className="divide-y divide-line border-y border-line">
        {PAST_ORDERS.map((p) => {
          const first = productById(p.lines[0]?.productId ?? "");
          return (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => {
                  setSelected(p);
                  setSheetOpen(true);
                }}
                className="flex w-full cursor-pointer items-center gap-3 py-2 text-left"
              >
                {first && <ProductArt product={first} size="thumb" />}
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold">{dayLabel(p.date)}</span>
                  <span className="block truncate text-xs text-ink-2">{summary(p.lines)}</span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="block text-sm font-bold tabular-nums">{fmtEuro(p.total)}</span>
                  <span className="block text-xs font-bold text-success-ink">+{p.starsEarned} ★</span>
                </span>
                <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-ink-3" />
              </button>
            </li>
          );
        })}
      </ul>

      <Sheet open={sheetOpen} onClose={() => setSheetOpen(false)} title={selected ? `Commande du ${dayLabel(selected.date)}` : "Commande"}>
        {selected && (
          <div className="space-y-4">
            <ul className="space-y-2">
              {selected.lines.map((l) => (
                <li key={l.id} className="flex items-start justify-between gap-3 text-sm">
                  <span className="min-w-0">
                    <span className="block font-bold">{lineTitle(l)}</span>
                    {removedLabels(l).length > 0 && <span className="block text-xs font-bold uppercase text-danger-ink">{removedLabels(l).join(" · ")}</span>}
                    {l.drink && <span className="block text-xs text-ink-2">{l.drink}</span>}
                  </span>
                  <span className="shrink-0 tabular-nums">{fmtEuro(l.unitPrice * l.qty)}</span>
                </li>
              ))}
            </ul>
            <p className="flex justify-between border-t border-line pt-3 text-sm font-bold">
              <span>Total · +{selected.starsEarned} ★</span>
              <span className="tabular-nums">{fmtEuro(selected.total)}</span>
            </p>
            <Button size="xl" onClick={() => addAgain(selected)}>
              Remettre au panier
            </Button>
          </div>
        )}
      </Sheet>
    </>
  );
}
