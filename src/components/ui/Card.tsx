import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/** `navy` : carte sur fond sombre (cuisine, fidélité). */
export function Card({ tone = "surface", className, ...props }: HTMLAttributes<HTMLDivElement> & { tone?: "surface" | "navy" }) {
  return (
    <div
      className={cn(
        "rounded-card p-4",
        tone === "surface" ? "border border-line bg-surface shadow-soft" : "bg-navy-2 text-surface",
        className,
      )}
      {...props}
    />
  );
}
