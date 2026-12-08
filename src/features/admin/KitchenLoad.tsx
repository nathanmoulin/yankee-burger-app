import type { Order, OrderStatus, Slot } from "@/data/orders";
import { itemCount, itemsLabel, lateMinutes } from "@/lib/order";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";

/** Repère de charge : ce que la cuisine absorbe sur un créneau de 15 min. */
const REFERENCE_LOAD = 8;

const STAGES: { status: OrderStatus; label: string }[] = [
  { status: "programmee", label: "Programmées" },
  { status: "a_lancer", label: "À lancer" },
  { status: "en_preparation", label: "En préparation" },
  { status: "prete", label: "Prêtes" },
];

/** Charge cuisine en direct, lue dans les mêmes commandes que l'écran de Samir. */
export function KitchenLoad({ orders, slots, clock }: { orders: Order[]; slots: Slot[]; clock: string }) {
  const active = orders.filter((o) => o.status === "a_lancer" || o.status === "en_preparation");
  const late = active.filter((o) => lateMinutes(o, slots.find((s) => s.id === o.slotId), clock) > 0);
  const items = active.reduce((n, o) => n + itemCount(o.lines), 0);
  const load = active.length / REFERENCE_LOAD;
  const level =
    active.length === 0 ? { label: "Cuisine au calme", tone: "success" as const, bar: "success" as const }
    : late.length > 0 || load >= 0.75 ? { label: "Sous tension", tone: "danger" as const, bar: "danger" as const }
    : load >= 0.5 ? { label: "Rush", tone: "warning" as const, bar: "warning" as const }
    : { label: "Sous contrôle", tone: "success" as const, bar: "success" as const };

  return (
    <Card className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-bold">Charge cuisine en direct</h2>
        <Badge tone={level.tone}>{level.label}</Badge>
      </div>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {STAGES.map((stage) => (
          <li key={stage.status} className="rounded-2xl bg-surface-2 px-3 py-2">
            <p className="font-display text-[28px] tabular-nums leading-tight">{orders.filter((o) => o.status === stage.status).length}</p>
            <p className="text-xs font-bold text-ink-2">{stage.label}</p>
          </li>
        ))}
      </ul>
      <ProgressBar value={load} tone={level.bar} label="Charge cuisine" />
      <p className="text-sm text-ink-2">
        {active.length} commande{active.length > 1 ? "s" : ""} à lancer ou sur le feu ({itemsLabel(items)}), repère : {REFERENCE_LOAD} par créneau.
        <span className={cn("font-bold", late.length > 0 ? "text-danger" : "text-success")}>
          {late.length > 0 ? ` En retard : ${late.map((o) => o.code).join(", ")}.` : " Aucun retard."}
        </span>
      </p>
    </Card>
  );
}
