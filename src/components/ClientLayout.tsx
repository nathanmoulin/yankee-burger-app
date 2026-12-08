import { Outlet, useLocation } from "react-router-dom";
import { productById } from "@/data/menu";
import { useDemo } from "@/store/demo-store";
import { PhoneFrame } from "@/components/PhoneFrame";
import { ClientTabBar } from "@/components/ClientTabBar";
import { CartBar } from "@/components/CartBar";
import { ToastHost } from "@/components/ui/ToastHost";

/** Écrans avec onglets ; les écrans du tunnel (produit → paiement) les masquent. */
const WITH_TABS = ["/", "/carte", "/tournee", "/stars", "/compte"];
const WITH_CART = ["/", "/carte", "/stars", "/compte"];

export function ClientLayout() {
  const { pathname } = useLocation();
  const [, section, param = ""] = pathname.split("/");
  const tracked = useDemo((s) => (section === "suivi" ? s.orders.find((o) => o.id === param) : undefined));
  // commande prête à retirer : l'écran rouge prend tout le téléphone, sans onglets
  const ready = tracked?.status === "prete" && tracked.fulfillment === "retrait";
  // Accueil, Tournée, compte, fiche produit et suivi s'ouvrent sur un héros navy qui monte jusqu'à la barre d'état
  const navy = pathname === "/" || pathname === "/tournee" || pathname === "/compte" || !!tracked || (section === "produit" && !!productById(param));
  const tabs = !ready && (WITH_TABS.includes(pathname) || section === "suivi");

  return (
    <PhoneFrame statusTone={ready ? "primary" : navy ? "navy" : undefined}>
      <main key={pathname} className="min-h-0 flex-1">
        <Outlet />
      </main>
      {WITH_CART.includes(pathname) && <CartBar />}
      {tabs && <ClientTabBar />}
      <ToastHost className="absolute inset-x-3 top-12" />
    </PhoneFrame>
  );
}
