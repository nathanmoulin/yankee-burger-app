import { useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import type { Layer, LayerKind } from "@/data/menu";
import { cn } from "@/lib/utils";

/** Toutes les formes sont dessinées sur 240 unités de large. */
const BASE = 240;

const wave = (y: number, amp: number) =>
  `M14 ${y} q 13 ${-amp} 26 0 t 26 0 t 26 0 t 26 0 t 26 0 t 26 0 t 26 0 t 30 0`;

const ring = (cx: number, cy: number, rx: number, ry: number, className: string, width: number) => (
  <ellipse key={cx} cx={cx} cy={cy} rx={rx} ry={ry} fill="none" strokeWidth={width} className={className} />
);

/** `h` : hauteur occupée dans la pile (le dessin peut déborder, ex. le fromage qui coule). */
const SHAPES: Record<LayerKind, { h: number; draw: ReactNode }> = {
  "bun-top": {
    h: 66,
    draw: (
      <>
        <path d="M14 60C14 22 60 2 120 2s106 20 106 58q0 5-12 5H26q-12 0-12-5Z" className="fill-bread" />
        <path d="M34 38C46 18 78 10 112 10" fill="none" strokeWidth="7" strokeLinecap="round" className="stroke-bread-light" />
        {[[70, 28], [100, 18], [132, 26], [162, 20], [188, 38], [116, 40], [150, 44], [86, 46]].map(([x, y]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="4.5" ry="2.4" transform={`rotate(-24 ${x} ${y})`} className="fill-cream-2" />
        ))}
      </>
    ),
  },
  "bun-bottom": {
    h: 34,
    draw: (
      <>
        <path d="M18 3h204q5 0 5 5c0 17-19 25-39 25H52C32 33 13 25 13 8q0-5 5-5Z" className="fill-bread" />
        <path d="M20 8h200" strokeWidth="5" strokeLinecap="round" className="stroke-bread-light" />
      </>
    ),
  },
  patty: {
    h: 28,
    draw: (
      <>
        <rect x="8" y="1" width="224" height="27" rx="13" className="fill-patty" />
        {[[40, 12], [72, 19], [104, 9], [138, 17], [172, 10], [204, 18]].map(([x, y]) => (
          <ellipse key={x} cx={x} cy={y} rx="9" ry="3.5" className="fill-patty-dark" />
        ))}
      </>
    ),
  },
  chicken: {
    h: 30,
    draw: (
      <>
        <path d="M18 10q12-12 36-7t38-1q18-5 40 1t40-2q30-3 48 9 14 11-2 17-14 7-36 3t-42 2q-22 4-44-1t-40 1q-28 3-40-6-10-8 2-16Z" className="fill-crispy" />
        {[[48, 14], [86, 20], [124, 11], [160, 19], [196, 13]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4" className="fill-crispy-dark" />
        ))}
      </>
    ),
  },
  fish: {
    h: 26,
    draw: (
      <>
        <rect x="26" y="1" width="188" height="25" rx="8" className="fill-crispy" />
        {[[54, 9], [90, 17], [126, 8], [162, 16], [192, 9]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="3" className="fill-crispy-dark" />
        ))}
      </>
    ),
  },
  veggie: {
    h: 28,
    draw: (
      <>
        <rect x="12" y="1" width="216" height="27" rx="13" className="fill-veggie" />
        {[[46, 12], [80, 19], [116, 9], [150, 18], [188, 11]].map(([x, y], i) => (
          <circle key={x} cx={x} cy={y} r="4" className={i % 2 ? "fill-accent" : "fill-salad"} />
        ))}
      </>
    ),
  },
  cheese: {
    h: 11,
    draw: <path d="M10 1h220q4 0 1 5l-5 5h-30l-9 14q-4 5-8 0l-9-14H82l-8 9q-4 4-8 0l-9-9H14L9 6Q6 1 10 1Z" className="fill-accent" />,
  },
  bacon: {
    h: 13,
    draw: (
      <>
        <path d={wave(7, 8)} fill="none" strokeWidth="10" strokeLinecap="round" className="stroke-bacon" />
        <path d={wave(7, 8)} fill="none" strokeWidth="2.5" strokeLinecap="round" className="stroke-primary-100" />
      </>
    ),
  },
  salad: {
    h: 15,
    draw: <path d="M8 7q10-9 22-3t24-2q12-5 25 2t27-2q13-5 26 2t26-2q13-5 25 2t26-1q16-3 22 6-4 12-16 8t-22 3q-12 6-25-1t-27 3q-13 6-26-1t-26 2q-13 6-26-1t-27 2q-14 4-23-3t-18 0Q2 13 8 7Z" className="fill-salad" />,
  },
  tomato: {
    h: 14,
    draw: (
      <>
        <rect x="24" y="1" width="94" height="13" rx="6.5" className="fill-tomato" />
        <rect x="122" y="1" width="94" height="13" rx="6.5" className="fill-tomato" />
        <path d="M40 7h60M138 7h60" strokeWidth="2" strokeDasharray="6 9" strokeLinecap="round" className="stroke-primary-100" />
      </>
    ),
  },
  onion: { h: 12, draw: <>{[58, 100, 142, 184].map((x) => ring(x, 6, 26, 6, "stroke-onion", 4))}</> },
  pickle: {
    h: 10,
    draw: <>{[54, 98, 142, 186].map((x) => <ellipse key={x} cx={x} cy="5" rx="20" ry="5.5" className="fill-pickle" />)}</>,
  },
  mushroom: {
    h: 12,
    draw: <>{[48, 96, 144, 192].map((x) => <path key={x} d={`M${x - 20} 10q4-12 20-12t20 12q0 3-5 3h-30q-5 0-5-3Z`} className="fill-mushroom" />)}</>,
  },
  rings: { h: 18, draw: <>{[62, 120, 178].map((x) => ring(x, 9, 30, 7, "stroke-crispy", 8))}</> },
  sauce: { h: 9, draw: <path d={wave(5, 9)} fill="none" strokeWidth="6" strokeLinecap="round" className="stroke-sauce" /> },
};

