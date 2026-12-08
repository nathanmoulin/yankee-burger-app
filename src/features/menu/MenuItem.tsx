/** Les deux formes d'un produit sur la carte : ligne typographique (G19) et rangée débordante (G7). */
import { Plus } from "lucide-react";
import { unitPrice, type Formula, type Product } from "@/data/menu";
import { cn, fmtEuro } from "@/lib/utils";
import { BurgerStack } from "@/components/BurgerStack";
import { TagMark } from "./tags";
import { ProductArt, productIcon, STACK } from "./visuals";

export interface MenuItemProps {
  product: Product;
  formula: Formula;
  available: boolean;
  onOpen: () => void;
  /** bouton « + » d'ajout direct (produits à prix fixe) */
  onAdd?: () => void;
}

/** « dès » reste en texte courant : seul le montant est un chiffre d'affiche. */
function Price({ product, formula }: { product: Product; formula: Formula }) {
  return (
    <>
      {product.from && <span className="mr-1 font-sans text-xs font-bold normal-case">dès</span>}
      {fmtEuro(unitPrice(product, formula))}
    </>
  );
}

/** « menu 14,80 € » quand on regarde le prix seul, et inversement. */
const otherPrice = (p: Product, f: Formula) =>
  p.price != null ? null : f === "seul" ? `menu ${fmtEuro(unitPrice(p, "menu"))}` : `seul ${fmtEuro(unitPrice(p, "seul"))}`;

function AddButton({ product, onAdd }: { product: Product; onAdd: () => void }) {
  return (
    <button
      type="button"
      onClick={onAdd}
      aria-label={`Ajouter ${product.name}`}
      className="grid size-touch shrink-0 cursor-pointer place-items-center rounded-full bg-primary text-surface shadow-cta transition-transform duration-(--duration-press) active:scale-97"
    >
      <Plus className="size-5" aria-hidden="true" />
    </button>
  );
}

export function MenuRow({ product, formula, available, onOpen, onAdd }: MenuItemProps) {
  const other = otherPrice(product, formula);
  return (
    <li className="flex items-center gap-2 py-4">
      <button type="button" onClick={onOpen} disabled={!available} className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left disabled:cursor-not-allowed">
        <ProductArt product={product} size="thumb" off={!available} />
        <span className="min-w-0 flex-1">
          <span className="flex items-start justify-between gap-2">
            <span className={cn("min-w-0 font-display text-2xl uppercase leading-tight", !available && "text-ink-2")}>{product.name}</span>
            {available && <span className="shrink-0 font-display text-2xl leading-tight tabular-nums text-primary"><Price product={product} formula={formula} /></span>}
          </span>
          <span className="line-clamp-2 text-xs text-ink-2">{product.desc}</span>
          {available ? (
            (other || product.tags.length > 0) && (
              <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-2">
                {other && <span className="text-xs tabular-nums">{other}</span>}
                {product.tags.map((t) => <TagMark key={t} tag={t} />)}
              </span>
            )
          ) : (
            <span className="mt-1 block text-xs font-bold text-danger-ink">Rupture{product.unavailableReason ? ` · ${product.unavailableReason}` : ""}</span>
          )}
        </span>
      </button>
      {onAdd && available && <AddButton product={product} onAdd={onAdd} />}
    </li>
  );
}

export function FeaturedItem({ product, formula, onOpen, onAdd }: Omit<MenuItemProps, "available">) {
  const other = otherPrice(product, formula);
  const Icon = productIcon(product);
  return (
    <li className="relative pb-1 pt-6">
      <button
        type="button"
        onClick={onOpen}
        className="block min-h-36 w-full cursor-pointer rounded-client-md bg-navy p-4 pr-36 text-left text-cream transition-transform duration-(--duration-press) active:scale-97"
      >
        <span className="flex items-center gap-1 text-accent"><TagMark tag="best" /></span>
        <span className="mt-1 block font-display text-title uppercase">{product.name}</span>
        <span className="block font-display text-title tabular-nums text-accent"><Price product={product} formula={formula} /></span>
        <span className="block text-xs text-cream-muted">{other ?? product.desc}</span>
      </button>
      <span aria-hidden="true" className="pointer-events-none absolute right-3 top-0 grid h-36 w-32 place-items-center">
        {product.layers ? (
          <BurgerStack layers={product.layers} width={STACK.featured} spread={2} still />
        ) : (
          <span className="grid size-28 place-items-center rounded-full bg-cream text-navy">
            <Icon className="size-14" strokeWidth={1.25} />
          </span>
        )}
      </span>
      {onAdd && <span className="absolute bottom-4 right-4"><AddButton product={product} onAdd={onAdd} /></span>}
    </li>
  );
}
