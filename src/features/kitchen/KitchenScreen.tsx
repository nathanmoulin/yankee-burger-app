import { useNavigate } from "react-router-dom";
import { LayoutGroup } from "motion/react";
import { PackageCheck, Printer } from "lucide-react";
import { isPaused, useDemo } from "@/store/demo-store";
import { ME_ID } from "@/data/customers";
import type { Order, OrderStatus } from "@/data/orders";
import { cn, fmtTime } from "@/lib/utils";
import { StaffPage } from "@/components/StaffPage";
import { Button } from "@/components/ui/Button";
import { Countdown } from "@/components/ui/Countdown";
import { byLaunch, byPickup } from "./kitchen-utils";
import { KitchenTicket } from "./KitchenTicket";
import { SlotLoadStrip } from "./SlotLoadStrip";
import { useFreshOrders } from "./useFreshOrders";

const COLUMNS: { status: OrderStatus; title: string; empty: string }[] = [
  { status: "programmee", title: "Programmées", empty: "Aucune commande en attente de créneau." },
  { status: "a_lancer", title: "À lancer", empty: "Rien à lancer pour l'instant." },
  { status: "en_preparation", title: "En préparation", empty: "Aucun ticket sur le feu." },
  { status: "prete", title: "Prêtes", empty: "Aucune commande prête au passe." },
];

export default function KitchenScreen() {
  const navigate = useNavigate();
  const orders = useDemo((s) => s.orders);
  const slots = useDemo((s) => s.slots);
  const clock = useDemo((s) => s.clock);
  const settings = useDemo((s) => s.settings);
  const advanceOrder = useDemo((s) => s.advanceOrder);
  const pushToast = useDemo((s) => s.pushToast);

  const board = orders.filter((o) => COLUMNS.some((c) => c.status === o.status));
  const fresh = useFreshOrders(board.map((o) => o.id));
  const readyCount = board.filter((o) => o.status === "prete").length;
  const onTheRoad = orders.filter((o) => o.status === "en_livraison").length;
  const paused = isPaused({ clock, settings });

  const hints: Partial<Record<OrderStatus, string>> = {
    programmee: `Lancement auto ${settings.autoLaunchMinutes} min avant le créneau`,
    a_lancer: "« J'arrive » passe en tête",
    en_preparation: "Un tap quand c'est prêt",
    prete: "Retraits remis au comptoir",
  };

  const tap = (order: Order) => {
    // un retrait prêt ne se valide pas par un tap : la remise se fait au comptoir
    if (order.status === "prete" && order.fulfillment === "retrait") {
      navigate("/cuisine/comptoir");
      return;
    }
    advanceOrder(order.id);
    if (order.status === "en_preparation" && order.customerId === ME_ID) {
      pushToast({ tone: "success", title: `${order.code} prête`, body: "Inès est prévenue sur son téléphone." });
    }
    if (order.status === "prete") {
      pushToast({ tone: "info", title: `${order.code} part en livraison`, body: "À suivre sur l'écran Comptoir." });
    }
  };

  const actionLabel = (order: Order) => {
    if (order.status !== "prete") return undefined;
    return order.fulfillment === "livraison" ? "Départ livreur" : "Au comptoir";
  };

  return (
    <StaffPage
      title="Écran cuisine"
      subtitle="Triés par heure de retrait · un tap sur un ticket = étape suivante"
      actions={
        <>
          <Button variant="ghost" size="sm" onClick={() => pushToast({ tone: "info", title: "Simulé dans la démo", body: "Aucune imprimante de tickets n'est branchée." })}>
            <Printer className="size-4" /> Imprimer
          </Button>
          <Button size="sm" onClick={() => navigate("/cuisine/comptoir")}>
            <PackageCheck className="size-4" /> Comptoir · {readyCount} prête{readyCount > 1 ? "s" : ""}
          </Button>
        </>
      }
    >
      {paused && settings.pausedUntil && (
        <p role="status" className="rounded-card bg-accent px-4 py-3 font-bold text-ink">
          Pause des nouveaux retraits jusqu'à {fmtTime(settings.pausedUntil)} · encore <Countdown until={settings.pausedUntil} />. Les tickets à l'écran restent à servir.
        </p>
      )}

      <SlotLoadStrip slots={slots} orders={board} clock={clock} />

      <LayoutGroup>
        <div className="grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {COLUMNS.map((column) => {
            const list = board
              .filter((o) => o.status === column.status)
              .sort(column.status === "a_lancer" ? byLaunch(slots) : byPickup(slots));
            const highlight = column.status === "a_lancer" && list.length > 0;
            return (
              <section key={column.status} aria-label={column.title} className="min-w-0 space-y-3">
                <header className={cn("rounded-2xl px-4 py-2", highlight ? "bg-accent text-ink" : "bg-navy-3")}>
                  <h2 className="flex items-center justify-between gap-2">
                    <span className="text-base font-bold uppercase tracking-wide">{column.title}</span>
                    <span className="font-display text-[28px] tabular-nums leading-tight">{list.length}</span>
                  </h2>
                  <p className="truncate text-xs opacity-70">{hints[column.status]}</p>
                </header>

                {list.length === 0 ? (
                  <p className="rounded-card border-2 border-dashed border-surface/20 px-4 py-8 text-center text-sm text-surface/60">{column.empty}</p>
                ) : (
                  <ul className="space-y-4">
                    {list.map((order) => (
                      <KitchenTicket
                        key={order.id}
                        order={order}
                        slot={slots.find((s) => s.id === order.slotId)}
                        clock={clock}
                        fresh={fresh.has(order.id)}
                        onAction={() => tap(order)}
                        actionLabel={actionLabel(order)}
                      />
                    ))}
                  </ul>
                )}

                {column.status === "prete" && onTheRoad > 0 && (
                  <Button variant="navy" size="sm" className="w-full bg-navy-3" onClick={() => navigate("/cuisine/comptoir")}>
                    {onTheRoad} livraison{onTheRoad > 1 ? "s" : ""} en route · voir
                  </Button>
                )}
              </section>
            );
          })}
        </div>
      </LayoutGroup>
    </StaffPage>
  );
}
