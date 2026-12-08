import { useState, type FormEvent } from "react";
import { MapPin } from "lucide-react";
import { useDemo } from "@/store/demo-store";
import { fmtEuro } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Sheet } from "@/components/ui/Modal";
import { PillBar } from "@/features/menu/PillBar";
import { RouteStop } from "./Route";
import { SAVED_ADDRESS } from "./shared";

/** Dernière étape du trajet en livraison : l'adresse enregistrée, la zone, les frais. */
export function DeliveryAddressStop() {
  const stored = useDemo((s) => s.checkout.deliveryAddress);
  const zone = useDemo((s) => s.settings.deliveryZoneKm);
  const fee = useDemo((s) => s.settings.deliveryFee);
  const setDeliveryAddress = useDemo((s) => s.setDeliveryAddress);
  const pushToast = useDemo((s) => s.pushToast);

  const address = stored || SAVED_ADDRESS;
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(address);
  const [error, setError] = useState(false);

  const edit = () => {
    setDraft(address);
    setError(false);
    setOpen(true);
  };

  const save = (e: FormEvent) => {
    e.preventDefault();
    const next = draft.trim();
    if (!next) {
      setError(true);
      return;
    }
    setDeliveryAddress(next);
    setOpen(false);
    pushToast({ tone: "success", title: "Adresse enregistrée", body: "Zone de livraison vérifiée (simulé)." });
  };

  return (
    <>
      <RouteStop icon={MapPin} last action={<Button variant="ghost" onClick={edit}>Modifier</Button>}>
        <p className="text-sm font-bold leading-snug">{address}</p>
        <p className="text-xs text-ink-2">Zone de livraison {zone} km · frais {fmtEuro(fee)}</p>
      </RouteStop>

      <Sheet open={open} onClose={() => setOpen(false)} title="Mon adresse">
        <form onSubmit={save} className="space-y-3">
          <label className="block">
            <span className="text-sm font-bold">Adresse de livraison</span>
            <input
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                setError(false);
              }}
              aria-invalid={error}
              className="mt-1 h-bar w-full rounded-client-sm border-2 border-line bg-surface px-4 text-base aria-[invalid=true]:border-danger"
            />
          </label>
          {error && <p role="alert" className="text-sm font-bold text-danger-ink">Indique une adresse pour être livrée.</p>}
          <p className="text-xs text-ink-2">Livraison dans un rayon de {zone} km autour du restaurant.</p>
          {draft !== SAVED_ADDRESS && (
            <Button variant="ghost" onClick={() => { setDraft(SAVED_ADDRESS); setError(false); }}>
              Reprendre mon adresse enregistrée
            </Button>
          )}
          <PillBar type="submit">Enregistrer</PillBar>
        </form>
      </Sheet>
    </>
  );
}
