import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Users } from "lucide-react";
import { starsFor, tierFor } from "@/data/loyalty";
import { productById } from "@/data/menu";
import { cartTotal, selectMe, useDemo } from "@/store/demo-store";
import { itemCount, itemsLabel } from "@/lib/order";
import { fmtEuro } from "@/lib/utils";
import { BurgerStack } from "@/components/BurgerStack";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { CartLineRow } from "./CartLineRow";
import { CartPanel } from "./CartPanel";
import { PillBar } from "./PillBar";
import { RewardList } from "./RewardList";
import { STACK } from "./visuals";

const ON_NAVY = "h-touch border-navy-3 bg-transparent text-cream hover:bg-navy-2";

function EmptyCart() {
  const navigate = useNavigate();
  const hasGroup = useDemo((s) => s.group !== null);
  const usual = useDemo((s) => selectMe(s).usual);
  const reorderUsual = useDemo((s) => s.reorderUsual);
  const frozen = useDemo((s) => s.group?.status === "validee");
  const layers = productById(usual?.productId ?? "yankee")?.layers;

  return (
    <CartPanel panelClassName="flex flex-col px-0 pb-0 pt-5">
      <div className="space-y-4 px-5">
        <h2 className="font-display text-display-sm uppercase">Ton panier est vide</h2>
        <p className="text-sm text-cream-muted">Compose ton burger : il t'attendra à l'heure choisie, sans file.</p>
        <PillBar onClick={() => navigate("/carte")}>Voir la carte</PillBar>
        <div className="flex flex-wrap gap-2">
          {usual && !frozen && <Button variant="ghost" className={ON_NAVY} onClick={reorderUsual}>Reprendre mon habituel</Button>}
          {hasGroup && <Button variant="ghost" className={ON_NAVY} onClick={() => navigate("/tournee")}>Voir la Tournée</Button>}
        </div>
      </div>
      {/* burger éclaté géant, coupé par le bord bas */}
      {layers && (
        <div aria-hidden="true" className="pointer-events-none relative mt-6 min-h-48 flex-1 overflow-hidden">
          <div className="absolute inset-x-0 top-0">
            <BurgerStack layers={layers} width={STACK.cut} spread={14} still />
          </div>
        </div>
      )}
    </CartPanel>
  );
}

/** Tuile à filet : l'action secondaire, à côté de la barre. */
function SideAction({ label, onClick, disabled }: { label: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex h-bar w-20 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-client-md border border-navy-3 px-1 text-center text-xs font-bold leading-tight transition-transform duration-(--duration-press) active:scale-97 disabled:cursor-not-allowed disabled:opacity-45 disabled:active:scale-100"
    >
      <Users className="size-5 text-accent" aria-hidden="true" />
      {label}
    </button>
  );
}

