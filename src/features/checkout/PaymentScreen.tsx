import { useRef, useState, type KeyboardEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { ChevronDown, CircleCheck, CreditCard, Info, Lock, Smartphone, Store, Ticket, type LucideIcon } from "lucide-react";
import { cartTotal, selectMe, slotState, useDemo } from "@/store/demo-store";
import { slotLabel, type Payment } from "@/data/orders";
import { REWARDS, starsFor, tierFor } from "@/data/loyalty";
import { itemCount, itemsLabel } from "@/lib/order";
import { cn, fmtEuro, fmtTime } from "@/lib/utils";
import { ClientScreen } from "@/components/ClientScreen";
import { PillBar } from "@/features/menu/PillBar";
import { EmptyCheckout } from "./EmptyCheckout";
import { OrderLines } from "./OrderLines";
import { addMinutes, isBookable, PAYMENT_LABELS, SAVED_ADDRESS, SLOT_MINUTES } from "./shared";

const METHODS: { id: Payment; icon: LucideIcon; hint: string }[] = [
  { id: "cb", icon: CreditCard, hint: "Visa •••• 4242 (carte fictive)" },
  { id: "applepay", icon: Smartphone, hint: "Confirmation en un geste" },
  { id: "titre_resto", icon: Ticket, hint: "Carte titres-restaurant" },
  { id: "sur_place", icon: Store, hint: "Au comptoir, au moment du retrait" },
];

/** « Payer sur place » : réservé aux clients ayant honoré au moins 3 retraits. */
const MIN_PICKUPS = 3;

/** Récapitulatif et paiement simulé (F9). */
export default function PaymentScreen() {
  const navigate = useNavigate();
  const cart = useDemo((s) => s.cart);
  const slots = useDemo((s) => s.slots);
  const clock = useDemo((s) => s.clock);
  const settings = useDemo((s) => s.settings);
  const checkout = useDemo((s) => s.checkout);
  const me = useDemo(selectMe);
  const placeOrder = useDemo((s) => s.placeOrder);
  const pushToast = useDemo((s) => s.pushToast);

  const [method, setMethod] = useState<Payment>("cb");
  // placeOrder vide le panier avant que la route change : on fige l'écran pour ne pas déclencher les gardes
  const [paid, setPaid] = useState(false);
  const submitted = useRef(false);
  const radios = useRef<(HTMLButtonElement | null)[]>([]);

  if (paid) {
    return (
      <ClientScreen title="Paiement" bodyClassName="px-5">
        <div role="status" className="pt-6">
          <p className="font-display text-display-sm uppercase text-navy">C'est payé</p>
          <p className="mt-2 text-base text-ink-2">On ouvre le suivi de ta commande.</p>
        </div>
      </ClientScreen>
    );
  }

  if (cart.length === 0) {
    return (
      <ClientScreen title="Paiement" back="/panier">
        <EmptyCheckout />
      </ClientScreen>
    );
  }

  const slot = slots.find((s) => s.id === checkout.slotId);
  if (!slot || !isBookable(slotState(slot, { clock, settings }))) return <Navigate to="/creneau" replace />;

  const delivery = checkout.fulfillment === "livraison";
  const subtotal = cartTotal(cart);
  const fee = delivery ? settings.deliveryFee : 0;
  const total = Math.round((subtotal + fee) * 100) / 100;
  const gain = starsFor(total, tierFor(me.ordersCount));
  const rewardCost = REWARDS.find((r) => r.id === cart.find((l) => l.rewardId)?.rewardId)?.cost ?? 0;
  const balanceAfter = me.stars - rewardCost + gain;

  const lockReason = (id: Payment) => {
    if (id !== "sur_place") return null;
    if (delivery) return "Réservé au retrait au comptoir";
    if (me.pickupsHonored < MIN_PICKUPS) return `Dès ${MIN_PICKUPS} retraits honorés (tu en as ${me.pickupsHonored})`;
    return null;
  };
  const selected: Payment = lockReason(method) ? "cb" : method;

  // groupe radio : les flèches déplacent le focus et la sélection ; un moyen verrouillé se parcourt sans se cocher
  const onRadioKey = (e: KeyboardEvent, from: number) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const last = METHODS.length - 1;
    const down = e.key === "ArrowDown" || e.key === "ArrowRight";
    const up = e.key === "ArrowUp" || e.key === "ArrowLeft";
    const to = down ? (from === last ? 0 : from + 1) : up ? (from === 0 ? last : from - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (to === null) return;
    e.preventDefault();
    e.stopPropagation(); // sinon ← et → changent aussi d'étape de démo
    radios.current[to]?.focus();
    const { id } = METHODS[to]!;
    if (!lockReason(id)) setMethod(id);
  };

  const pay = () => {
    if (submitted.current) return;
    submitted.current = true;
    setPaid(true);
    const id = placeOrder(selected);
    if (!id) {
      submitted.current = false;
      setPaid(false);
      pushToast({ tone: "warning", title: "Commande non validée", body: "Vérifie ton créneau puis réessaie." });
      navigate("/creneau");
      return;
    }
    navigate(`/suivi/${id}`, { replace: true });
  };

  return (
    <ClientScreen
      title="Paiement"
      back="/creneau"
      // « au comptoir » allonge le libellé : barre resserrée pour qu'il ne soit pas tronqué
      footer={
        <PillBar size={selected === "sur_place" ? "tight" : "bar"} onClick={pay}>
          {selected === "sur_place" ? `Commander · ${fmtEuro(total)} au comptoir` : `Payer ${fmtEuro(total)}`}
        </PillBar>
      }
      footerClassName="border-0 bg-bg px-5 pt-2"
      bodyClassName="px-5"
    >
      {/* le montant d'abord, sur son bloc encoché (G9) */}
      <div className="relative rounded-client-lg bg-navy px-5 pb-6 pt-4 text-cream">
        <span aria-hidden="true" className="absolute left-1/2 top-0 h-3 w-24 -translate-x-1/2 rounded-b-full bg-bg" />
        <p className="text-sm font-bold">Total</p>
        <p className={cn("whitespace-nowrap font-display tabular-nums text-accent", total < 100 ? "text-display-md" : "text-display-sm")}>{fmtEuro(total)}</p>
        {/* mt-2 : la virgule d'Anton descend sous le montant et mordrait cette ligne */}
        <p className="mt-2 text-xs text-cream-muted">
          Sous-total {fmtEuro(subtotal)} · {delivery ? `livraison ${fmtEuro(fee)}` : "retrait au comptoir gratuit"}
        </p>
        <div className="mt-2 flex items-center gap-3 border-t border-navy-3 pt-2">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold tabular-nums">
              {delivery ? `Livraison entre ${slotLabel(slot)} et ${fmtTime(addMinutes(slot.start, SLOT_MINUTES))}` : `Retrait à ${slotLabel(slot)}, sans file`}
            </p>
            {delivery && <p className="text-xs text-cream-muted">{checkout.deliveryAddress || SAVED_ADDRESS}</p>}
          </div>
          <button
            type="button"
            onClick={() => navigate("/creneau")}
            className="h-touch shrink-0 cursor-pointer rounded-full border border-navy-3 px-4 text-sm font-bold transition-transform duration-(--duration-press) hover:bg-navy-2 active:scale-97"
          >
            Modifier
          </button>
        </div>
      </div>
      <p className="relative -mt-4 mr-3 ml-auto w-fit rotate-3 rounded-full bg-accent px-4 py-1.5 font-display text-xl uppercase text-navy shadow-client-sticker">
        +{gain} ★ {delivery ? "à la livraison" : "au retrait"}
      </p>
      <p className="mt-1 text-xs text-ink-2">
        Yankee Stars : {me.stars - rewardCost} ★ aujourd'hui, {balanceAfter} ★ {delivery ? "après la livraison" : "après le retrait"}.
      </p>

      <section aria-labelledby="pay-title" className="mt-2">
        <h2 id="pay-title" className="mb-1 text-base font-bold">Moyen de paiement</h2>
        <div role="radiogroup" aria-labelledby="pay-title">
          {METHODS.map(({ id, icon: Icon, hint }, i) => {
            const locked = lockReason(id);
            const active = selected === id;
            return (
              <button
                key={id}
                ref={(el) => {
                  radios.current[i] = el;
                }}
                type="button"
                role="radio"
                tabIndex={active ? 0 : -1}
                onKeyDown={(e) => onRadioKey(e, i)}
                aria-checked={active}
                aria-disabled={!!locked}
                onClick={() => (locked ? pushToast({ tone: "warning", title: `${PAYMENT_LABELS[id]} indisponible`, body: `${locked}.` }) : setMethod(id))}
                className={cn(
                  "-mx-2 flex min-h-14 w-full cursor-pointer items-center gap-3 border-b border-line px-2 py-2 text-left",
                  active && "rounded-client-sm border-transparent bg-surface shadow-client-sticker",
                  locked && "cursor-not-allowed text-ink-2",
                )}
              >
                <span className={cn("grid size-touch shrink-0 place-items-center rounded-full", active ? "bg-navy text-cream" : "bg-cream-2 text-navy")}>
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold">{PAYMENT_LABELS[id]}</span>
                  <span className="block text-xs text-ink-2">{locked ?? hint}</span>
                  {id === "sur_place" && !locked && <span className="block text-xs font-bold text-success-ink">Autorisé : {me.pickupsHonored} retraits honorés</span>}
                </span>
                {locked ? (
                  <Lock className="size-5 shrink-0" aria-hidden="true" />
                ) : active ? (
                  <CircleCheck className="size-6 shrink-0 text-primary" aria-hidden="true" />
                ) : (
                  <span aria-hidden="true" className="size-5 shrink-0 rounded-full border-2 border-line" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      <p className="mt-2 flex items-center gap-2 text-xs font-bold text-info-ink">
        <Info className="size-4 shrink-0" aria-hidden="true" />
        Paiement simulé : aucun argent n'est débité.
      </p>

      <details className="group mt-2 border-t border-line">
        <summary className="flex min-h-touch cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold [&::-webkit-details-marker]:hidden">
          Récapitulatif · {itemsLabel(itemCount(cart))}
          <ChevronDown className="size-5 shrink-0 transition-transform duration-(--duration-ui) group-open:rotate-180" aria-hidden="true" />
        </summary>
        <OrderLines lines={cart} />
      </details>
    </ClientScreen>
  );
}
