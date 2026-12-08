import type { ButtonHTMLAttributes, Ref } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "navy" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "xl";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-primary text-surface shadow-cta hover:bg-primary-600",
  navy: "bg-navy text-surface hover:bg-navy-2",
  ghost: "border border-line bg-surface text-ink hover:bg-surface-2",
  danger: "bg-danger-50 text-danger hover:bg-danger hover:text-surface",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  xl: "h-14 w-full px-6 text-base",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  ref?: Ref<HTMLButtonElement>;
}

export function Button({ variant = "primary", size = "md", className, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full font-bold transition active:scale-[0.97]",
        "disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none disabled:active:scale-100",
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...props}
    />
  );
}