export default function CartScreen() {
  const navigate = useNavigate();
  const cart = useDemo((s) => s.cart);
  const group = useDemo((s) => s.group);
  const me = useDemo(selectMe);
  const settings = useDemo((s) => s.settings);
  const availability = useDemo((s) => s.availability);
  const startGroup = useDemo((s) => s.startGroup);
  const clearCart = useDemo((s) => s.clearCart);
  const [confirmClear, setConfirmClear] = useState(false);

  if (cart.length === 0) return <EmptyCart />;

  const total = cartTotal(cart);
  const count = itemCount(cart);
  const frozen = group?.status === "validee";
  const blocked = cart.some((l) => !availability[l.productId]);
  const earned = starsFor(total, tierFor(me.ordersCount));
  const offered = cart.some((l) => l.rewardId);
  // pendant une Tournée, les lignes sont regroupées par personne
  const owners = group ? [...new Set(cart.map((l) => l.owner ?? group.organizerName))] : [];

  const footer = (
    <div className="space-y-2">
      {blocked && <p role="status" className="text-center text-xs font-bold text-accent">Un article est en rupture : retire-le pour continuer.</p>}
      <section aria-label="Total" className="relative flex items-end justify-between gap-3 rounded-client-md bg-cream px-5 pb-3 pt-4 text-navy">
        <span aria-hidden="true" className="absolute left-1/2 top-0 h-3 w-20 -translate-x-1/2 rounded-b-full bg-navy" />
        <div className="min-w-0 pb-1">
          <p className="text-base font-bold">Total</p>
          <p className="text-xs text-ink-2">+{earned} ★ Yankee Stars au retrait</p>
        </div>
        <p className="shrink-0 whitespace-nowrap font-display text-display-sm tabular-nums">{fmtEuro(total)}</p>
      </section>
      <div className="flex gap-2">
        {!group ? (
          <>
            <SideAction
              label="En faire une Tournée"
              disabled={blocked}
              onClick={() => {
                startGroup();
                navigate("/tournee");
              }}
            />
            <PillBar size="tight" disabled={blocked} onClick={() => navigate("/creneau")}>Commander pour moi</PillBar>
          </>
        ) : frozen ? (
          <>
            <SideAction label="Voir la Tournée" onClick={() => navigate("/tournee")} />
            <PillBar size="tight" disabled={blocked} onClick={() => navigate("/creneau")}>Choisir le créneau</PillBar>
          </>
        ) : (
          <PillBar onClick={() => navigate("/tournee")}>Voir la Tournée</PillBar>
        )}
      </div>
    </div>
  );

  const right = (
    <>
      {!group && <Button variant="ghost" className="h-touch border-0 bg-transparent px-3 text-ink-2" onClick={() => setConfirmClear(true)}>Vider</Button>}
      <p className="grid size-touch shrink-0 place-items-center rounded-full bg-accent text-base font-bold tabular-nums text-navy">
        <span aria-hidden="true">{count}</span>
        <span className="sr-only">{itemsLabel(count)}</span>
      </p>
    </>
  );

  return (
    <CartPanel right={right} footer={footer}>
      {group && (
        <div role="status" className="flex gap-3 border-b border-navy-3 pb-4">
          <Users className="size-6 shrink-0 text-accent" aria-hidden="true" />
          <p className="min-w-0">
            <span className="block text-sm font-bold">Tournée {group.code} · {frozen ? "validée" : "ouverte"}</span>
            <span className="block text-xs text-cream-muted">
              {frozen ? "La commande est figée. Il reste à choisir le créneau." : "Une seule commande, un seul paiement. Chacun garde sa ligne."}
            </span>
          </p>
        </div>
      )}

      {group ? (
        owners.map((owner) => {
          const lines = cart.filter((l) => (l.owner ?? group.organizerName) === owner);
          return (
            <section key={owner} className="border-b border-navy-3 pt-4">
              <div className="flex items-center gap-2">
                <Avatar name={owner} size="sm" className="bg-accent text-navy" />
                <h2 className="min-w-0 flex-1 truncate text-sm font-bold">{owner === me.firstName ? `${owner} (toi)` : owner}</h2>
                <span className="text-sm font-bold tabular-nums text-cream-muted">{fmtEuro(cartTotal(lines))}</span>
              </div>
              <ul className="divide-y divide-navy-3">
                {lines.map((l) => <CartLineRow key={l.id} line={l} frozen={frozen} />)}
              </ul>
            </section>
          );
        })
      ) : (
        <ul className="divide-y divide-navy-3 border-b border-navy-3">
          {cart.map((l) => <CartLineRow key={l.id} line={l} frozen={false} />)}
        </ul>
      )}

      {!frozen && (
        <div className="border-b border-navy-3 py-2">
          <Link to="/carte" className="flex min-h-touch items-center gap-2 text-sm font-bold text-accent transition-transform duration-(--duration-press) active:scale-97">
            <Plus className="size-5" aria-hidden="true" /> Ajouter autre chose
          </Link>
        </div>
      )}

      <RewardList frozen={frozen} />

      <div className="mt-2 space-y-1 border-t border-navy-3 pt-4 text-sm text-cream-muted">
        <p className="flex justify-between gap-3">
          <span>Sous-total</span>
          <span className="tabular-nums">{fmtEuro(total)}</span>
        </p>
        {offered && (
          <p className="flex justify-between gap-3 text-accent">
            <span>Récompense Stars</span>
            <span className="font-bold">Offerte</span>
          </p>
        )}
        <p className="flex justify-between gap-3">
          <span>Retrait au comptoir</span>
          <span>Gratuit</span>
        </p>
        <p className="text-xs">
          {settings.deliveryEnabled ? `Livraison possible à l'étape suivante : +${fmtEuro(settings.deliveryFee)}` : "Livraison indisponible aujourd'hui"}
        </p>
      </div>

      <Modal open={confirmClear} onClose={() => setConfirmClear(false)} title="Vider le panier ?">
        <p className="text-sm text-ink-2">Tous les articles seront retirés.</p>
        <div className="mt-4 flex gap-2">
          <Button variant="ghost" className="flex-1" onClick={() => setConfirmClear(false)}>Garder</Button>
          <Button
            variant="danger"
            className="flex-1"
            onClick={() => {
              setConfirmClear(false);
              clearCart();
              useDemo.getState().pushToast({ tone: "info", title: "Panier vidé" });
            }}
          >
            Vider
          </Button>
        </div>
      </Modal>
    </CartPanel>
  );
}
