import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function EmptyState({ emoji = "🍟", title, text, action, className }: {
  emoji?: string;
  title: string;
  text?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center gap-3 px-6 py-10 text-center", className)}>
      <span className="grid size-20 place-items-center rounded-full bg-navy text-4xl" aria-hidden="true">{emoji}</span>
      <p className="font-display text-xl uppercase">{title}</p>
      {text && <p className="max-w-xs text-sm opacity-70">{text}</p>}
      {action}
    </div>
  );
}
