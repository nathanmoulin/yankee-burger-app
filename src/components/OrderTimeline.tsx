import { Check } from "lucide-react";
import type { Fulfillment, OrderStatus } from "@/data/orders";
import { cn } from "@/lib/utils";

const PICKUP = ["Programmée", "En cuisine", "Prête"];
const DELIVERY = ["Programmée", "En cuisine", "Prête", "En route", "Livrée"];

const STEP: Record<OrderStatus, number> = {
  programmee: 0,
  a_lancer: 1,
  en_preparation: 1,
  prete: 2,
  en_livraison: 3,
  retiree: 3, // au-delà de la dernière étape : tout est coché
  livree: 5,
};

/** Frise de statut côté client, dessinée comme un trajet : trait plein parcouru, pointillé à venir (G14). */
export function OrderTimeline({ status, fulfillment = "retrait", className }: {
  status: OrderStatus;
  fulfillment?: Fulfillment;
  className?: string;
}) {
  const steps = fulfillment === "livraison" ? DELIVERY : PICKUP;
  const current = STEP[status];

  return (
    <ol className={cn("isolate flex w-full items-start", className)}>
      {steps.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={label} aria-current={active ? "step" : undefined} className="relative flex min-w-0 flex-1 flex-col items-center gap-1.5">
            {i > 0 && <span aria-hidden="true" className={cn("absolute right-1/2 top-5 w-full border-t-2", i <= current ? "border-primary" : "border-dashed border-ink-3")} />}
            <span className="relative z-10 grid size-10 place-items-center">
              <span
                className={cn(
                  "grid place-items-center rounded-full text-sm font-bold",
                  done && "size-7 bg-primary text-surface",
                  active && "size-10 bg-accent font-display text-xl text-navy shadow-client-sticker",
                  !done && !active && "size-7 border-2 border-line bg-bg text-ink-2",
                )}
              >
                {done ? <Check className="size-4" aria-hidden="true" /> : i + 1}
                {done && <span className="sr-only">fait</span>}
              </span>
            </span>
            <span className={cn("text-center text-xs leading-tight", active ? "font-bold" : "text-ink-2")}>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}
