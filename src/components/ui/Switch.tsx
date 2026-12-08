import { cn } from "@/lib/utils";

export function Switch({ checked, onChange, label, disabled }: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** nom accessible */
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-7 w-12 shrink-0 cursor-pointer rounded-full transition disabled:cursor-not-allowed disabled:opacity-45",
        checked ? "bg-success" : "bg-ink-3",
      )}
    >
      <span className={cn("absolute left-1 top-1 size-5 rounded-full bg-surface shadow-soft transition-transform", checked && "translate-x-5")} />
    </button>
  );
}
