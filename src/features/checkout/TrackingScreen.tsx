import type { ReactNode } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { BellRing, ChefHat, ChevronLeft, ChevronRight, Clock, MapPin, Phone } from "lucide-react";
import { isPaused, useDemo } from "@/store/demo-store";
import { slotLabel, STATUS_LABELS, type Order, type Slot } from "@/data/orders";
import { lateMinutes } from "@/lib/order";
import { cn, fmtTime } from "@/lib/utils";
import { ClientScreen } from "@/components/ClientScreen";
import { NotFound } from "@/components/NotFound";
import { OrderTimeline } from "@/components/OrderTimeline";
import { Countdown } from "@/components/ui/Countdown";
import { PillBar } from "@/features/menu/PillBar";
import { DeliveryMap } from "./DeliveryMap";
import { HotAndReady } from "./HotAndReady";
import { OrderSummary } from "./OrderSummary";
import { Route, RouteStop } from "./Route";
import { addMinutes, ARRIVAL_MINUTES, SAVED_ADDRESS, SLOT_MINUTES } from "./shared";

/** Suivi d'une commande (F3, F4). */
export default function TrackingScreen() {
  const { id } = useParams();
  const order = useDemo((s) => s.orders.find((o) => o.id === id));
  const slot = useDemo((s) => s.slots.find((x) => x.id === order?.slotId));

  if (!order) {
    // NotFound occupe la hauteur de la fenêtre : on le ramène à celle du téléphone
    return (
      <div className="h-full overflow-y-auto pb-(--nav-space) [&>main]:min-h-full">
        <NotFound />
      </div>
    );
  }
  if (order.status === "prete" && order.fulfillment === "retrait") return <HotAndReady order={order} />;
  return <Progress order={order} slot={slot} />;
}

function headline(order: Order, slot: Slot | undefined) {
  const time = slot ? slotLabel(slot) : "";
  const handed = order.handedAt ? ` à ${fmtTime(order.handedAt)}` : "";
  switch (order.status) {
    case "programmee":
      return `Programmée pour ${time}`;
    case "a_lancer":
      return "En cuisine : on la lance";
    case "en_preparation":
      return "En cuisine : en préparation";
    case "prete":
      return "Prête, le livreur part";
    case "en_livraison":
      return "En route vers toi";
    case "retiree":
      return `Retirée${handed}`;
    case "livree":
      return `Livrée${handed}`;
  }
}

const deliveryWindow = (slot: Slot) => `${slotLabel(slot)} et ${fmtTime(addMinutes(slot.start, SLOT_MINUTES))}`;

