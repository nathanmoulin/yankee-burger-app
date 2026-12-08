import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { Clock, Store, Users } from "lucide-react";
import { cartTotal, isPaused, selectMe, slotState, useDemo, type SlotState } from "@/store/demo-store";
import { RESTAURANT, slotLabel, type Fulfillment, type Slot } from "@/data/orders";
import { itemCount, itemsLabel } from "@/lib/order";
import { cn, fmtEuro, fmtTime } from "@/lib/utils";
import { ClientScreen } from "@/components/ClientScreen";
import { SlotPill } from "@/components/SlotPill";
import { Button } from "@/components/ui/Button";
import { Segmented } from "@/components/ui/Segmented";
import { PillBar } from "@/features/menu/PillBar";
import { DeliveryAddressStop } from "./DeliveryAddressStop";
import { EmptyCheckout } from "./EmptyCheckout";
import { Route, RouteStop } from "./Route";
import { addMinutes, isBookable, SAVED_ADDRESS, SLOT_MINUTES } from "./shared";

/** Retrait ou livraison + créneau de 15 min (F2, F8). */
export default function SlotScreen() {
  const navigate = useNavigate();
  const reduced = useReducedMotion();
  const cart = useDemo((s) => s.cart);
  const slots = useDemo((s) => s.slots);
  const clock = useDemo((s) => s.clock);
  const settings = useDemo((s) => s.settings);
  const checkout = useDemo((s) => s.checkout);
  const group = useDemo((s) => s.group);
  const me = useDemo(selectMe);
  const setFulfillment = useDemo((s) => s.setFulfillment);
  const setDeliveryAddress = useDemo((s) => s.setDeliveryAddress);
  const chooseSlot = useDemo((s) => s.chooseSlot);
  const pushToast = useDemo((s) => s.pushToast);

  if (cart.length === 0) {
    return (
      <ClientScreen title="Ton créneau" back="/panier">
        <EmptyCheckout />
      </ClientScreen>
    );
  }

  const now = { clock, settings };
  const mode: Fulfillment = settings.deliveryEnabled ? checkout.fulfillment : "retrait";
  const delivery = mode === "livraison";
  const rows = slots.map((slot) => ({ slot, state: slotState(slot, now) }));
  const started = (slot: Slot) => new Date(slot.start) <= new Date(clock);
  // les créneaux déjà commencés tiennent sur une ligne ; ceux d'une pause disparaissent de la grille
  const past = rows.filter((r) => r.state === "passe" && started(r.slot));
  const hidden = rows.filter((r) => r.state === "pause").length;
  const visible = rows.filter((r) => r.state !== "pause" && !past.includes(r));
  const paused = isPaused(now);
  const firstFree = rows.find((r) => isBookable(r.state))?.slot;
  const selected = rows.find((r) => r.slot.id === checkout.slotId);
  const chosen = selected && isBookable(selected.state) ? selected.slot : undefined;
  const lost = selected && !chosen ? selected.slot : undefined;
  const total = cartTotal(cart) + (delivery ? settings.deliveryFee : 0);

  const changeMode = (next: Fulfillment) => {
    setFulfillment(next);
    if (next === "livraison" && !checkout.deliveryAddress) setDeliveryAddress(SAVED_ADDRESS);
  };

  const pick = (slot: Slot, state: SlotState) => {
    if (isBookable(state)) {
      chooseSlot(slot.id);
      return;
    }
    const next = firstFree ? `Premier créneau disponible : ${slotLabel(firstFree)}.` : "Plus de place ce midi.";
    if (state === "complet") pushToast({ tone: "warning", title: `${slotLabel(slot)} · Complet`, body: next });
    else if (new Date(slot.start) > new Date(clock)) pushToast({ tone: "warning", title: `${slotLabel(slot)} · Trop juste`, body: `La cuisine a besoin de 10 min. ${next}` });
    else pushToast({ tone: "info", title: `${slotLabel(slot)} · Créneau passé`, body: next });
  };

  return (
    <ClientScreen
      title="Ton créneau"
      back
      footer={
        <PillBar disabled={!chosen} onClick={() => navigate("/paiement")}>
          {chosen ? `Continuer · ${fmtEuro(total)}` : "Choisis un créneau"}
        </PillBar>
      }
      footerClassName="border-0 bg-bg px-5 pt-2"
      bodyClassName="px-5"
    >
      <div className="space-y-5">
        <Segmented<Fulfillment>
          value={mode}
          onChange={changeMode}
          // assez de place pour « indisponible aujourd'hui » à 375 px
          className="[&>button]:px-1"
          options={[
            { value: "retrait", label: "Retrait", hint: "Au comptoir · gratuit" },
            {
              value: "livraison",
              label: "Livraison",
              hint: settings.deliveryEnabled ? `${settings.deliveryZoneKm} km · ${fmtEuro(settings.deliveryFee)}` : "indisponible aujourd'hui",
              disabled: !settings.deliveryEnabled,
            },
          ]}
        />

        {!settings.deliveryEnabled && (
          <p className="text-xs text-ink-2">Le restaurant a coupé la livraison pour aujourd'hui. Le retrait reste ouvert, sans file.</p>
        )}

        <Route>
          <RouteStop icon={Clock}>
            <div aria-live="polite">
              <p className="text-sm font-bold">{delivery ? "Livrée chez toi à partir de" : "Prête à retirer à"}</p>
              <motion.p
                key={`${chosen?.id}-${mode}`}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                // même hauteur avec ou sans heure : la grille ne saute pas au premier choix
                className={cn("flex h-22 items-center font-display uppercase tabular-nums", chosen ? "text-display-md text-primary" : "text-display-sm text-ink-3")}
              >
                {chosen ? slotLabel(chosen) : "Quand ?"}
              </motion.p>
              <p className="text-xs text-ink-2">
                {!chosen
                  ? "Touche un créneau pour voir ton heure promise."
                  : delivery
                    ? `Au plus tard ${fmtTime(addMinutes(chosen.start, SLOT_MINUTES))}`
                    : slotLabel(chosen) === me.favoriteSlot
                      ? "Heure promise · ton créneau habituel"
                      : "Heure promise, sans file"}
              </p>
            </div>
          </RouteStop>
          {delivery ? (
            <DeliveryAddressStop />
          ) : (
            <RouteStop icon={Store} last>
              <p className="text-sm font-bold">{RESTAURANT.name}, Nanterre Préfecture</p>
              <p className="text-xs text-ink-2">{RESTAURANT.address}</p>
            </RouteStop>
          )}
        </Route>

        {group && (
          <p className="flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-bold text-navy">
            <Users className="size-4 shrink-0" aria-hidden="true" />
            Tournée : un seul créneau pour {itemsLabel(itemCount(cart))}.
          </p>
        )}

        {paused && settings.pausedUntil && (
          <div role="status" className="-mx-6 -rotate-2 bg-primary-600 px-8 py-3 text-surface">
            <p className="font-display text-xl uppercase">Pause en cuisine · reprise à {fmtTime(settings.pausedUntil)}</p>
            <p className="text-xs font-bold">
              {hidden > 0 ? `${hidden} créneau${hidden > 1 ? "x masqués" : " masqué"} le temps d'absorber le rush.` : "Les nouveaux retraits repartent à cette heure-là."}
            </p>
          </div>
        )}

        {lost && (
          <p role="alert" className="rounded-client-sm bg-danger-50 px-4 py-3 text-sm font-bold text-danger-ink">
            Le créneau de {slotLabel(lost)} n'est plus disponible. Choisis-en un autre.
          </p>
        )}

        {!firstFree && (
          <div className="space-y-2 border-t border-line pt-4">
            <p className="font-display text-title uppercase text-navy">Plus aucun créneau ce midi</p>
            <p className="text-sm text-ink-2">Le service reprend ce soir à 18:30. Ton panier reste là.</p>
            <Button variant="ghost" onClick={() => pushToast({ tone: "info", title: "Simulé dans la démo", body: `Appel du restaurant : ${RESTAURANT.phone}` })}>
              Appeler le restaurant
            </Button>
          </div>
        )}

        <section aria-labelledby="slots-title" className="border-t border-line pt-4">
          <div className="mb-3 flex items-baseline justify-between gap-2">
            <h2 id="slots-title" className="text-base font-bold">{delivery ? "Départ de la cuisine" : "Heure de retrait"}</h2>
            <span className="text-xs text-ink-2">Aujourd'hui · par 15 min</span>
          </div>
          {past.length > 0 && (
            <p className="mb-3 text-xs text-ink-2">
              Passés : <span className="tabular-nums line-through">{past.map((r) => slotLabel(r.slot)).join(" · ")}</span>
            </p>
          )}
          <div className="grid grid-cols-4 gap-2">
            {visible.map(({ slot, state }) => (
              <SlotPill key={slot.id} slot={slot} state={state} note={state === "passe" ? "Trop juste" : undefined} selected={chosen?.id === slot.id} onClick={() => pick(slot, state)} />
            ))}
          </div>
        </section>
      </div>
    </ClientScreen>
  );
}
