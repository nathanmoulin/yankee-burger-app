import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { nextTier, tierFor, type Tier, type TierId } from "@/data/loyalty";
import type { Customer } from "@/data/customers";
import { cn } from "@/lib/utils";
import { ProgressBar } from "@/components/ui/ProgressBar";

const TIER_TEXT: Record<TierId, string> = { rookie: "text-tier-rookie", yankee: "text-tier-yankee", legend: "text-tier-legend" };

/** Texte de progression : « Plus qu'1 commande avant Yankee ». */
export function tierProgress(ordersCount: number) {
  const tier = tierFor(ordersCount);
  const next = nextTier(ordersCount);
  if (!next) return { tier, next, ratio: 1, label: "Palier maximum atteint" };
  const left = next.minOrders - ordersCount;
  return {
    tier,
    next,
    ratio: (ordersCount - tier.minOrders) / (next.minOrders - tier.minOrders),
    label: left === 1 ? `Plus qu'1 commande avant ${next.label}` : `Plus que ${left} commandes avant ${next.label}`,
  };
}

/**
 * Carte de fidélité navy, traitée comme un objet : liseré rouge, grande ★ en motif, palier frappé en tampon.
 * `compact` : version courte (Mon compte). `stars` / `ordersCount` affichent une valeur intermédiaire pendant
 * la célébration ; le tampon se frappe quand le palier change.
 */
export function StarsCard({ customer, compact, stars, ordersCount, onClick, className }: {
  customer: Customer;
  compact?: boolean;
  stars?: number;
  ordersCount?: number;
  onClick?: () => void;
  className?: string;
}) {
  const count = ordersCount ?? customer.ordersCount;
  const { tier, ratio, label } = tierProgress(count);
  const balance = stars ?? customer.stars;

  const content = (
    <>
      <span aria-hidden="true" className={cn("pointer-events-none absolute -right-8 leading-none text-navy-2", compact ? "-top-6 text-display-lg" : "-top-8 text-display-bg")}>★</span>
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2 bg-primary" />

      {compact ? (
        <span className="relative flex items-center justify-between gap-3">
          <span>
            <span className="block text-xs font-bold text-cream-muted">Yankee Stars</span>
            <TierStamp tier={tier} compact />
          </span>
          <span className="font-display text-display-xs tabular-nums text-accent">{balance} ★</span>
        </span>
      ) : (
        <>
          <span className="relative flex items-center justify-between gap-3">
            <span>
              <span className="block text-sm font-bold">Yankee Stars</span>
              <span className="block text-xs text-cream-muted">{customer.name}</span>
            </span>
            <TierStamp tier={tier} />
          </span>
          <span className="relative block whitespace-nowrap font-display tabular-nums text-accent">
            <span className="text-display-lg">{balance}</span>
            <span className="text-display-xs"> ★</span>
          </span>
        </>
      )}

      <ProgressBar value={ratio} tone="accent" label={label} trackClassName={cn("relative bg-navy-3", compact ? "mt-3" : "mt-2")} />
      <span className="relative mt-2 block text-xs font-medium text-cream-muted">{label}</span>
    </>
  );

  const classes = cn(
    "relative block w-full overflow-hidden text-left text-cream shadow-client-float",
    compact ? "rounded-client-md px-4 pb-5 pt-4" : "rounded-client-lg px-6 pb-6 pt-5",
    "bg-navy",
    className,
  );

  return onClick ? (
    <button type="button" onClick={onClick} className={cn(classes, "cursor-pointer transition-transform duration-(--duration-press) active:scale-97")}>{content}</button>
  ) : (
    <div className={classes}>{content}</div>
  );
}

/** Le palier en tampon incliné ; au changement, le nouveau se frappe par-dessus l'ancien. */
function TierStamp({ tier, compact }: { tier: Tier; compact?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence initial={false} mode="popLayout">
      <motion.span
        key={tier.id}
        className={cn(
          "inline-block -rotate-6 font-display uppercase",
          compact ? "text-title" : "rounded-client-sm border-2 border-current px-3 text-title",
          TIER_TEXT[tier.id],
        )}
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 2.2, rotate: -18 }}
        animate={{ opacity: 1, scale: 1, rotate: -6 }}
        exit={{ opacity: 0, transition: { duration: 0.1 } }}
        transition={reduce ? { duration: 0.2 } : { type: "spring", stiffness: 520, damping: 24 }}
      >
        {tier.label}
      </motion.span>
    </AnimatePresence>
  );
}
