import { Bike, Store } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { OrderStatus } from "@/data/orders";

/** Trajet fictif restaurant → client, en unités de dessin. */
const ROUTE: [number, number][] = [[78, 286], [118, 300], [160, 258], [146, 214], [214, 168], [250, 196], [304, 128]];
const PATH = ROUTE.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ");

/** Étapes parcourues par le livreur pendant la course (il s'arrête avant l'arrivée). */
const ON_THE_WAY = ROUTE.slice(0, 5);

const [START, END] = [ROUTE[0]!, ROUTE[ROUTE.length - 1]!];

/** Carte stylisée en SVG : aucune tuile, aucun nom de rue, aucune géolocalisation (G14). */
export function DeliveryMap({ status }: { status: OrderStatus }) {
  const reduced = useReducedMotion();
  const moving = status === "en_livraison";
  const delivered = status === "livree";
  const stops = moving ? ON_THE_WAY : [delivered ? END : START];
  const end = stops[stops.length - 1]!;
  const animate = moving && !reduced;
  const route = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

  return (
    <figure className="relative h-104 w-full overflow-hidden bg-cream-2">
      <svg viewBox="0 0 390 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Carte stylisée du trajet entre Yankee Burger et chez toi" className="block size-full">
        <rect width="390" height="400" className="fill-cream-2" />
        <g transform="rotate(-28 195 200)">
          <rect x="30" y="20" width="96" height="70" rx="12" className="fill-success-50" />
          <rect x="232" y="258" width="112" height="82" rx="12" className="fill-success-50" />
          <path d="M-120 372C20 330 130 420 270 372S480 330 540 352" fill="none" strokeWidth="30" className="stroke-info-50" />
          <g fill="none" strokeLinecap="round" className="stroke-bg">
            <path d="M-100 10H490M-100 104H490M-100 176H490M-100 248H490M-100 352H490" strokeWidth="13" />
            <path d="M22 -100V500M138 -100V500M222 -100V500M356 -100V500" strokeWidth="10" />
            <path d="M-80 60H490M-100 300H490M76 -100V500M292 -100V500" strokeWidth="4" />
          </g>
        </g>

        <path d={PATH} {...route} strokeWidth="11" className="stroke-navy" />
        <path d={PATH} {...route} strokeWidth="6" strokeDasharray="1 12" className="stroke-cream" />
        {(moving || delivered) && (
          <motion.path
            d={PATH}
            {...route}
            strokeWidth="6"
            className="stroke-accent"
            initial={{ pathLength: animate ? 0 : delivered ? 1 : 0.7 }}
            animate={{ pathLength: delivered ? 1 : 0.7 }}
            transition={{ duration: animate ? 7 : 0, ease: "linear" }}
          />
        )}

        {/* départ : épingle goutte sur le restaurant */}
        <g transform={`translate(${START[0]} ${START[1]})`}>
          <path d="M0 0C-8-14-28-24-28-44a28 28 0 1 1 56 0C28-24 8-14 0 0Z" strokeWidth="3" className="fill-accent stroke-navy" />
          <Store x="-13" y="-57" width="26" height="26" className="text-navy" aria-hidden="true" />
          {/* libellé sur son cartouche : le tracé passe dessous sans le barrer */}
          <rect x="-52" y="12" width="104" height="22" rx="11" className="fill-cream" />
          <text textAnchor="middle" y="27" className="fill-navy text-xs font-bold">Yankee Burger</text>
        </g>
        {/* arrivée : un petit burger */}
        <g transform={`translate(${END[0]} ${END[1]})`}>
          <circle r="30" strokeWidth="3" className="fill-surface stroke-navy" />
          <path d="M-18-4c0-18 36-18 36 0Z" className="fill-bread" />
          <rect x="-19" y="-3" width="38" height="5" rx="2.5" className="fill-salad" />
          <rect x="-18" y="3" width="36" height="7" rx="3.5" className="fill-patty" />
          <path d="M-18 11h36c0 6-5 8-10 8H-8c-5 0-10-2-10-8Z" className="fill-bread" />
          <text textAnchor="middle" y="-40" className="fill-navy text-sm font-bold">Chez toi</text>
        </g>

        {!delivered && (
          <motion.g
            key={status}
            initial={animate ? { x: stops[0]![0], y: stops[0]![1] } : { x: end[0], y: end[1] }}
            animate={animate ? { x: stops.map((p) => p[0]), y: stops.map((p) => p[1]) } : { x: end[0], y: end[1] }}
            transition={{ duration: animate ? 7 : 0, ease: "linear" }}
          >
            {moving && (
              <>
                <circle r="21" strokeWidth="3" className="fill-primary stroke-surface" />
                <Bike x="-13" y="-13" width="26" height="26" className="text-surface" aria-hidden="true" />
              </>
            )}
          </motion.g>
        )}
      </svg>
      <figcaption className="absolute right-3 top-3 rounded-full bg-cream px-3 py-1 text-xs text-ink-2">Carte stylisée, position simulée.</figcaption>
    </figure>
  );
}
