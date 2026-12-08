import { useEffect, useRef, type HTMLAttributes } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Puces sur une seule ligne, la dernière coupée au bord droit (G13).
 * Une puce touchée près d'un bord revient au centre ; à la souris, la molette fait défiler la rangée.
 */
export function ChipStrip({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  const strip = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // écouteur natif : React pose les siens en passif, la page défilerait en même temps
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return; // pavé tactile : défilement natif
      const end = el.scrollWidth - el.clientWidth;
      if (e.deltaY > 0 ? el.scrollLeft >= end - 1 : el.scrollLeft <= 0) return; // au bout : la page reprend la main
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const reveal = (target: EventTarget) => {
    const el = strip.current;
    const chip = (target as Element).closest("button");
    if (!el || !chip) return;
    const box = el.getBoundingClientRect();
    const r = chip.getBoundingClientRect();
    const margin = r.height; // une puce collée au bord ne laisse pas voir la suivante
    if (r.left >= box.left + margin && r.right <= box.right - margin) return;
    el.scrollBy({ left: r.left - box.left - (box.width - r.width) / 2, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div
      ref={strip}
      onClick={(e) => reveal(e.target)}
      className={cn("-mx-5 -my-1 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none]", className)}
      {...props}
    />
  );
}
