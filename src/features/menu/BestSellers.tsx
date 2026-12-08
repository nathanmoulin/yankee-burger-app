import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { PRODUCTS, type Product } from "@/data/menu";
import { useDemo } from "@/store/demo-store";
import { cn, fmtEuro } from "@/lib/utils";
import { BurgerStack } from "@/components/BurgerStack";
import { productIcon, ProductArt, STACK } from "./visuals";
import { priceLabel } from "./shared";

/** Les best-sellers disponibles passent devant : l'affiche n'est jamais en rupture s'il en reste un. */
function useBest() {
  const availability = useDemo((s) => s.availability);
  const list = PRODUCTS.filter((p) => p.tags.includes("best")).sort((a, b) => Number(availability[b.id]) - Number(availability[a.id]));
  return { list, availability };
}

/** Prix mis en avant sur la pastille : le menu pour un burger, sinon le prix fixe. */
const headline = (p: Product) => (p.menu != null ? { label: "Menu", price: p.menu } : { label: "Seul", price: p.price ?? 0 });

/**
 * Affiche du best-seller (gestes G1, G2, G17, G18) : mot géant ton sur ton coupé aux bords,
 * titre mordu par le burger, pastille prix inclinée.
 */
export function BestPoster({ header }: { header: ReactNode }) {
  const { list, availability } = useBest();
  const hero = list[0];
  if (!hero) return null;
  const available = availability[hero.id] ?? false;
  const { label, price } = headline(hero);
  const Icon = productIcon(hero);

  return (
    <section aria-label="Best-seller du jour" className="relative overflow-hidden bg-navy pb-8 text-cream">
      <p aria-hidden="true" className="pointer-events-none absolute left-1/2 top-60 -translate-x-1/2 select-none whitespace-nowrap font-display text-display-bg uppercase text-navy-2">
        {hero.name}
      </p>
      {header}

      <div className={cn("relative mt-2", !available && "grayscale")}>
        <div aria-hidden="true" className="relative z-10 flex items-center justify-between gap-3 pl-6 pr-5">
          <p className="-rotate-3 font-script text-3xl text-accent">Un max de</p>
          <p className="text-xs text-cream-muted">Best-seller du jour</p>
        </div>
        <h2 className="text-center font-display text-display-lg uppercase">
          {hero.name.split(" ").map((word) => <span key={word} className="block whitespace-nowrap">{word}</span>)}
        </h2>
        <div aria-hidden="true" className="relative -mt-7 flex justify-center">
          {hero.layers ? (
            <BurgerStack layers={hero.layers} width={STACK.poster} spread={3} still />
          ) : (
            <span className="grid size-60 place-items-center rounded-full bg-cream text-navy">
              <Icon className="size-32" strokeWidth={1} />
            </span>
          )}
        </div>
        <p aria-hidden="true" className="absolute right-3 top-28 z-20 grid size-24 rotate-12 place-content-center rounded-full bg-accent text-center text-navy shadow-client-sticker">
          <span className="text-xs font-bold uppercase">{available ? label : "Rupture"}</span>
          <span className="font-display text-2xl tabular-nums">{fmtEuro(price)}</span>
        </p>
        <Link
          to={`/produit/${hero.id}`}
          aria-label={`Voir ${hero.name} : ${priceLabel(hero)}${available ? "" : ", en rupture"}`}
          className="absolute inset-0 focus-visible:-outline-offset-4"
        />
      </div>
    </section>
  );
}

/** Les autres best-sellers, en lignes à filets sous l'affiche. */
export function OtherBest() {
  const { list, availability } = useBest();
  const others = list.slice(1);
  if (others.length === 0) return null;

  return (
    <ul className="divide-y divide-line border-y border-line">
      {others.map((p) => {
        const available = availability[p.id] ?? false;
        return (
          <li key={p.id}>
            <Link to={`/produit/${p.id}`} className="flex items-center gap-3 py-3">
              <ProductArt product={p} size="thumb" off={!available} />
              <span className="min-w-0 flex-1">
                <span className="block font-bold">{p.name}</span>
                <span className="line-clamp-1 text-xs text-ink-2">{p.desc}</span>
              </span>
              <span className={cn("shrink-0 text-lg font-bold tabular-nums", available ? "text-primary-600" : "text-ink-2")}>
                {available ? fmtEuro(headline(p).price) : "Rupture"}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