function Progress({ order, slot }: { order: Order; slot: Slot | undefined }) {
  const navigate = useNavigate();
  const clock = useDemo((s) => s.clock);
  const settings = useDemo((s) => s.settings);
  const arriveSoon = useDemo((s) => s.arriveSoon);

  const delivery = order.fulfillment === "livraison";
  const scheduled = order.status === "programmee";
  const cooking = order.status === "a_lancer" || order.status === "en_preparation";
  const done = order.status === "retiree" || order.status === "livree";
  const late = lateMinutes(order, slot, clock);
  const autoLaunch = slot ? fmtTime(addMinutes(slot.start, -settings.autoLaunchMinutes)) : "";
  const detail = !slot || done ? null : scheduled
    ? delivery ? "Départ du livreur sur ce créneau." : "Ta place est gardée, sans file."
    : delivery ? `Livraison prévue entre ${deliveryWindow(slot)}` : `Créneau de retrait : ${slotLabel(slot)}`;

  const footer = done ? (
    <PillBar onClick={() => navigate("/stars")}>Voir mes Yankee Stars</PillBar>
  ) : scheduled && !delivery ? (
    <div className="space-y-2">
      <PillBar onClick={() => arriveSoon(order.id)}>J'arrive dans ~{ARRIVAL_MINUTES} min</PillBar>
      <p className="text-center text-xs text-ink-2">Appuie en partant : tes frites sortent quand tu passes la porte.</p>
    </div>
  ) : undefined;

  const header = (
    <header className="flex items-center gap-3 bg-navy px-4 pb-3 pt-1 text-cream">
      <button type="button" onClick={() => navigate("/")} aria-label="Retour" className="grid size-touch shrink-0 cursor-pointer place-items-center rounded-client-sm border border-navy-3 transition-transform duration-(--duration-press) active:scale-97">
        <ChevronLeft className="size-5" aria-hidden="true" />
      </button>
      <h1 className="min-w-0 flex-1 truncate font-display text-title uppercase">Suivi</h1>
      <span className={cn("shrink-0 rotate-3 rounded-full px-3 py-1 text-sm font-bold shadow-client-sticker", late > 0 ? "bg-primary-600 text-surface" : "bg-accent text-navy")}>
        {late > 0 ? "Retard" : STATUS_LABELS[order.status]}
      </span>
    </header>
  );

  return (
    <ClientScreen footer={footer} footerClassName="border-0 bg-bg px-5 pt-2" bodyClassName="p-0">
      {header}

      {delivery ? (
        // en livraison, le trajet d'abord
        <DeliveryMap status={order.status} />
      ) : (
        <div className="@container bg-navy px-5 pb-10 text-center text-cream">
          <p className="text-sm font-bold text-cream-muted">Ton n° d'appel</p>
          <p className="whitespace-nowrap font-display text-call tabular-nums text-accent">{order.code}</p>
          <Headline order={order} slot={slot} detail={detail} />
        </div>
      )}

      {/* feuille à grand rayon qui monte sur le héros (G5) */}
      <div className="relative z-10 -mt-6 space-y-5 rounded-t-client-lg bg-bg px-5 pb-5 pt-6">
        {delivery && (
          <div className="flex items-center gap-4 rounded-client-md bg-navy p-4 text-cream">
            <div className="shrink-0">
              <p className="mb-2 text-xs font-bold text-cream-muted">N° d'appel</p>
              <p className="whitespace-nowrap font-display text-display-sm tabular-nums text-accent">{order.code}</p>
            </div>
            <div className="min-w-0 flex-1">
              <Headline order={order} slot={slot} detail={null} />
            </div>
          </div>
        )}

        {late > 0 && (
          <p role="status" className="-mx-6 -rotate-2 bg-primary-600 px-8 py-3 text-sm font-bold text-surface">
            Coup de feu en cuisine : environ {late} min de retard. On s'active.
          </p>
        )}

        {delivery && <DeliveryDetails order={order} slot={slot} done={done} />}

        <OrderTimeline status={order.status} fulfillment={order.fulfillment} />

        {scheduled && (
          <Note icon={Clock} title={delivery ? `La cuisine lance ta commande à ${autoLaunch}` : "Rien ne cuit trop tôt"}>
            <p className="text-sm text-ink-2">
              {delivery ? "Tu n'as rien à faire, tu suivras le livreur ici." : `Sans signe de ta part, la cuisine la lance à ${autoLaunch}.`}
            </p>
            {isPaused({ clock, settings }) && <p className="mt-1 text-sm font-bold text-warning-ink">La pause en cuisine ne touche pas ta commande.</p>}
          </Note>
        )}

        {cooking && <Kitchen order={order} slot={slot} />}

        {done && (
          <button
            type="button"
            onClick={() => navigate("/stars")}
            className="flex min-h-touch w-full -rotate-1 cursor-pointer items-center gap-3 rounded-client-md bg-accent p-4 text-left text-navy shadow-client-sticker transition-transform duration-(--duration-press) active:scale-97"
          >
            <span className="min-w-0 flex-1">
              <span className="block font-display text-title uppercase">{order.starsEarned != null ? `+${order.starsEarned} ★ ajoutées à ta carte` : "Bon appétit !"}</span>
              <span className="block text-sm">Ouvre ta carte Yankee Stars pour voir où tu en es.</span>
            </span>
            <ChevronRight className="size-5 shrink-0" aria-hidden="true" />
          </button>
        )}

        <section aria-label="Ta commande" className="border-t border-line pt-4">
          <OrderSummary order={order} />
        </section>
      </div>
    </ClientScreen>
  );
}

