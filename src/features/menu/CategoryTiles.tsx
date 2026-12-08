import { useEffect, useRef } from "react";
import { CATEGORIES, type CategoryId } from "@/data/menu";
import { cn } from "@/lib/utils";
import { CATEGORY_ICONS } from "./visuals";

/** Onglets de catégories en tuiles à filet (G8) : la bande est coupée à droite, l'active en aplat. */
export function CategoryTiles({ value, counts, onChange }: {
  value: CategoryId;
  counts: Record<CategoryId, number>;
  onChange: (id: CategoryId) => void;
}) {
  const list = useRef<HTMLDivElement>(null);
  // la tuile active reste visible (arrivée depuis une catégorie de l'accueil)
  useEffect(() => {
    const el = list.current;
    const tab = el?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!el || !tab) return;
    el.scrollLeft += tab.getBoundingClientRect().left - el.getBoundingClientRect().left - (el.clientWidth - tab.offsetWidth) / 2;
  }, [value]);

  return (
    <div ref={list} role="tablist" aria-label="Catégories" className="flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none]">
      {CATEGORIES.map((c) => {
        const active = c.id === value;
        const Icon = CATEGORY_ICONS[c.id];
        return (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(c.id)}
            className={cn(
              "relative flex h-22 w-21 shrink-0 cursor-pointer flex-col justify-between rounded-client-sm border p-2 text-left transition-transform duration-(--duration-press) active:scale-97",
              active ? "border-navy bg-navy text-cream" : "border-line text-ink hover:border-navy",
            )}
          >
            <span className="flex items-start justify-between">
              <Icon className="size-7" strokeWidth={1.5} aria-hidden="true" />
              <span className={cn("text-xs font-bold tabular-nums", active ? "text-accent" : "text-ink-2")}>{counts[c.id]}</span>
            </span>
            <span className="text-xs font-bold leading-tight">{c.label}</span>
          </button>
        );
      })}
    </div>
  );
}
