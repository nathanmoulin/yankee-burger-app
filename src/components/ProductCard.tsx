import { Plus } from "lucide-react";
import { unitPrice, type Formula, type Product } from "@/data/menu";
import { PRODUCT_PHOTOS, type Photo } from "@/data/photos";
import { cn, fmtEuro } from "@/lib/utils";
import { TagBadge } from "@/components/ui/Badge";

const DISC = { sm: "size-12 text-2xl", md: "size-16 text-3xl", lg: "size-24 text-5xl" };

/** Emoji sur disque navy avec motif d'étoiles (les visuels du prototype). */
export function EmojiDisc({ emoji, size = "md", className }: { emoji: string; size?: keyof typeof DISC; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("relative grid shrink-0 place-items-center rounded-full bg-navy", DISC[size], className)}>
      <span className="absolute right-1 top-0.5 text-[10px] text-accent">★</span>
      <span className="absolute bottom-1 left-1 text-[8px] text-surface/60">★</span>
      {emoji}
    </span>
  );
}

/** Photo recadrée dans un conteneur de taille fixe (donnée par `className`). */
export function PhotoCrop({ photo, alt = "", className }: { photo: Photo; alt?: string; className?: string }) {
  return (
    <span className={cn("block shrink-0 overflow-hidden bg-cream-2", className)}>
      <img src={photo.src} alt={alt} width={800} height={800} decoding="async" className="size-full object-cover" style={{ objectPosition: photo.focus, transformOrigin: photo.focus, scale: String(photo.zoom) }} />
    </span>
  );
}

/** Visuel d'un produit : sa photo quand le restaurant en a une, sinon l'emoji sur disque. */
export function ProductVisual({ product, size = "md", className }: { product?: Product; size?: keyof typeof DISC; className?: string }) {
  const photo = product && PRODUCT_PHOTOS[product.id];
  if (!photo) return <EmojiDisc emoji={product?.emoji ?? "🍔"} size={size} className={className} />;
  return <PhotoCrop photo={photo} className={cn("rounded-full", DISC[size], className)} />;
}

/**
 * Carte produit de la liste. `available` et `reason` viennent du store (ruptures).
 * `onAdd` affiche un bouton « + » d'ajout direct (produits à prix fixe).
 */
export function ProductCard({ product, formula = "seul", available, reason, onOpen, onAdd }: {
  product: Product;
  formula?: Formula;
  available: boolean;
  reason?: string;
  onOpen: () => void;
  onAdd?: () => void;
}) {
  const price = unitPrice(product, formula);
  return (
    <div className={cn("flex items-center gap-2 rounded-card border border-line bg-surface p-3 shadow-soft", !available && "bg-surface-2 shadow-none")}>
      <button type="button" onClick={onOpen} disabled={!available} className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left disabled:cursor-not-allowed">
        <ProductVisual product={product} className={cn(!available && "opacity-40 grayscale")} />
        <span className="min-w-0 flex-1">
          <span className={cn("block font-display text-lg uppercase leading-tight", !available && "text-ink-3")}>{product.name}</span>
          <span className="line-clamp-2 text-xs text-ink-2">{product.desc}</span>
          {available ? (
            <span className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <span className="text-sm font-bold text-primary">{product.from ? "dès " : ""}{fmtEuro(price)}</span>
              {product.tags.map((t) => <TagBadge key={t} tag={t} />)}
            </span>
          ) : (
            <span className="mt-1.5 block text-xs font-bold text-danger">Rupture{reason ? ` · ${reason}` : ""}</span>
          )}
        </span>
      </button>
      {onAdd && available && (
        <button type="button" onClick={onAdd} aria-label={`Ajouter ${product.name}`} className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-primary text-surface shadow-cta">
          <Plus className="size-5" />
        </button>
      )}
    </div>
  );
}
