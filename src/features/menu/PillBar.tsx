import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const TONES = {
  primary: { bar: "bg-primary text-surface shadow-cta", knob: "bg-cream text-primary" },
  navy: { bar: "bg-navy text-cream", knob: "bg-cream text-navy" },
};

const SIZES = {
  bar: { bar: "h-bar gap-3 pl-6 pr-2 text-base", knob: "h-14 w-18 text-2xl" },
  tight: { bar: "h-bar gap-2 pl-5 pr-2 text-sm", knob: "size-14 text-xl" },
  compact: { bar: "h-touch gap-2 pl-5 pr-1 text-sm", knob: "h-9 w-12 text-lg" },
};

/** Barre d'action pilule avec « ››› » (geste signature G4). */
export function PillBar({ tone = "primary", size = "bar", className, children, type = "button", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: keyof typeof TONES;
  size?: keyof typeof SIZES;
}) {
  return (
    <button
      type={type}
      className={cn(
        "flex w-full min-w-0 cursor-pointer items-center rounded-full font-bold transition-transform duration-(--duration-press) ease-enter active:scale-97",
        "disabled:cursor-not-allowed disabled:bg-surface-2 disabled:text-ink-2 disabled:shadow-none disabled:active:scale-100",
        TONES[tone].bar,
        SIZES[size].bar,
        className,
      )}
      {...props}
    >
      <span className="min-w-0 flex-1 truncate text-left">{children}</span>
      {!props.disabled && (
        <span aria-hidden="true" className={cn("grid shrink-0 place-items-center rounded-full font-display leading-none", TONES[tone].knob, SIZES[size].knob)}>
          ›››
        </span>
      )}
    </button>
  );
}
