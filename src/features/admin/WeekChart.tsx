import { WEEK_REVENUE } from "@/data/stats";
import { cn, fmtEuro } from "@/lib/utils";

const HEIGHT = 168;

/** CA en direct des 7 derniers jours ; la dernière barre est le midi en cours. */
export function WeekChart({ todayRevenue }: { todayRevenue: number }) {
  const days = WEEK_REVENUE.map((d, i) => {
    const today = i === WEEK_REVENUE.length - 1;
    return { label: today ? "auj." : d.day, revenue: today ? todayRevenue : d.revenue, today };
  });
  const max = Math.max(1, ...days.map((d) => d.revenue));

  return (
    <figure className="space-y-3">
      <ul className="flex items-end gap-1 sm:gap-3">
        {days.map((d) => (
          <li key={d.label} aria-label={`${d.label} : ${fmtEuro(d.revenue)}`} className="flex min-w-0 flex-1 flex-col items-center gap-1">
            <span aria-hidden="true" className="flex w-full flex-col items-center justify-end" style={{ height: HEIGHT + 20 }}>
              <span className="text-[10px] font-bold tabular-nums leading-5 sm:text-xs">{d.revenue ? `${Math.round(d.revenue)} €` : "Fermé"}</span>
              <span className={cn("w-full max-w-12 rounded-t-lg", d.today ? "bg-primary" : "bg-ink-3/40")} style={{ height: (d.revenue / max) * HEIGHT }} />
            </span>
            <span aria-hidden="true" className={cn("text-xs text-ink-2", d.today && "font-bold text-ink")}>{d.label}</span>
          </li>
        ))}
      </ul>
      <figcaption className="text-xs text-ink-2">Aujourd'hui : service du midi encore en cours, comparé à des journées complètes.</figcaption>
    </figure>
  );
}
