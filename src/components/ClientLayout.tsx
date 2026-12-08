import { Outlet, useLocation } from "react-router-dom";
import { productById } from "@/data/menu";
import { useDemo } from "@/store/demo-store";
import { cn } from "@/lib/utils";
import { PhoneFrame } from "@/components/PhoneFrame";
import { ClientTabBar } from "@/components/ClientTabBar";
import { UnderNav } from "@/components/ClientScreen";
import { ToastHost } from "@/components/ui/ToastHost";

/** Écrans avec la barre de navigation ; ceux du tunnel (produit → paiement) la masquent. */
const WITH_TABS = ["/", "/carte", "/tournee", "/stars", "/compte"];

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
      <main key={pathname} className={cn("min-h-0 flex-1", tabs && "under-nav")}>
        <UnderNav value={tabs}>
          <Outlet />
        </UnderNav>
      </main>
      {tabs && <ClientTabBar />}
      <ToastHost className="absolute inset-x-3 top-12" />
    </PhoneFrame>
  );
}