/** Hauteur dessinée d'une pile à une largeur donnée, sans les espaces entre couches. */
export const stackHeight = (layers: Layer[], width: number) => (layers.reduce((h, l) => h + SHAPES[l.kind].h, 0) * width) / BASE;

/** Hauteur de l'emplacement laissé par une couche retirée (touchable pour la remettre). */
export const GHOST_H = 12;

interface StackProps {
  /** de haut en bas */
  layers: Layer[];
  /** ids des couches retirées */
  removed?: string[];
  /** rend les couches retirables touchables : appelée avec l'id de la couche touchée (retirer ou remettre) */
  onToggleLayer?: (layerId: string) => void;
  /** largeur en px (240 par défaut) */
  width?: number;
  /** espace entre les couches (effet « burger éclaté ») */
  spread?: number;
  /** vignette ou affiche : la pile est posée, rien ne tombe */
  still?: boolean;
  className?: string;
}

function Stack({ layers, removed = [], onToggleLayer, width = BASE, spread = 2, still, className }: StackProps) {
  const reduce = useReducedMotion();
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
  }, []);

  const k = width / BASE;
  // interactif : une couche retirable retirée laisse son emplacement (fantôme), qu'on touche pour la remettre
  const ghosted = (l: Layer) => !!onToggleLayer && l.removable && removed.includes(l.id);
  const listed = layers.filter((l) => !removed.includes(l.id));
  const visible = layers.filter((l) => !removed.includes(l.id) || ghosted(l));

  return (
    <div
      role={onToggleLayer ? "group" : "img"}
      aria-label={`Burger : ${listed.map((l) => l.label).join(", ")}`}
      className={cn("mx-auto flex flex-col items-center", className)}
      style={{ width }}
    >
      <AnimatePresence>
        {visible.map((layer, i) => {
          const { h, draw } = SHAPES[layer.kind];
          const off = ghosted(layer);
          const height = off ? GHOST_H : h * k;
          // au montage : le pain du bas tombe en premier, les autres s'empilent ensuite
          // décalage de 60 ms, resserré sur les hautes piles pour que tout soit posé vers 500 ms
          const step = Math.min(0.06, 0.25 / Math.max(visible.length - 1, 1));
          const delay = mounted.current ? 0 : (visible.length - 1 - i) * step;
          const initial = reduce || still
            ? false
            : mounted.current
              ? { x: -width * 0.7, opacity: 0, height: 0, marginBottom: 0 }
              : { y: -260, opacity: 0, height, marginBottom: spread };
          return (
            <motion.div
              key={layer.id}
              className="relative shrink-0"
              style={{ width, zIndex: layers.length - i }}
              initial={initial}
              animate={{ x: 0, y: 0, rotate: 0, opacity: 1, height, marginBottom: spread }}
              exit={reduce ? { opacity: 0, height: 0, marginBottom: 0 } : { x: width * 0.8, rotate: 14, opacity: 0, height: 0, marginBottom: 0 }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 28, delay }}
            >
              {onToggleLayer && layer.removable && (
                <button
                  type="button"
                  aria-pressed={off}
                  aria-label={`Sans ${layer.label.toLowerCase()}`}
                  onClick={() => onToggleLayer(layer.id)}
                  // la zone déborde sur l'espace entre couches : elle reste touchable même sur une couche fine
                  style={{ top: -spread / 2, bottom: -spread / 2 }}
                  className="peer absolute inset-x-0 z-10 cursor-pointer touch-manipulation rounded-full outline-offset-2 transition-colors duration-(--duration-press) hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-accent"
                />
              )}
              {/* la couche glisse hors de la pile ; son emplacement pointillé reste */}
              <motion.div
                aria-hidden="true"
                className="absolute left-0 top-0 transition-[scale] duration-(--duration-press) peer-active:scale-97"
                initial={false}
                animate={off ? { x: reduce ? 0 : width * 0.8, rotate: reduce ? 0 : 14, opacity: 0 } : { x: 0, rotate: 0, opacity: 1 }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 28 }}
              >
                <svg viewBox={`0 0 ${BASE} ${h}`} width={width} height={h * k} className="block overflow-visible drop-shadow-sm">
                  {draw}
                </svg>
              </motion.div>
              {onToggleLayer && layer.removable && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-0 grid place-items-center rounded-full border border-dashed border-cream-muted/60 transition-opacity duration-(--duration-ui)",
                    off ? "opacity-100" : "opacity-0",
                  )}
                >
                  <Plus className="size-2.5 text-cream-muted" strokeWidth={3} />
                </span>
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

/** Empile les couches d'un burger, animées une à une. Se rejoue quand le produit change. */
export function BurgerStack(props: StackProps) {
  return <Stack key={props.layers.map((l) => l.id).join("|")} {...props} />;
}
