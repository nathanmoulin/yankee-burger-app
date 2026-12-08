import { motion, useReducedMotion } from "motion/react";
import type { Order, Slot } from "@/data/orders";
import { cn } from "@/lib/utils";
import { OrderTicket } from "@/components/OrderTicket";
import { LONG_WAIT_MIN, minutesSince } from "./kitchen-utils";

/** Ticket de la file : déplacement entre colonnes, flash « nouvelle commande » et alerte « non retirée ». */
export function KitchenTicket({ order, slot, clock, fresh, onAction, actionLabel }: {
  order: Order;
  slot: Slot | undefined;
  clock: string;
  fresh: boolean;
  onAction: () => void;
  actionLabel?: string;
}) {
  const reduce = useReducedMotion();
  const waiting = order.status === "prete" ? minutesSince(order.readyAt, clock) : 0;

  return (
    <motion.li
      layout={reduce ? false : "position"}
      layoutId={reduce ? undefined : `ticket-${order.id}`}
      transition={{ type: "spring", stiffness: 320, damping: 32 }}
      className={cn("relative rounded-card", fresh && "ring-2 ring-accent ring-offset-4 ring-offset-navy")}
    >
      {fresh && <p className="mb-1 text-center text-sm font-bold uppercase tracking-widest text-accent">Nouvelle commande</p>}
      {waiting >= LONG_WAIT_MIN && (
        <p className="mb-1 rounded-full bg-accent px-3 py-1 text-center text-sm font-bold uppercase text-ink">
          Non retirée depuis {waiting} min
        </p>
      )}
      <OrderTicket order={order} slot={slot} onAction={onAction} actionLabel={actionLabel} />
      {fresh && !reduce && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-card bg-accent"
          initial={{ opacity: 0.45 }}
          animate={{ opacity: [0.45, 0, 0.3, 0] }}
          transition={{ duration: 2.4 }}
        />
      )}
    </motion.li>
  );
}
