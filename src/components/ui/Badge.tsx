import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { STATUS_LABELS, type OrderStatus } from "@/data/orders";
import { TAG_LABELS, type Tag } from "@/data/menu";

export type BadgeTone = "neutral" | "info" | "warning" | "navy" | "success" | "danger" | "accent";

const TONES: Record<BadgeTone, string> = {
  neutral: "bg-surface-2 text-ink-2",
  info: "bg-info-50 text-info",
  warning: "bg-warning-50 text-warning",
  navy: "bg-navy text-surface",
  success: "bg-success-50 text-success",
  danger: "bg-danger-50 text-danger",
  accent: "bg-accent-50 text-ink",
};

export function Badge({ tone = "neutral", className, children }: { tone?: BadgeTone; className?: string; children: ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-bold", TONES[tone], className)}>
      {children}
    </span>
  );
}

const STATUS_TONES: Record<OrderStatus, BadgeTone> = {
  programmee: "info",
  a_lancer: "warning",
  en_preparation: "navy",
  prete: "success",
  retiree: "neutral",
  en_livraison: "accent",
  livree: "neutral",
};

/** Statut d'une commande ; `late` force « Retard » en rouge. */
export function StatusBadge({ status, late, className }: { status: OrderStatus; late?: boolean; className?: string }) {
  return (
    <Badge tone={late ? "danger" : STATUS_TONES[status]} className={className}>
      {late ? "Retard" : STATUS_LABELS[status]}
    </Badge>
  );
}

const TAG_TONES: Record<Tag, BadgeTone> = { hot: "danger", veg: "success", new: "info", xxl: "navy", best: "accent" };

export function TagBadge({ tag }: { tag: Tag }) {
  return <Badge tone={TAG_TONES[tag]}>{TAG_LABELS[tag]}</Badge>;
}
