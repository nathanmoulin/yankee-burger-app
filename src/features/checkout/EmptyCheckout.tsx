import { useNavigate } from "react-router-dom";
import { productById } from "@/data/menu";
import { useDemo } from "@/store/demo-store";
import { BurgerStack } from "@/components/BurgerStack";
import { Button } from "@/components/ui/Button";
import { PillBar } from "@/features/menu/PillBar";
import { STACK } from "@/features/menu/visuals";

/** Tunnel ouvert avec un panier vide (accès direct, retour arrière après paiement). */
export function EmptyCheckout() {
  const navigate = useNavigate();
  const lastOrder = useDemo((s) => s.orders.find((o) => o.id === s.lastOrderId));

  return (
    <div className="flex min-h-full flex-col pt-4">
      <h2 className="font-display text-display-sm uppercase text-navy">Panier vide</h2>
      <p className="mt-2 text-base text-ink-2">
        {lastOrder ? `Ta commande ${lastOrder.code} est déjà passée. Pour une autre envie, repasse par la carte.` : "Ajoute un burger avant de choisir ton créneau."}
      </p>
      <div className="mt-5 space-y-2">
        {lastOrder && <PillBar onClick={() => navigate(`/suivi/${lastOrder.id}`)}>Suivre {lastOrder.code}</PillBar>}
        {lastOrder ? (
          <Button variant="ghost" onClick={() => navigate("/carte")}>Voir la carte</Button>
        ) : (
          <PillBar onClick={() => navigate("/carte")}>Voir la carte</PillBar>
        )}
      </div>
      {/* burger ouvert, coupé par le bord bas */}
      <div aria-hidden="true" className="relative mt-auto h-56 overflow-hidden">
        <div className="absolute inset-x-0 top-4">
          <BurgerStack layers={productById("yankee")!.layers!} width={STACK.cut} spread={12} still />
        </div>
      </div>
    </div>
  );
}
