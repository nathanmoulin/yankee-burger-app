import { Fragment } from "react";
import { isPaused, slotState, useDemo } from "@/store/demo-store";
import { RESTAURANT, slotLabel } from "@/data/orders";
import { cn, fmtTime } from "@/lib/utils";

type Tone = "rush" | "calm" | "pause" | "closed";

const STYLES: Record<Tone, { band: string; star: string }> = {
  rush: { band: "bg-primary text-surface", star: "text-accent" },
  calm: { band: "bg-accent text-navy", star: "text-primary" },
  pause: { band: "bg-warning text-ink", star: "text-ink" },
  closed: { band: "bg-navy-3 text-cream", star: "text-accent" },
};

/**
 * Ruban incliné et fixe (geste G18) : l'état du restaurant, calculé depuis les créneaux
 * (rush, calme, pause ou fermé). La phrase complète est lue par les lecteurs d'écran.
 */
export function StatusBanner({ className }: { className?: string }) {
  const clock = useDemo((s) => s.clock);
  const settings = useDemo((s) => s.settings);
  const slots = useDemo((s) => s.slots);
  const ctx = { clock, settings };

  const next = slots.find((slot) => ["libre", "presque"].includes(slotState(slot, ctx)));
  const full = slots.find((slot) => new Date(slot.start) > new Date(clock) && slotState(slot, ctx) === "complet");
  const left = next ? next.capacity - next.booked : 0;
  const places = `${left} place${left > 1 ? "s" : ""}`;

  let tone: Tone;
  let title: string;
  let text: string;
  let band: string[];

  if (isPaused(ctx)) {
    tone = "pause";
    title = next ? `Pause · prochain retrait ${slotLabel(next)}` : "Pause en cuisine";
    text = `Rush en cuisine : pas de nouveau retrait avant ${fmtTime(settings.pausedUntil!)}${next ? "" : ", et plus de créneau libre ce midi"}.`;
    band = next ? ["Pause", `prochain retrait ${slotLabel(next)}`] : ["Pause en cuisine"];
  } else if (!next) {
    const over = slots.every((slot) => slotState(slot, ctx) === "passe");
    tone = "closed";
    title = "Fermé aux commandes";
    text = `${over ? "Le service du midi est terminé" : "Plus de créneau libre ce midi"}. Horaires : ${RESTAURANT.hours}.`;
    band = [title];
  } else if (full || left <= 2) {
    tone = "rush";
    title = `Rush · prochain retrait ${slotLabel(next)}`;
    text = `${places} sur ce créneau${full ? ` · ${slotLabel(full)} est complet` : ""}.`;
    band = ["Rush", `prochain retrait ${slotLabel(next)}`, places];
  } else {
    tone = "calm";
    title = `Prochain retrait ${slotLabel(next)}`;
    text = `${places} sur ce créneau. Commande maintenant, zéro file.`;
    band = [`Prochain retrait ${slotLabel(next)}`, places];
  }

  const style = STYLES[tone];

  return (
    <div role="status" className={cn("relative z-10", className)}>
      <p aria-hidden="true" className={cn("-mx-3 flex -rotate-2 items-center justify-center gap-2.5 whitespace-nowrap py-2 font-display text-lg uppercase shadow-client-sticker", style.band)}>
        {band.map((part, i) => (
          <Fragment key={part}>
            {i > 0 && <span className={style.star}>✸</span>}
            <span>{part}</span>
          </Fragment>
        ))}
      </p>
      <p className="sr-only">{title}. {text}</p>
      {/* en pause ou fermé, le ruban ne suffit pas : la raison est écrite dessous */}
      {(tone === "pause" || tone === "closed") && <p aria-hidden="true" className="px-5 pt-3 text-sm font-bold">{text}</p>}
    </div>
  );
}
