import type { ReactNode } from "react";
import { cartTotal } from "@/store/demo-store";
import { GROUP_FRIENDS } from "@/data/customers";
import { productById } from "@/data/menu";
import type { OrderLine } from "@/data/orders";
import { cn, fmtEuro, initials } from "@/lib/utils";
import { lineTitle, removedLabels } from "@/lib/order";
import { ProductArt } from "@/features/menu/visuals";

/** Une étape du trajet : un sticker détouré et incliné, à gauche ou à droite en alternance (G11). */
export function Stop({ index, sticker, waiting, children }: { index: number; sticker: ReactNode; waiting?: boolean; children: ReactNode }) {
  const right = index % 2 === 1;
  return (
    <div className={cn("flex items-start gap-3", right && "flex-row-reverse")}>
      <span
        aria-hidden="true"
        className={cn(
          "grid size-22 shrink-0 place-items-center rounded-full border-4 border-surface",
          waiting ? "bg-surface-2 text-ink-2" : "bg-cream-2 text-navy shadow-client-sticker",
          right ? "rotate-6" : "-rotate-6",
        )}
      >
        {sticker}
      </span>
      <div className="min-w-0 flex-1 pt-1">{children}</div>
    </div>
  );
}

/** Pointillé qui relie un sticker au suivant, de gauche à droite ou l'inverse. */
export function Trail({ from }: { from: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 20" preserveAspectRatio="none" className={cn("block h-6 w-full text-primary", from % 2 === 1 && "-scale-x-100")}>
      <path d="M27 1C45 18 66 2 74 19" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Un membre de la Tournée : son burger en sticker, ses lignes et sa part. */
export function MemberStop({ index, name, organizer, lines, children }: {
  index: number;
  name: string;
  organizer?: boolean;
  lines: OrderLine[];
  /** actions ou message sous les lignes */
  children?: ReactNode;
}) {
  const note = organizer ? undefined : GROUP_FRIENDS.find((f) => f.name === name)?.pick.note;
  const first = lines[0] && productById(lines[0].productId);

  return (
    <Stop index={index} sticker={first ? <ProductArt product={first} /> : <span className="font-display text-title">{initials(name)}</span>}>
      <div className="flex items-start justify-between gap-2">
        <p className="min-w-0 text-base font-bold leading-snug">
          {name}
          {organizer && <span className="block text-xs font-medium text-ink-2">toi, organisatrice</span>}
        </p>
        <p className="shrink-0 whitespace-nowrap rounded-full bg-navy px-3 py-1 text-sm font-bold tabular-nums text-cream">{fmtEuro(cartTotal(lines))}</p>
      </div>

      {lines.length > 0 && (
        <ul className="mt-1 space-y-1">
          {lines.map((l) => (
            <li key={l.id} className="text-sm leading-snug">
              <span className="block">
                {l.qty > 1 ? `${l.qty} × ` : ""}
                {lineTitle(l)}
              </span>
              {removedLabels(l).length > 0 && <span className="block text-xs font-bold text-danger-ink">{removedLabels(l).join(" · ")}</span>}
              {l.drink && <span className="block text-xs text-ink-2">{l.drink}</span>}
              {l.rewardId && <span className="block text-xs font-bold text-success-ink">★ Offert</span>}
            </li>
          ))}
        </ul>
      )}

      {note && lines.length > 0 && <p className="mt-2 rounded-client-sm bg-accent-50 px-3 py-2 text-xs font-bold text-navy">{note}</p>}
      {children}
    </Stop>
  );
}
