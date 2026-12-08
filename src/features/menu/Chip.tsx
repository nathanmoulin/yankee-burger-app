import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const ACTIVE = {
  navy: "border-navy bg-navy text-cream",
  danger: "border-primary-600 bg-primary-600 text-surface",
};

/** Pastille à bascule (G13) : filet quand elle est libre, aplat quand elle est choisie. */
export function Chip({ active, tone = "navy", className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & {
  active: boolean;
  tone?: keyof typeof ACTIVE;
}) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex h-touch shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-4 text-sm font-bold transition-transform duration-(--duration-press) active:scale-97",
        active ? ACTIVE[tone] : "border-line bg-surface text-ink hover:border-navy",
        className,
      )}
      {...props}
    />
  );
}
