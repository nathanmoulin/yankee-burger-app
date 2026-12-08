import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import { DEMO_NOW } from "@/data/meta";

/** Sans cette liste, tailwind-merge prend « text-display-md » pour une couleur et l'efface. */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["title", "display-xs", "display-sm", "display-md", "display-lg", "display-bg", "call", "kds-call", "kds-line", "kds-mod"],
      spacing: ["touch", "bar", "kds-action", "phone-fit"],
      radius: ["card", "phone", "panel", "client-sm", "client-md", "client-lg", "kds-sm", "kds-md", "admin-sm", "admin-md"],
      shadow: ["soft", "lift", "cta", "client-float", "client-sticker", "kds-alert", "kds-new", "admin", "admin-pop"],
      ease: ["enter", "drawer"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const TZ = "Europe/Paris";

/** « 1 déc. » */
export const fmtDayShort = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", timeZone: TZ }).format(new Date(iso));

/** « mardi » */
export const fmtWeekday = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", { weekday: "long", timeZone: TZ }).format(new Date(iso));

/** « mardi 1 décembre » */
export const fmtDayLong = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", timeZone: TZ }).format(new Date(iso));

/** « 18:30 » */
export const fmtTime = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: TZ }).format(new Date(iso));

/** « il y a 2 h », « hier », « 28 nov. » — relatif à DEMO_NOW */
export function fmtRelative(iso: string) {
  const diffMin = Math.round((new Date(DEMO_NOW).getTime() - new Date(iso).getTime()) / 60000);
  if (diffMin < 1) return "à l'instant";
  if (diffMin < 60) return `il y a ${diffMin} min`;
  const diffH = Math.round(diffMin / 60);
  if (diffH < 24) return `il y a ${diffH} h`;
  if (diffH < 48) return "hier";
  return fmtDayShort(iso);
}

/** Clé jour « 2026-12-02 » en heure de Paris, pour grouper une timeline */
export const dayKey = (iso: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso));

export const fmtPrice = (n: number) => (n === 0 ? "Gratuit" : `${n} €`);

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");

/** Identifiant court pour les objets créés pendant la démo */
export const uid = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8)}`;

/** Code lisible type billet / référence : « PRT-4F7Q-X2 » */
export function makeCode(prefix = "PRT") {
  const c = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const pick = (n: number) => Array.from({ length: n }, () => c[Math.floor(Math.random() * c.length)]).join("");
  return `${prefix}-${pick(4)}-${pick(2)}`;
}

/** « 13,40 € » */
export const fmtEuro = (n: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(n);
