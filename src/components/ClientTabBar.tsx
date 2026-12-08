import { Link, NavLink } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { Home, ShoppingBag, Star, Users, UtensilsCrossed } from "lucide-react";
import { cartTotal, useDemo } from "@/store/demo-store";
import { cn, fmtEuro } from "@/lib/utils";
import { itemCount, itemsLabel } from "@/lib/order";

const TABS = [
  { to: "/", label: "Accueil", icon: Home },
  { to: "/carte", label: "Carte", icon: UtensilsCrossed },
  { to: "/tournee", label: "Tournée", icon: Users },
  { to: "/stars", label: "Stars", icon: Star },
];

/** Cible tactile sans éclair gris ni sélection à l'appui long. */
const TAP = "cursor-pointer touch-manipulation select-none rounded-full transition-transform duration-(--duration-press) [-webkit-tap-highlight-color:transparent] active:scale-97";

/**
 * Navigation du client : pilule navy flottante (icônes seules) et bouton Panier détaché.
 * Elle flotte sur l'écran : le contenu défile dessous (fondu et réserve dans ClientScreen).
 * Hors de la pilule et du bouton, elle ne capte aucun toucher.
 * « Mon compte » s'ouvre par l'avatar de l'Accueil.
 */
export function ClientTabBar() {
  const reduced = useReducedMotion();
  const cart = useDemo((s) => s.cart);
  const groupSize = useDemo((s) => s.group?.members.length ?? 0);
  const celebrating = useDemo((s) => s.celebration !== null);
  const count = itemCount(cart);

  return (
    <nav aria-label="Navigation" className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-center gap-3 px-nav-x pb-[max(env(safe-area-inset-bottom),var(--spacing-nav-b))] pt-nav-t">
      <ul className="pointer-events-auto flex h-nav min-w-0 flex-1 items-center rounded-full bg-navy px-1.5 shadow-client-float">
        {TABS.map(({ to, label, icon: Icon }) => {
          const group = to === "/tournee" && groupSize > 0;
          const party = to === "/stars" && celebrating;
          const name = group ? `${label}, ${groupSize} personne${groupSize > 1 ? "s" : ""}` : party ? `${label}, nouvelles étoiles` : label;
          return (
            <li key={to} className="flex h-full flex-1">
              <NavLink to={to} end={to === "/"} aria-label={name} title={label} className={cn(TAP, "grid h-full w-full place-items-center focus-visible:-outline-offset-4 focus-visible:outline-accent")}>
                {({ isActive }) => (
                  <span className="relative grid size-touch place-items-center">
                    {isActive && (
                      // le disque glisse d'un onglet à l'autre ; en mouvement réduit, il apparaît en fondu
                      <motion.span
                        aria-hidden="true"
                        layoutId={reduced ? undefined : "nav-disc"}
                        initial={reduced ? { opacity: 0 } : false}
                        animate={{ opacity: 1 }}
                        transition={reduced ? { duration: 0.15 } : { type: "spring", duration: 0.3, bounce: 0.15 }}
                        className="absolute inset-0 rounded-full bg-cream"
                      />
                    )}
                    <Icon aria-hidden="true" className={cn("relative size-6 transition-colors duration-(--duration-ui)", isActive ? "text-navy" : "text-cream-muted")} />
                    {group && (
                      <span aria-hidden="true" className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-accent text-xs font-bold text-navy ring-2 ring-navy">
                        {groupSize}
                      </span>
                    )}
                    {party && <span aria-hidden="true" className="absolute right-1 top-1 size-2.5 rounded-full bg-accent motion-safe:animate-ping" />}
                  </span>
                )}
              </NavLink>
            </li>
          );
        })}
      </ul>

      <Link
        to="/panier"
        aria-label={count ? `Panier, ${itemsLabel(count)} · ${fmtEuro(cartTotal(cart))}` : "Panier, vide"}
        title="Panier"
        className={cn(TAP, "pointer-events-auto relative grid size-nav shrink-0 place-items-center bg-primary text-surface shadow-cta")}
      >
        <ShoppingBag aria-hidden="true" className="size-6" />
        {count > 0 && (
          // la pastille rebondit à chaque article ajouté
          <motion.span
            key={count}
            aria-hidden="true"
            initial={reduced ? false : { scale: 0.6 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.3, bounce: 0.3 }}
            className="absolute -right-1 -top-1 grid h-6 min-w-6 place-items-center rounded-full bg-accent px-1 text-xs font-bold tabular-nums text-navy ring-2 ring-bg"
          >
            {count}
          </motion.span>
        )}
      </Link>
    </nav>
  );
}
