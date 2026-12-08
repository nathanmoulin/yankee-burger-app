import { useState, type ReactNode } from "react";
import { BatteryFull, Signal, Wifi } from "lucide-react";
import { useDemo } from "@/store/demo-store";
import { DEMO_NOTICE } from "@/data/meta";
import { cn, fmtTime } from "@/lib/utils";
import { OverlayContext } from "@/components/ui/overlay";
import { NotificationBell } from "@/components/NotificationBell";

/** La barre d'état prolonge le héros de l'écran jusqu'en haut. */
export type StatusTone = "navy" | "primary";

const STATUS_TONES: Record<StatusTone, string> = { navy: "bg-navy text-cream", primary: "bg-primary text-surface" };

/**
 * Le rôle client vit dans un téléphone de 390 px (desktop) et en plein écran sous 480 px.
 * Les Modal / Sheet ouvertes à l'intérieur restent dans l'écran du téléphone.
 */
export function PhoneFrame({ children, statusTone }: {
  children: ReactNode;
  /** absent : barre d'état sur le fond de page */
  statusTone?: StatusTone;
}) {
  const clock = useDemo((s) => s.clock);
  const [screen, setScreen] = useState<HTMLDivElement | null>(null);

  return (
    <div className="page-halo phone:grid phone:min-h-dvh phone:place-items-center phone:py-3">
      <div
        ref={setScreen}
        className="relative flex h-dvh w-full flex-col overflow-hidden bg-bg phone:h-216 phone:max-h-phone-fit phone:w-102.5 phone:rounded-phone phone:border-10 phone:border-navy phone:shadow-lift"
      >
        <OverlayContext.Provider value={screen}>
          <div className={cn("relative flex h-12 shrink-0 items-center justify-between pl-6 pr-3 text-sm font-bold", statusTone && STATUS_TONES[statusTone])}>
            <span className="tabular-nums">{fmtTime(clock)}</span>
            <span aria-hidden="true" className="absolute left-1/2 top-2 hidden h-6 w-24 -translate-x-1/2 rounded-full bg-navy phone:block" />
            <span className="flex items-center gap-1.5">
              <Signal className="size-4" aria-hidden="true" />
              <Wifi className="size-4" aria-hidden="true" />
              <BatteryFull className="size-5" aria-hidden="true" />
              <NotificationBell role="client" />
            </span>
            {/* dans la bande libre sous l'heure : aucun écran ne perd de hauteur */}
            <p className="pointer-events-none absolute inset-x-0 bottom-0 text-center text-xs font-medium leading-none opacity-70">{DEMO_NOTICE}</p>
          </div>
          {children}
        </OverlayContext.Provider>
      </div>
    </div>
  );
}
