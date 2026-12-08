import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, MapPin, Phone, Store } from "lucide-react";
import { selectMe, useDemo } from "@/store/demo-store";
import { SAVED_ADDRESS } from "@/data/customers";
import { productById, unitPrice } from "@/data/menu";
import { RESTAURANT } from "@/data/orders";
import { cn, fmtEuro } from "@/lib/utils";
import { itemCount, itemsLabel } from "@/lib/order";
import { ClientScreen } from "@/components/ClientScreen";
import { StarsCard } from "@/components/StarsCard";
import { Button } from "@/components/ui/Button";
import { PillBar } from "@/features/menu/PillBar";
import { refusedByValidatedGroup } from "@/features/menu/shared";
import { ProductArt } from "@/features/menu/visuals";
import { PastOrders, TodayOrders } from "./OrderSections";

export default function AccountScreen() {
  const navigate = useNavigate();
  const me = useDemo(selectMe);
  const address = useDemo((s) => s.checkout.deliveryAddress) || SAVED_ADDRESS;
  const settings = useDemo((s) => s.settings);
  const pushToast = useDemo((s) => s.pushToast);
  const simulated = (body: string) => pushToast({ tone: "info", title: "Simulé dans la démo", body });

  return (
    <ClientScreen bodyClassName="px-0 pb-0">
      {/* en-tête navy à vague (G10) : le prénom en affiche */}
      <header className="bg-navy px-5 pt-1 text-cream">
        <h1>
          <span className="block text-sm font-bold text-cream-muted">Mon compte</span>
          {/* mt-3 : l'accent d'une capitale Anton dépasse la hauteur de ligne */}
          <span className="mt-3 block font-display text-display-sm uppercase">{me.firstName}</span>
        </h1>
        <p className="mt-2 text-sm text-cream-muted">
          {me.name} · <span className="tabular-nums">{me.phone}</span>
          <span className="block">{me.ordersCount} commandes sur 12 mois</span>
        </p>
      </header>
      <svg aria-hidden="true" viewBox="0 0 390 32" preserveAspectRatio="none" className="-mt-px block h-8 w-full fill-navy">
        <path d="M0 0H390V12C330 36 268 30 196 18S70 4 0 26Z" />
      </svg>

      <div className="space-y-7 px-5 pt-2">
        <Section title="Aujourd'hui">
          <TodayOrders />
        </Section>

        <StarsCard customer={me} compact onClick={() => navigate("/stars")} />

        <Section title="Mon habituel">
          <Usual />
        </Section>

        <Section title="Commandes passées">
          <PastOrders />
        </Section>

        <Section title="Livraison et restaurant">
          <ul className="divide-y divide-line border-y border-line">
            <li className="flex items-center gap-3 py-3">
              <MapPin aria-hidden="true" className="size-5 shrink-0 text-primary" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold">{address}</p>
                <p className={cn("text-xs", settings.deliveryEnabled ? "text-ink-2" : "font-bold text-warning-ink")}>
                  {settings.deliveryEnabled
                    ? `Zone ${settings.deliveryZoneKm} km · frais ${fmtEuro(settings.deliveryFee)}`
                    : "Livraison indisponible aujourd'hui"}
                </p>
              </div>
              <Button variant="ghost" onClick={() => simulated("La modification de l'adresse enregistrée arrivera avec les vrais comptes.")}>
                Modifier
              </Button>
            </li>
            <li className="flex items-center gap-3 py-3">
              <Store aria-hidden="true" className="size-5 shrink-0 text-primary" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold">{RESTAURANT.name}</p>
                <p className="text-xs text-ink-2">{RESTAURANT.address}</p>
                <p className="text-xs text-ink-2">{RESTAURANT.hours}</p>
              </div>
              <Button variant="navy" aria-label={`Appeler le ${RESTAURANT.phone}`} onClick={() => simulated(`L'app appellerait le ${RESTAURANT.phone}.`)}>
                <Phone aria-hidden="true" className="size-4" /> Appeler
              </Button>
            </li>
          </ul>
        </Section>

        <Button variant="ghost" className="w-full" onClick={() => simulated("La déconnexion est désactivée : Inès reste connectée.")}>
          <LogOut aria-hidden="true" className="size-4" /> Se déconnecter
        </Button>
      </div>

      {/* le mot de la maison en pied (G19) */}
      <p aria-hidden="true" className="mt-6 select-none whitespace-nowrap pb-4 text-center font-display text-display-md uppercase text-navy">
        Yankee<span className="text-primary">.</span>
      </p>
    </ClientScreen>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 text-base font-bold">{title}</h2>
      {children}
    </section>
  );
}

/** « Mon habituel » : recommander en un geste (F7). */
function Usual() {
  const me = useDemo(selectMe);
  const availability = useDemo((s) => s.availability);
  const cart = useDemo((s) => s.cart);
  const inCart = itemCount(cart.filter((l) => l.productId === me.usual?.productId && !l.rewardId));
  const reorderUsual = useDemo((s) => s.reorderUsual);
  const product = me.usual ? productById(me.usual.productId) : undefined;

  if (!me.usual || !product) return <p className="text-sm text-ink-2">Ton habituel apparaîtra après ta première commande.</p>;

  const available = availability[product.id];

  return (
    <div className="border-y border-line py-3">
      <div className="flex items-center gap-3">
        <ProductArt product={product} size="thumb" off={!available} />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold leading-snug">{me.usual.label}</p>
          <p className="text-sm font-bold text-primary-600">{fmtEuro(unitPrice(product, me.usual.formula))}</p>
          {!available && <p className="text-xs font-bold text-danger-ink">En rupture pour le moment</p>}
          {available && inCart > 0 && <p className="text-xs text-ink-2">Dans ton panier : {itemsLabel(inCart)}</p>}
        </div>
      </div>
      <PillBar size="compact" className="mt-3" disabled={!available} onClick={() => !refusedByValidatedGroup() && reorderUsual()}>
        Recommander
      </PillBar>
    </div>
  );
}
