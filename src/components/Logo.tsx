import { cn } from "@/lib/utils";

/** Logo burger Yankee (repris de la maquette du site) : dôme étoilé et deux bandes rouges. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={cn("size-9 shrink-0", className)}>
      <path d="M4 26a20 20 0 0 1 40 0z" className="fill-navy-3" />
      <g className="fill-surface">
        {[[14, 18], [22, 13], [30, 16], [20, 21], [34, 22]].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.7" />
        ))}
      </g>
      <rect x="4" y="30" width="40" height="5" rx="2" className="fill-primary" />
      <rect x="4" y="39" width="40" height="5" rx="2" className="fill-primary" />
    </svg>
  );
}
