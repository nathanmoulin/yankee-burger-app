/** Étiquettes produit du lot L-A : un picto au trait et un mot, jamais d'emoji. */
import { Flame, Leaf, Maximize2, Sparkles, Star, type LucideIcon } from "lucide-react";
import type { Tag } from "@/data/menu";

export const TAGS: Record<Tag, { label: string; Icon: LucideIcon }> = {
  hot: { label: "Épicé", Icon: Flame },
  veg: { label: "Végé", Icon: Leaf },
  new: { label: "Nouveau", Icon: Sparkles },
  xxl: { label: "XXL", Icon: Maximize2 },
  best: { label: "Best-seller", Icon: Star },
};

export function TagMark({ tag }: { tag: Tag }) {
  const { label, Icon } = TAGS[tag];
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-bold">
      <Icon className="size-3.5" aria-hidden="true" /> {label}
    </span>
  );
}
