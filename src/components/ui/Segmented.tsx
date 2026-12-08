import { cn } from "@/lib/utils";

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  /** petite ligne sous le libellé (prix, raison d'indisponibilité) */
  hint?: string;
  disabled?: boolean;
}

/** Bascule à 2 ou 3 choix (Seul / Menu, Retrait / Livraison). */
export function Segmented<T extends string>({ options, value, onChange, className }: {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}) {
  return (
    <div role="radiogroup" className={cn("flex w-full gap-1 rounded-full bg-surface-2 p-1", className)}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={o.disabled}
            onClick={() => onChange(o.value)}
            className={cn(
              "min-w-0 flex-1 cursor-pointer rounded-full px-3 py-2 text-sm font-bold leading-tight transition",
              active ? "bg-navy text-surface shadow-soft" : "text-ink-2 hover:text-ink",
              "disabled:cursor-not-allowed disabled:opacity-45",
            )}
          >
            <span className="block truncate">{o.label}</span>
            {o.hint && <span className={cn("block truncate text-xs font-medium", active ? "text-accent" : "text-ink-3")}>{o.hint}</span>}
          </button>
        );
      })}
    </div>
  );
}
