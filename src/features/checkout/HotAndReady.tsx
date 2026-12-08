import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Order } from "@/data/orders";
import { productById, type Layer } from "@/data/menu";
import { fmtEuro, fmtTime } from "@/lib/utils";
import { BurgerStack } from "@/components/BurgerStack";
import { ClientScreen } from "@/components/ClientScreen";
import { Countdown } from "@/components/ui/Countdown";
import { Sheet } from "@/components/ui/Modal";
import { PillBar } from "@/features/menu/PillBar";
import { SHORT_SCREEN } from "@/features/menu/ProductHero";
import { STACK } from "@/features/menu/visuals";
import { OrderSummary } from "./OrderSummary";

/** Trois filets de vapeur, en unités de dessin. */
const STEAM = ["M20 56C8 44 32 32 20 20S26 8 22 2", "M60 56C48 42 74 30 60 18S66 6 62 2", "M100 56C88 44 112 32 100 20S106 8 102 2"];

/** Le premier burger de la commande ; à défaut (que des accompagnements), le burger maison. */
const hero = (order: Order): Layer[] => order.lines.map((l) => productById(l.productId)?.layers).find(Boolean) ?? productById("yankee")!.layers!;

/** Commande prête à retirer : rouge plein, trois éléments (G12) : le titre, le burger, le numéro. */
export function HotAndReady({ order }: { order: Order }) {
  const reduced = useReducedMotion();
  const [detail, setDetail] = useState(false);
  const [short] = useState(() => window.matchMedia(SHORT_SCREEN).matches);

  return (
    <ClientScreen
      back="/"
      className="bg-primary text-surface"
      bodyClassName="flex flex-col items-center px-5 pb-0 text-center"
      footerClassName="border-0 bg-primary px-5 pt-3"
      footer={
        <div className="space-y-2 text-center">
          <PillBar tone="navy" onClick={() => setDetail(true)}>Voir ma commande</PillBar>
          {order.readyAt && (
            <p className="text-sm font-bold">
              Prête depuis {fmtTime(order.readyAt)} · <Countdown since={order.readyAt} />
            </p>
          )}
        </div>
      }
    >
      <motion.h1
        initial={reduced ? false : { scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className={short ? "shrink-0 font-display text-display-sm uppercase" : "shrink-0 font-display text-display-md uppercase"}
      >
        <span className="block">Hot and</span>
        <span className="block">ready</span>
      </motion.h1>

      <div aria-hidden="true" className="relative flex min-h-0 w-full flex-1 flex-col items-center justify-center">
        <svg viewBox="0 0 124 58" className="h-12 w-28 shrink-0 overflow-visible" fill="none" strokeWidth="4" strokeLinecap="round">
          {STEAM.map((d, i) => (
            <motion.path
              key={d}
              d={d}
              className="stroke-surface"
              initial={{ opacity: 0.45 }}
              animate={reduced ? { opacity: 0.45 } : { y: [8, -10], opacity: [0, 0.7, 0] }}
              transition={reduced ? { duration: 0 } : { duration: 2.4, repeat: Infinity, delay: i * 0.6, ease: "easeOut" }}
            />
          ))}
        </svg>
        <BurgerStack layers={hero(order)} width={short ? STACK.featured : STACK.poster} spread={0} />
        <span className="mt-1 block h-3 w-48 shrink-0 rounded-full bg-navy/30 blur-sm" />
      </div>

      {/* overflow-y-clip : la hauteur de fonte d'Anton déborde sous le numéro et ferait défiler l'écran */}
      <div className="shrink-0 overflow-y-clip pt-2">
        <p className="text-base font-bold">Montre {order.code} au comptoir</p>
        <p className={short ? "font-display text-display-md tabular-nums" : "font-display text-display-lg tabular-nums"}>{order.code}</p>
        {order.payment === "sur_place" && (
          <p className="mx-auto w-fit rounded-full bg-accent px-4 py-1 text-sm font-bold text-navy">À régler sur place : {fmtEuro(order.total)}</p>
        )}
      </div>

      <Sheet open={detail} onClose={() => setDetail(false)} title={`Commande ${order.code}`}>
        <OrderSummary order={order} />
      </Sheet>
    </ClientScreen>
  );
}
