import { Bike, Check, MapPin, Phone } from "lucide-react";
import { slotLabel, type Order, type Slot } from "@/data/orders";
import { fmtEuro } from "@/lib/utils";
import { itemCount, itemsLabel, lateMinutes, lineTitle, removedLabels } from "@/lib/order";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

/** Livraison à partir ou en route : adresse, contenu et action du moment. */
export function DeliveryCard({ order, slot, clock, onDepart, onDelivered, onKitchen, onCall }: {
  order: Order;
  slot: Slot | undefined;
  clock: string;
  onDepart: () => void;
  onDelivered: () => void;
  onKitchen: () => void;
  onCall: () => void;
}) {
  const late = lateMinutes(order, slot, clock);

  return (
    <Card tone="navy" className="flex h-full flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-display text-[40px] uppercase leading-none">{order.code}</p>
          <p className="truncate text-sm font-bold">{order.customerName}</p>
        </div>
        <div className="text-right">
          <p className="font-display text-[28px] tabular-nums leading-none text-accent">{slot ? slotLabel(slot) : "--:--"}</p>
          <p className="text-xs text-surface/60">heure promise</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <StatusBadge status={order.status} late={late > 0} />
        <Badge>{itemsLabel(itemCount(order.lines))}</Badge>
        {order.payment === "sur_place" && <Badge tone="warning">À encaisser {fmtEuro(order.total)}</Badge>}
      </div>

      <p className="flex gap-2 text-base font-bold">
        <MapPin className="mt-0.5 size-5 shrink-0 text-accent" />
        <span>{order.deliveryAddress ?? "Adresse non renseignée"}</span>
      </p>

      <ul className="space-y-1 text-sm text-surface/70">
        {order.lines.map((line) => (
          <li key={line.id}>
            {line.qty} × {lineTitle(line)}
            {line.drink ? ` · ${line.drink}` : ""}
            {removedLabels(line).map((r) => (
              <span key={r} className="ml-1 inline-block rounded bg-primary px-1.5 font-bold uppercase text-surface">{r}</span>
            ))}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex gap-2">
        {order.status === "prete" ? (
          <Button className="h-12 flex-1" onClick={onDepart}>
            <Bike className="size-5" /> Départ livreur
          </Button>
        ) : order.status === "en_livraison" ? (
          <Button className="h-12 flex-1" onClick={onDelivered}>
            <Check className="size-5" /> Livrée
          </Button>
        ) : (
          <Button variant="navy" className="h-12 flex-1 bg-navy-3" onClick={onKitchen}>
            Voir en cuisine
          </Button>
        )}
        <Button variant="ghost" className="h-12 px-4" onClick={onCall} aria-label={`Appeler le client de ${order.code}`}>
          <Phone className="size-5" />
        </Button>
      </div>
    </Card>
  );
}
