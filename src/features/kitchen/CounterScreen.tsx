import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChefHat } from "lucide-react";
import { useDemo } from "@/store/demo-store";
import type { Order } from "@/data/orders";
import { fmtTime } from "@/lib/utils";
import { StaffPage } from "@/components/StaffPage";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { DeliveryCard } from "./DeliveryCard";
import { byPickup, ms } from "./kitchen-utils";
import { ReadyCard } from "./ReadyCard";

export default function CounterScreen() {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const orders = useDemo((s) => s.orders);
  const slots = useDemo((s) => s.slots);
  const clock = useDemo((s) => s.clock);
  const deliveryEnabled = useDemo((s) => s.settings.deliveryEnabled);
  const handOver = useDemo((s) => s.handOver);
  const advanceOrder = useDemo((s) => s.advanceOrder);
  const pushToast = useDemo((s) => s.pushToast);

  const ready = orders.filter((o) => o.status === "prete" && o.fulfillment === "retrait").sort(byPickup(slots));
  const deliveries = orders.filter((o) => o.fulfillment === "livraison" && o.status !== "livree").sort(byPickup(slots));
  const done = orders
    .filter((o) => (o.status === "retiree" || o.status === "livree") && o.handedAt)
    .sort((a, b) => ms(b.handedAt!) - ms(a.handedAt!))
    .slice(0, 5);

  const hand = (order: Order) => {
    // handOver (et non advanceOrder) : c'est lui qui crédite les étoiles, y compris en livraison
    handOver(order.id);
    const stars = useDemo.getState().orders.find((o) => o.id === order.id)?.starsEarned;
    pushToast({
      tone: "success",
      title: order.fulfillment === "livraison" ? `${order.code} livrée` : `${order.code} remise`,
      body: stars != null ? `${order.customerName} · +${stars} ★ créditées.` : undefined,
    });
  };

  const depart = (order: Order) => {
    advanceOrder(order.id);
    pushToast({ tone: "info", title: `${order.code} part en livraison`, body: order.deliveryAddress });
  };

  const simulated = (body: string) => pushToast({ tone: "info", title: "Simulé dans la démo", body });

  return (
    <StaffPage
      title="Comptoir"
      subtitle={`${ready.length} retrait${ready.length > 1 ? "s" : ""} prêt${ready.length > 1 ? "s" : ""} · ${deliveries.length} livraison${deliveries.length > 1 ? "s" : ""} à suivre`}
      actions={
        <Button variant="ghost" size="sm" onClick={() => navigate("/cuisine")}>
          <ChefHat className="size-4" /> Écran cuisine
        </Button>
      }
    >
      <section aria-label="Retraits prêts" className="space-y-3">
        <h2 className="text-base font-bold uppercase tracking-wide">Prêtes à retirer</h2>
        {ready.length === 0 ? (
          <Card tone="navy">
            <EmptyState
              emoji="🛎️"
              title="Aucune commande prête"
              text="Les numéros d'appel s'affichent ici dès que la cuisine valide un ticket."
              action={<Button onClick={() => navigate("/cuisine")}>Voir la file en cuisine</Button>}
            />
          </Card>
        ) : (
          <ul className="relative grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {ready.map((order) => (
                <motion.li
                  key={order.id}
                  layout={reduce ? false : "position"}
                  initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.9, y: -16 }}
                >
                  <ReadyCard
                    order={order}
                    slot={slots.find((s) => s.id === order.slotId)}
                    clock={clock}
                    onHandOver={() => hand(order)}
                    onRemind={() => simulated(`Aucun SMS n'est envoyé à ${order.customerName}.`)}
                  />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </section>

      <section aria-label="Livraisons" className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-base font-bold uppercase tracking-wide">Livraisons à partir</h2>
          {!deliveryEnabled && <p className="text-sm font-bold text-accent">Livraison coupée par le gérant : plus de nouvelle commande.</p>}
        </div>
        {deliveries.length === 0 ? (
          <p className="rounded-card border-2 border-dashed border-surface/20 px-4 py-8 text-center text-sm text-surface/60">
            Aucune livraison à préparer ni en route.
          </p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {deliveries.map((order) => (
              <li key={order.id}>
                <DeliveryCard
                  order={order}
                  slot={slots.find((s) => s.id === order.slotId)}
                  clock={clock}
                  onDepart={() => depart(order)}
                  onDelivered={() => hand(order)}
                  onKitchen={() => navigate("/cuisine")}
                  onCall={() => simulated(`Aucun appel n'est passé à ${order.customerName}.`)}
                />
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-label="Dernières remises" className="space-y-2">
        <h2 className="text-base font-bold uppercase tracking-wide">Dernières remises</h2>
        {done.length === 0 ? (
          <p className="text-sm text-surface/60">Aucune remise enregistrée sur cet écran depuis 12:20.</p>
        ) : (
          <ul className="divide-y divide-surface/10 rounded-card bg-navy-2 px-4">
            {done.map((o) => (
              <li key={o.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <span className="flex min-w-0 items-baseline gap-3">
                  <span className="font-display text-xl uppercase">{o.code}</span>
                  <span className="truncate text-sm">{o.customerName}</span>
                </span>
                <span className="text-sm text-surface/70">
                  {o.status === "livree" ? "Livrée" : "Retirée"} à {fmtTime(o.handedAt!)}
                  {o.starsEarned != null && <span className="font-bold text-accent"> · +{o.starsEarned} ★</span>}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </StaffPage>
  );
}
