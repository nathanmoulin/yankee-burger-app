import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function Stepper({ value, onChange, min = 0, max = 99, label = "quantité", className }: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label?: string;
  className?: string;
}) {
  const btn = "grid size-8 cursor-pointer place-items-center rounded-full bg-surface text-ink shadow-soft disabled:cursor-not-allowed disabled:opacity-40";
  return (
    <div className={cn("inline-flex items-center gap-2 rounded-full bg-surface-2 p-1", className)}>
      <button type="button" className={btn} aria-label={`Diminuer : ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}>
        <Minus className="size-4" />
      </button>
      <span className="min-w-6 text-center text-sm font-bold tabular-nums">{value}</span>
      <button type="button" className={btn} aria-label={`Augmenter : ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        <Plus className="size-4" />
      </button>
    </div>
  );
}
