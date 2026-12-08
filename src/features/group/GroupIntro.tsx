import { useNavigate } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { ChevronRight } from "lucide-react";
import { cartTotal, useDemo } from "@/store/demo-store";
import { ME_ID } from "@/data/customers";
import { productById } from "@/data/menu";
import { cn, fmtEuro } from "@/lib/utils";
import { itemCount, itemsLabel } from "@/lib/order";
import { BurgerStack } from "@/components/BurgerStack";
import { ClientScreen } from "@/components/ClientScreen";
import { PillBar } from "@/features/menu/PillBar";
import { STACK } from "@/features/menu/visuals";
import { Poster } from "./Poster";

/** Les burgers de la bande, de gauche à droite (largeurs de dessin de `BurgerStack`, en unités SVG). */
const CREW = [
  { id: "yankee", width: STACK.featured, className: "-mr-5 translate-y-3 -rotate-12" },
  { id: "spicy-cancun", width: 168, className: "z-10" },
  { id: "chicken-country", width: STACK.featured, className: "-ml-5 translate-y-3 rotate-12" },
];

const STEPS = [
  { title: "Tu lances", text: "Un QR code et un lien à envoyer à la bande." },
  { title: "Chacun compose", text: "Depuis son téléphone, son burger arrive dans le panier commun." },
  { title: "Une commande, un créneau", text: "Tu valides, tu paies une fois, vous passez sans faire la queue." },
];

/** Aucun groupe : l'affiche de la Tournée, son trajet en trois étapes, et le bouton pour la lancer. */
export function GroupIntro() {
  const navigate = useNavigate();
  const startGroup = useDemo((s) => s.startGroup);
  const cart = useDemo((s) => s.cart);
  // une Tournée déjà payée et pas encore retirée
  const sentOrders = useDemo(
    useShallow((s) => s.orders.filter((o) => o.customerId === ME_ID && o.groupId && o.status !== "retiree" && o.status !== "livree")),
  );

  return (
    <ClientScreen footer={<PillBar onClick={startGroup}>Lancer une Tournée</PillBar>} footerClassName="border-0 bg-bg px-5 pt-2" bodyClassName="p-0">
      <Poster word="Potes" className="pt-3">
        <p className="-rotate-3 font-script text-3xl text-accent">Un max de potes</p>
        <h1 className="font-display text-display-md uppercase">
          <span className="block">La</span>
          <span className="block">Tournée</span>
        </h1>
        {/* les burgers mordent la dernière ligne du titre et sortent par le bas (G2) */}
        <div aria-hidden="true" className="relative -mb-2 -mt-7 flex items-end justify-center">
          {CREW.map(({ id, width, className }) => (
            <div key={id} className={cn("relative shrink-0", className)}>
              <BurgerStack layers={productById(id)!.layers!} width={width} spread={0} still />
            </div>
          ))}
        </div>
      </Poster>

      <div className="relative z-20 -mt-6 space-y-5 rounded-t-client-lg bg-bg px-5 pb-5 pt-6">
        {sentOrders.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => navigate(`/suivi/${o.id}`)}
            className="flex min-h-touch w-full -rotate-1 cursor-pointer items-center gap-3 rounded-client-md bg-accent p-4 text-left text-sm text-navy shadow-client-sticker transition-transform duration-(--duration-press) active:scale-97"
          >
            <span className="min-w-0 flex-1">
              <span className="block font-bold">Ta Tournée {o.code} est partie en cuisine</span>
              <span className="block">{itemsLabel(itemCount(o.lines))} · suivre la commande</span>
            </span>
            <ChevronRight aria-hidden="true" className="size-5 shrink-0" />
          </button>
        ))}

        <p className="text-base">Plus de « tu me prends un truc ? » : chacun choisit, toi tu passes une seule commande.</p>

        {/* un seul trajet en pointillés plutôt que trois cartes (G11) */}
        <ol className="relative space-y-5">
          <span aria-hidden="true" className="absolute bottom-6 left-5.5 top-6 border-l-2 border-dashed border-primary" />
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative flex items-start gap-4">
              <span className={cn("grid size-touch shrink-0 place-items-center rounded-full border-4 border-surface bg-navy font-display text-xl text-cream shadow-client-sticker", i % 2 ? "rotate-6" : "-rotate-6")}>
                {i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-base font-bold">{step.title}</span>
                <span className="block text-sm text-ink-2">{step.text}</span>
              </span>
            </li>
          ))}
        </ol>

        <p className="border-t border-line pt-4 text-sm text-ink-2">
          {cart.length > 0
            ? `Ton panier (${itemsLabel(itemCount(cart))}, ${fmtEuro(cartTotal(cart))}) sera ta part de la Tournée.`
            : "Ton panier est vide : tu pourras ajouter ton burger juste après avoir lancé la Tournée."}
        </p>
      </div>
    </ClientScreen>
  );
}
