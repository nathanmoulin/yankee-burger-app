import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Étapes reliées par un pointillé vertical : l'heure, puis le lieu (G14). */
export function Route({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("relative space-y-3", className)}>{children}</div>;
}

export function RouteStop({ icon: Icon, last, action, children }: {
  icon: LucideIcon;
  /** dernière étape : le pointillé s'arrête là */
  last?: boolean;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="relative flex items-start gap-4">
      {!last && <span aria-hidden="true" className="absolute -bottom-3 left-5.5 top-11 border-l-2 border-dashed border-primary" />}
      <span aria-hidden="true" className="grid size-touch shrink-0 place-items-center rounded-full bg-navy text-cream">
        <Icon className="size-5" />
      </span>
      <div className="min-w-0 flex-1">{children}</div>
      {action}
    </div>
  );
}
