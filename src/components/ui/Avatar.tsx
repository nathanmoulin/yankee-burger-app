import { cn, initials } from "@/lib/utils";

const SIZES = { sm: "size-8 text-xs", md: "size-11 text-sm", lg: "size-16 text-xl" };

export function Avatar({ name, size = "md", className }: { name: string; size?: keyof typeof SIZES; className?: string }) {
  return (
    <span
      title={name}
      className={cn("grid shrink-0 place-items-center rounded-full bg-navy font-bold text-surface", SIZES[size], className)}
    >
      {initials(name)}
    </span>
  );
}
