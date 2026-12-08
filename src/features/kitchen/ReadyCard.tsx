import { Check, MessageSquare } from "lucide-react";
import { slotLabel, type Order, type Slot } from "@/data/orders";
import { cn, fmtEuro } from "@/lib/utils";
import { lineTitle, removedLabels } from "@/lib/order";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Countdown } from "@/components/ui/Countdown";
import { LONG_WAIT_MIN, minutesSince } from "./kitchen-utils";

/** Commande prête au comptoir : n° d'appel géant et « Remis ». */
export function ReadyCard({ order, slot, clock, onHandOver, onRemind }: {
  order: Order;
  slot: Slot | undefined;
  clock: string;
  onHandOver: () => void;
  onRemind: () => void;
}) {
  const waiting = minutesSince(order.readyAt, clock);
  const long = waiting >= LONG_WAIT_MIN;

  return (
    <Card tone="navy" className={cn("flex h-full flex-col gap-3 border-2 border-transparent p-5", long && "border-accent")}>
      <div className="text-center">
        <p className="font-display text-[96px] uppercase leading-none">{order.code}</p>
        <p className="truncate text-xl font-bold">{order.customerName}</p>
        <p className="text-sm text-surface/70">Retrait {slot ? slotLabel(slot) : "--:--"}</p>
      </div>

      <div className="flex flex-wrap justify-center gap-1.5">
        {order.groupId && <Badge tone="accent">Tournée</Badge>}
        {order.payment === "sur_place" ? <Badge tone="warning">À encaisser {fmtEuro(order.total)}</Badge> : <Badge tone="success">Payée</Badge>}
        {order.payment === "titre_resto" && <Badge>Titre-resto</Badge>}
      </div>

      <ul className="space-y-1 border-t border-surface/15 pt-3 text-[15px]">
        {order.lines.map((line) => (
          <li key={line.id}>
            <span className="font-bold">{line.qty} × {lineTitle(line)}</span>
            {line.owner && <span className="text-surface/60"> · {line.owner}</span>}
            {line.drink && <span className="block text-sm text-surface/60">{line.drink}</span>}
            {removedLabels(line).map((r) => (
              <span key={r} className="mr-1 inline-block rounded bg-primary px-1.5 text-sm font-bold uppercase">{r}</span>
            ))}
          </li>
        ))}
      </ul>

      <div className="mt-auto space-y-3">
        {order.readyAt && (
          <p className={cn("rounded-2xl px-3 py-2 text-center text-sm", long ? "bg-accent text-ink" : "bg-navy-3")}>
            {long ? "Pas encore passé : attend " : "Prête depuis "}
            <Countdown since={order.readyAt} className="font-bold" />
          </p>
        )}
        {long && (
          <Button variant="ghost" size="sm" className="w-full" onClick={onRemind}>
            <MessageSquare className="size-4" /> Relancer le client
          </Button>
        )}
        <Button size="xl" className="uppercase" onClick={onHandOver} aria-label={`Remis : ${order.code}`}>
          <Check className="size-5" /> Remis
        </Button>
      </div>
    </Card>
  );
}
