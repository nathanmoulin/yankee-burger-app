import { cn } from "@/lib/utils";

const TONES = { primary: "bg-primary", accent: "bg-accent", success: "bg-success", warning: "bg-warning", danger: "bg-danger", navy: "bg-navy" };

/** `value` entre 0 et 1. */
export function ProgressBar({ value, tone = "primary", label, className, trackClassName }: {
  value: number;
  tone?: keyof typeof TONES;
  label?: string;
  className?: string;
  trackClassName?: string;
}) {
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 100);
  return (
    <div
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className={cn("h-2 w-full overflow-hidden rounded-full bg-surface-2", trackClassName, className)}
    >
      <div className={cn("h-full rounded-full transition-[width] duration-500", TONES[tone])} style={{ width: `${pct}%` }} />
    </div>
  );
}
