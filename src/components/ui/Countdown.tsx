import { useEffect, useState } from "react";
import { useDemo } from "@/store/demo-store";
import { cn } from "@/lib/utils";

/**
 * Minuteur calé sur l'horloge de démo, qui avance aussi en temps réel depuis l'affichage.
 * `since` : temps écoulé depuis une date ; `until` : temps restant avant une date.
 */
export function Countdown({ since, until, className }: { since?: string; until?: string; className?: string }) {
  const clock = useDemo((s) => s.clock);
  const [extra, setExtra] = useState(0);

  useEffect(() => {
    const started = Date.now();
    setExtra(0);
    const t = setInterval(() => setExtra(Date.now() - started), 1000);
    return () => clearInterval(t);
  }, [since, until]);

  const now = new Date(clock).getTime() + extra;
  const ms = since ? now - new Date(since).getTime() : until ? new Date(until).getTime() - now : 0;
  const total = Math.max(0, Math.floor(ms / 1000));
  const mm = Math.floor(total / 60);
  const ss = String(total % 60).padStart(2, "0");

  // « 11 min 07 » : pas confondu avec une heure
  return <span className={cn("tabular-nums", className)}>{mm} min {ss}</span>;
}
