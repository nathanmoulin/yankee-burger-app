import { cn } from "@/lib/utils";
import type { RushPoint } from "./day-stats";

const HEIGHT = 168;

function Bar({ value, max, className }: { value: number; max: number; className: string }) {
  return (
    <span className="flex w-full max-w-6 flex-col items-center justify-end">
      <span className="text-[11px] font-bold tabular-nums leading-4">{value}</span>
      <span className={cn("w-full rounded-t-md transition-[height] duration-500", className)} style={{ height: (value / max) * HEIGHT }} />
    </span>
  );
}

/** Barres doublées par créneau ; la colonne du pic de mardi dernier est mise en évidence. */
export function RushChart({ points, peakLabel }: { points: RushPoint[]; peakLabel: string }) {
  const max = Math.max(1, ...points.flatMap((p) => [p.today, p.lastWeek]));

  return (
    <figure className="space-y-3">
      <ul className="flex items-end gap-0.5 sm:gap-2">
        {points.map((p) => (
          <li
            key={p.label}
            aria-label={`${p.label} : ${p.today} commandes aujourd'hui, ${p.lastWeek} mardi dernier`}
            className={cn("flex min-w-0 flex-1 flex-col items-center gap-1 rounded-xl px-0.5 pt-1", p.label === peakLabel && "bg-accent-50 ring-1 ring-accent")}
          >
            <span aria-hidden="true" className="flex w-full items-end justify-center gap-0.5 sm:gap-1" style={{ height: HEIGHT + 16 }}>
              <Bar value={p.lastWeek} max={max} className="bg-ink-3/40" />
              <Bar value={p.today} max={max} className={p.upcoming ? "bg-primary/55" : "bg-primary"} />
            </span>
            <span aria-hidden="true" className={cn("pb-1 text-[10px] tabular-nums text-ink-2 sm:text-xs", p.label === peakLabel && "font-bold text-ink")}>
              {p.label}
            </span>
          </li>
        ))}
      </ul>
      <figcaption className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-2">
        <span className="flex items-center gap-1.5"><span className="size-3 rounded bg-ink-3/40" /> Mardi dernier (avant l'app)</span>
        <span className="flex items-center gap-1.5"><span className="size-3 rounded bg-primary" /> Aujourd'hui</span>
        <span className="flex items-center gap-1.5"><span className="size-3 rounded bg-primary/55" /> Aujourd'hui, déjà réservé</span>
      </figcaption>
    </figure>
  );
}
