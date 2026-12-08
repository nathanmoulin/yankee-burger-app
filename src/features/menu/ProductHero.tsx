import { useState } from "react";
import { Layers as LayersIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { Layer, Product } from "@/data/menu";
import { PRODUCT_PHOTOS } from "@/data/photos";
import { cn } from "@/lib/utils";
import { BurgerStack, GHOST_H, stackHeight } from "@/components/BurgerStack";
import { PhotoCrop } from "@/components/ProductCard";
import { productIcon } from "./visuals";

/** Sous cette hauteur d'écran, le héros et le burger sont réduits (requête média lue en JS). */
export const SHORT_SCREEN = "(max-height: 759px)";

/** Gabarits du héros, en unités de dessin : hauteur laissée au burger et largeurs de la pile. */
const ROOM = { tall: 288, short: 244 };
/** Largeurs essayées de la plus grande à la plus petite : on garde la première qui laisse `GAP.ideal` entre les couches. */
const WIDTH = { tall: [248, 232, 216, 200], short: 180 };
const GAP = { min: 3, ideal: 10, max: 16 };

/** Écart entre les couches : le plus grand qui tient dans la place disponible (burger éclaté, G3). */
function spreadFor(layers: Layer[], width: number, room: number, ghosts: number) {
  const free = (room - stackHeight(layers, width) - ghosts * GHOST_H) / (layers.length + ghosts);
  return Math.max(GAP.min, Math.min(GAP.max, Math.floor(free)));
}

/** Mot géant ton sur ton derrière le produit, coupé aux bords (G1). Décor seulement. */
function GiantWord({ name, repeat }: { name: string; repeat?: boolean }) {
  const words = name.split(" ").slice(0, 2);
  const lines = repeat ? [words[0]!, words[0]!, words[0]!] : words;
  return (
    <p aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-2 flex select-none flex-col items-center font-display text-display-bg uppercase text-navy-2">
      {lines.map((line, i) => <span key={`${line}-${i}`} className="whitespace-nowrap">{line}</span>)}
    </p>
  );
}

/** Héros navy de la fiche : burger éclaté puis resserré, photo « En vrai », ou picto pour les sides. */
export function ProductHero({ product, layers, removed, onToggleLayer, tight, short, bare, available }: {
  product: Product;
  /** couches à dessiner (avec le second steak masqué de la version Double) */
  layers?: Layer[];
  removed: string[];
  /** toucher une couche retirable la retire ou la remet */
  onToggleLayer?: (layerId: string) => void;
  /** la feuille a commencé à monter : le burger se resserre */
  tight: boolean;
  /** écran peu haut */
  short: boolean;
  /** rien à choisir : le visuel prend la hauteur d'un héros à couches */
  bare: boolean;
  available: boolean;
}) {
  const reduce = useReducedMotion();
  const [showPhoto, setShowPhoto] = useState(false);
  const photo = PRODUCT_PHOTOS[product.id];
  // sans couches à composer, la photo est le visuel ; sinon elle s'ouvre à la demande
  const photoShown = photo && (!layers || showPhoto);
  const Icon = productIcon(product);
  // rupture : seul le produit passe en gris, le héros reste navy
  const off = !available && "grayscale";

  const shown = layers?.filter((l) => !removed.includes(l.id)) ?? [];
  // une couche retirée laisse un emplacement pointillé qui prend un peu de place
  const ghosts = onToggleLayer ? (layers ?? []).filter((l) => l.removable && removed.includes(l.id)).length : 0;
  const room = short ? ROOM.short : ROOM.tall;
  const width = short ? WIDTH.short : (WIDTH.tall.find((w) => spreadFor(shown, w, room, ghosts) >= GAP.ideal) ?? WIDTH.tall[WIDTH.tall.length - 1]!);
  const spread = tight ? GAP.min : spreadFor(shown, width, room, ghosts);

  return (
    <div className={cn("sticky top-0 z-0 overflow-hidden bg-navy", layers || bare ? (short ? "h-88" : "h-96") : "h-80")}>
      {!photoShown && <GiantWord name={product.name} repeat={!layers} />}
      {photoShown ? (
        <div className={cn("absolute inset-x-5 bottom-14 top-16", off)}>
          <PhotoCrop photo={{ ...photo, zoom: 1 }} alt={`Photo : ${product.name}`} className="size-full rounded-client-md" />
        </div>
      ) : layers ? (
        <div className={cn("relative pt-14", off)}>
          <BurgerStack layers={layers} removed={removed} onToggleLayer={onToggleLayer} width={width} spread={spread} />
        </div>
      ) : (
        <div className={cn("relative grid h-full place-items-center pt-6", off)}>
          <motion.span
            aria-hidden="true"
            className="grid size-44 place-items-center rounded-full bg-cream text-navy shadow-client-float"
            initial={reduce ? false : { scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <Icon className="size-24" strokeWidth={1} />
          </motion.span>
        </div>
      )}
      {photo && layers && (
        <button
          type="button"
          onClick={() => setShowPhoto((v) => !v)}
          aria-pressed={showPhoto}
          className="absolute bottom-14 right-3 flex w-18 cursor-pointer flex-col items-center gap-1 rounded-client-sm bg-cream p-1.5 text-center text-xs font-bold leading-tight text-navy shadow-client-sticker transition-transform duration-(--duration-press) active:scale-97"
        >
          {showPhoto ? <LayersIcon className="my-2 size-5" aria-hidden="true" /> : <PhotoCrop photo={photo} className="size-10 rounded-full" />}
          {showPhoto ? "Voir les couches" : "En vrai"}
        </button>
      )}
    </div>
  );
}
