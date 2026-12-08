/** Visuels du lot L-A : photo du restaurant, sinon le burger dessiné couche par couche, sinon un picto au trait. */
import { CakeSlice, Cherry, CupSoda, Donut, Drumstick, Flame, Hamburger, Package, Sandwich, Utensils, type LucideIcon } from "lucide-react";
import type { CategoryId, Product } from "@/data/menu";
import { PRODUCT_PHOTOS } from "@/data/photos";
import { cn } from "@/lib/utils";
import { BurgerStack } from "@/components/BurgerStack";
import { PhotoCrop } from "@/components/ProductCard";

/** Largeurs de dessin de `BurgerStack` (le composant les prend en unités SVG, pas en classes). */
export const STACK = { thumb: 46, row: 64, featured: 116, poster: 236, cut: 320 };

export const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  boeuf: Hamburger,
  chicken: Drumstick,
  classiques: Hamburger,
  doubles: Sandwich,
  texmex: Utensils,
  desserts: CakeSlice,
};

const PRODUCT_ICONS: Record<string, LucideIcon> = {
  wings: Drumstick,
  "wings-menu": Drumstick,
  nuggets: Drumstick,
  "mex-box": Package,
  "onion-rings": Donut,
  "chicken-donuts": Donut,
  "chili-cheese": Flame,
  "frites-boisson": CupSoda,
  "salade-fruits": Cherry,
};

export const productIcon = (p: Product) => PRODUCT_ICONS[p.id] ?? CATEGORY_ICONS[p.cat];

const SIZES = {
  thumb: { box: "size-14", icon: "size-7", stack: STACK.thumb },
  row: { box: "size-19", icon: "size-9", stack: STACK.row },
};

/** Vignette d'un produit, toujours décorative : le nom est écrit à côté. */
export function ProductArt({ product, size = "row", off, className }: {
  product: Product;
  size?: keyof typeof SIZES;
  off?: boolean;
  className?: string;
}) {
  const { box, icon, stack } = SIZES[size];
  const photo = PRODUCT_PHOTOS[product.id];
  const Icon = productIcon(product);

  return (
    <span aria-hidden="true" className={cn("grid shrink-0 place-items-center", box, off && "opacity-40 grayscale", className)}>
      {photo ? (
        <PhotoCrop photo={photo} className="size-full rounded-full" />
      ) : product.layers ? (
        <BurgerStack layers={product.layers} width={stack} spread={0} still />
      ) : (
        <span className="grid size-full place-items-center rounded-full bg-cream-2 text-navy">
          <Icon className={icon} strokeWidth={1.5} />
        </span>
      )}
    </span>
  );
}