/** Où en est la commande, annoncé à chaque changement. */
function Headline({ order, slot, detail }: { order: Order; slot: Slot | undefined; detail: string | null }) {
  const reduced = useReducedMotion();
  return (
    <>
      <motion.p
        key={order.status}
        aria-live="polite"
        initial={reduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
        className="text-xl font-bold leading-snug"
      >
        {headline(order, slot)}
      </motion.p>
      {detail && <p className="text-sm text-cream-muted">{detail}</p>}
    </>
  );
}

function Note({ icon: Icon, title, children }: { icon: typeof Clock; title: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 border-t border-line pt-4">
      <span aria-hidden="true" className="grid size-touch shrink-0 place-items-center rounded-full bg-navy text-cream">
        <Icon className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-base font-bold">{title}</p>
        {children}
      </div>
    </div>
  );
}

/** « À lancer » et « En préparation » : minuteur calé sur l'horloge de démo. */
function Kitchen({ order, slot }: { order: Order; slot: Slot | undefined }) {
  const preparing = order.status === "en_preparation";

  const timer = preparing && order.startedAt
    ? { label: "En préparation depuis", node: <Countdown since={order.startedAt} /> }
    : order.arrivingAt
      ? { label: "Ton arrivée estimée dans", node: <Countdown until={addMinutes(order.arrivingAt, ARRIVAL_MINUTES)} /> }
      : slot
        ? { label: "Ton créneau commence dans", node: <Countdown until={slot.start} /> }
        : null;

  return (
    <Note
      icon={preparing ? ChefHat : BellRing}
      title={preparing ? "Ça grille en cuisine." : order.arrivingAt ? "La cuisine est prévenue." : "Lancement automatique avant ton créneau."}
    >
      {timer && (
        <p className="text-sm text-ink-2">
          {timer.label} <strong className="block font-display text-display-xs uppercase text-navy">{timer.node}</strong>
        </p>
      )}
      <p className="text-sm text-ink-2">{order.fulfillment === "livraison" ? "Le livreur part dès que c'est prêt." : "Tes frites sortent quand tu passes la porte."}</p>
    </Note>
  );
}

/** Heure et adresse reliées en pointillés, puis le livreur (fictif). */
function DeliveryDetails({ order, slot, done }: { order: Order; slot: Slot | undefined; done: boolean }) {
  const pushToast = useDemo((s) => s.pushToast);
  const riding = order.status === "en_livraison";

  return (
    <div className="space-y-4">
      <Route>
        {slot && (
          <RouteStop icon={Clock}>
            <p className="text-xs text-ink-2">{done ? "Créneau de livraison" : "Livraison prévue"}</p>
            <p className="text-base font-bold tabular-nums">Entre {deliveryWindow(slot)}</p>
          </RouteStop>
        )}
        <RouteStop icon={MapPin} last>
          <p className="text-xs text-ink-2">Adresse de livraison</p>
          <p className="text-base font-bold leading-snug">{order.deliveryAddress ?? SAVED_ADDRESS}</p>
        </RouteStop>
      </Route>

      {(riding || order.status === "prete") && (
        <div className="flex items-center gap-3 rounded-full bg-cream-2 p-2">
          <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-full bg-navy font-display text-xl text-cream">R</span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold">Rayan, ton livreur</p>
            <p className="text-xs text-ink-2">{riding ? "Parti du restaurant" : "Il récupère ton sac"}</p>
          </div>
          <button
            type="button"
            aria-label="Appeler le livreur"
            onClick={() => pushToast({ tone: "info", title: "Simulé dans la démo", body: "Aucun appel n'est passé au livreur." })}
            className="grid size-14 shrink-0 cursor-pointer place-items-center rounded-full bg-accent text-navy transition-transform duration-(--duration-press) active:scale-97"
          >
            <Phone className="size-6" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
