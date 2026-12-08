import { cn } from "@/lib/utils";

export interface TabItem<T extends string> {
  id: T;
  label: string;
  emoji?: string;
  count?: number;
}

/** Onglets en pilules, défilement horizontal. */
export function Tabs<T extends string>({ items, value, onChange, className }: {
  items: TabItem<T>[];
  value: T;
  onChange: (id: T) => void;
  className?: string;
}) {
  return (
    <div role="tablist" className={cn("flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]", className)}>
      {items.map((it) => {
        const active = it.id === value;
        return (
          <button
            key={it.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(it.id)}
            className={cn(
              "flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-bold transition",
              active ? "border-navy bg-navy text-surface" : "border-line bg-surface text-ink-2 hover:border-navy",
            )}
          >
            {it.emoji && <span aria-hidden="true">{it.emoji}</span>}
            {it.label}
            {it.count != null && <span className={cn("text-xs", active ? "text-accent" : "text-ink-3")}>{it.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
