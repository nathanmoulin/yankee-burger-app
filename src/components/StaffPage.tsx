import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** En-tête commun des écrans cuisine et gérant. */
export function StaffPage({ title, subtitle, actions, children, className }: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-5", className)}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-[40px] uppercase leading-tight">{title}</h1>
          {subtitle && <p className="text-sm opacity-60">{subtitle}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
      {children}
    </div>
  );
}
