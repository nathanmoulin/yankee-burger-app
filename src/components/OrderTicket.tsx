import { ChevronsRight } from "lucide-react";
import { slotLabel, type Order, type Slot } from "@/data/orders";
import { useDemo } from "@/store/demo-store";
import { cn } from "@/lib/utils";
import { lateMinutes, lineTitle, removedLabels } from "@/lib/order";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Countdown } from "@/components/ui/Countdown";

const NEXT_ACTION: Partial<Record<Order["status"], string>> = {
  programmee: "Passer à lancer",
  a_lancer: "Lancer",
  en_preparation: "Prête",
  prete: "Remis",
  en_livraison: "Livrée",
};

/**
 * Ticket cuisine, pensé pour être lu à 2 mètres sur fond navy.
 * Un tap sur le ticket déclenche `onAction` (étape suivante, « Remis »…).
 */
export function OrderTicket({ order, slot, onAction, actionLabel }: {
  order: Order;
  slot: Slot | undefined;
  onAction?: () => void;
  actionLabel?: string;
}) {
  const clock = useDemo((s) => s.clock);
  const late = lateMinutes(order, slot, clock);
  const arriving = order.status === "a_lancer" && !!order.arrivingAt;
  const label = actionLabel ?? NEXT_ACTION[order.status];

  const timer =
    order.status === "en_preparation" && order.startedAt ? { since: order.startedAt, prefix: "En cuisine" }
    : order.status === "prete" && order.readyAt ? { since: order.readyAt, prefix: "Attend" }
    : null;

  const content = (
    <>
      <span className="flex items-start justify-between gap-2">
        <span className="font-display text-[40px] uppercase leading-none">{order.code}</span>
        <span className="text-right">
          <span className="block font-display text-xl tabular-nums text-accent">{slot ? slotLabel(slot) : "--:--"}</span>
          {late > 0 && <span className="block text-sm font-bold text-primary-100">+{late} min</span>}
        </span>
      </span>
      <span className="block truncate text-sm font-bold">{order.customerName}</span>

      <span className="flex flex-wrap gap-1.5">
        <StatusBadge status={order.status} late={late > 0} />
        {order.groupId && <Badge tone="accent">Tournée</Badge>}
        {order.fulfillment === "livraison" && <Badge tone="info">Livraison</Badge>}
        {order.payment === "titre_resto" && <Badge>Titre-resto</Badge>}
        {order.payment === "sur_place" && <Badge tone="warning">À encaisser</Badge>}
        {arriving && <Badge tone="danger">Arrive</Badge>}
      </span>

      <span className="block space-y-1.5 border-t border-surface/15 pt-2">
        {order.lines.map((line) => (
          <span key={line.id} className="block text-[15px] leading-snug">
            <span className="font-bold">{line.qty} × {lineTitle(line)}</span>
            {line.owner && <span className="text-surface/60"> · {line.owner}</span>}
            {line.drink && <span className="block text-sm text-surface/60">{line.drink}</span>}
            {removedLabels(line).map((r) => (
              <span key={r} className="mr-1 inline-block rounded bg-primary px-1.5 text-sm font-bold uppercase">{r}</span>
            ))}
          </span>
        ))}
      </span>

      {timer && (
        <span className="block text-sm text-surface/70">
          {timer.prefix} <Countdown since={timer.since} className="font-bold text-surface" />
        </span>
      )}

      {onAction && label && (
        <span className="flex items-center justify-center gap-1 rounded-full bg-surface py-2.5 text-sm font-bold uppercase text-navy">
          {label} <ChevronsRight className="size-4" />
        </span>
      )}
    </>
  );

  const classes = cn(
    "flex w-full flex-col gap-2 rounded-card border-2 border-transparent bg-navy-2 p-4 text-left text-surface",
    late > 0 && "border-danger bg-primary-600/35",
    arriving && "border-primary motion-safe:animate-alert",
  );

  return onAction ? (
    <button type="button" onClick={onAction} className={cn(classes, "cursor-pointer transition active:scale-[0.98]")}>{content}</button>
  ) : (
    <div className={classes}>{content}</div>
  );
}
