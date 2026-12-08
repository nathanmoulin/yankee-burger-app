import { useNavigate } from "react-router-dom";
import { useDemo } from "@/store/demo-store";
import { ROLE_HOME } from "@/lib/routes";
import { productById } from "@/data/menu";
import { BurgerStack } from "@/components/BurgerStack";
import { Button } from "@/components/ui/Button";

export function NotFound() {
  const role = useDemo((s) => s.role);
  const navigate = useNavigate();

  return (
    <main className="page-halo grid min-h-dvh place-items-center p-6">
      <div className="flex flex-col items-center gap-3 px-6 py-10 text-center">
        {/* le burger dessiné du socle remplace l'emoji : même vocabulaire que la carte */}
        <span aria-hidden="true" className="grid size-24 place-items-center rounded-full bg-navy">
          <BurgerStack layers={productById("giant")!.layers!} width={64} spread={0} still />
        </span>
        <h1 className="font-display text-xl uppercase">Page introuvable</h1>
        <p className="max-w-xs text-sm opacity-70">Ce burger-là n'est pas à la carte.</p>
        <Button onClick={() => navigate(ROLE_HOME[role])}>Retour à l'accueil</Button>
      </div>
    </main>
  );
}
