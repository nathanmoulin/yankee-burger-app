import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { Check, ChevronRight } from "lucide-react";
import { selectMe, useDemo } from "@/store/demo-store";
import { ME_ID } from "@/data/customers";
import { REWARDS, TIERS, starsFor, tierFor, type TierId } from "@/data/loyalty";
import type { Order } from "@/data/orders";
import { cn, fmtEuro } from "@/lib/utils";
import { ClientScreen } from "@/components/ClientScreen";
import { StarsCard } from "@/components/StarsCard";
import { CelebrationOverlay } from "./CelebrationOverlay";
import { RewardList } from "./RewardList";
import { PAST_ORDERS, dayLabel } from "@/data/history";

const TIER_DOT: Record<TierId, string> = { rookie: "bg-tier-rookie", yankee: "bg-tier-yankee", legend: "bg-tier-legend" };

export default function StarsScreen() {
  const navigate = useNavigate();
  const me = useDemo(selectMe);
  const celebration = useDemo((s) => s.celebration);
  const myOrders = useDemo(useShallow((s) => s.orders.filter((o) => o.customerId === ME_ID)));
  const tier = tierFor(me.ordersCount);
  const pending = myOrders.filter((o) => o.status !== "retiree" && o.status !== "livree");

  return (
    <ClientScreen title="Yankee Stars" bodyClassName="space-y-7 px-5">
      <div>
        {/* la carte comme un objet : posée de biais sur sa tranche */}
        <div className="relative mt-1">
          <span aria-hidden="true" className="absolute inset-0 rotate-2 rounded-client-lg bg-navy-3" />
          <StarsCard customer={me} className="-rotate-2" />
        </div>
        {pending.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => navigate(`/suivi/${o.id}`)}
            className="relative -mt-2 mr-1 ml-auto flex min-h-touch w-fit rotate-3 cursor-pointer items-center gap-2 rounded-full bg-accent py-1 pl-4 pr-3 text-navy shadow-client-sticker transition-transform duration-(--duration-press) active:scale-97 [&+&]:mt-3"
          >
            <span className="font-display text-xl uppercase tabular-nums">+{starsFor(o.total, tier)} ★</span>
            <span className="text-left text-xs font-bold leading-tight">
              en attente
              <span className="block font-medium">au retrait de {o.code}</span>
            </span>
            <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
          </button>
        ))}
      </div>

      <Section title="Récompenses">
        <RewardList />
      </Section>

      <Section title="Paliers et avantages">
        <ul className="divide-y divide-line border-y border-line">
          {TIERS.map((t) => {
            const current = t.id === tier.id;
            const reached = me.ordersCount >= t.minOrders;
            return (
              <li key={t.id} className="py-3">
                <div className="flex items-center gap-2">
                  <span aria-hidden="true" className={cn("size-3 shrink-0 rounded-full", TIER_DOT[t.id])} />
                  <h3 className="text-base font-bold">{t.label}</h3>
                  <span className="text-xs text-ink-3">{t.minOrders === 0 ? "dès l'inscription" : `dès ${t.minOrders} commandes`}</span>
                  {current && <span className="ml-auto rounded-full bg-navy px-3 py-0.5 text-xs font-bold text-cream">Ton palier</span>}
                </div>
                <ul className="mt-1 space-y-1 pl-5">
                  {t.perks.map((perk) => (
                    <li key={perk} className={cn("flex items-start gap-2 text-sm", !reached && "text-ink-3")}>
                      {reached && <Check aria-label="Acquis" className="mt-0.5 size-4 shrink-0 text-success-ink" />}
                      {perk}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        <p className="mt-2 text-xs text-ink-3">Palier calculé sur les commandes retirées sur 12 mois. Les Stars ne se gagnent qu'en commandant en direct.</p>
      </Section>

      <Section title="Historique des gains">
        <History orders={myOrders} />
      </Section>

      {celebration && <CelebrationOverlay celebration={celebration} />}
    </ClientScreen>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 text-base font-bold">{title}</h2>
      {children}
    </section>
  );
}

/** Gains des commandes de la démo (et récompenses dépensées), puis gains semés. */
function History({ orders }: { orders: Order[] }) {
  const session = orders.flatMap((o) => {
    const rows: { id: string; date: string; title: string; detail: string; stars: number }[] = [];
    if (o.starsEarned != null) {
      rows.push({ id: `${o.id}-gain`, date: o.handedAt ?? o.placedAt, title: `Commande ${o.code}`, detail: fmtEuro(o.total), stars: o.starsEarned });
    }
    const rewardId = o.lines.find((l) => l.rewardId)?.rewardId;
    const reward = REWARDS.find((r) => r.id === rewardId);
    if (reward) rows.push({ id: `${o.id}-reward`, date: o.placedAt, title: "Récompense échangée", detail: reward.label, stars: -reward.cost });
    return rows;
  });
  const seeded = PAST_ORDERS.map((p) => ({ id: p.id, date: p.date, title: "Commande retirée", detail: fmtEuro(p.total), stars: p.starsEarned }));
  const rows = [...session, ...seeded].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <ul className="divide-y divide-line border-y border-line">
      {rows.map((r) => (
        <li key={r.id} className="flex items-center justify-between gap-3 py-2.5">
          <span className="min-w-0">
            <span className="block text-sm font-bold">{r.title}</span>
            <span className="block truncate text-xs text-ink-2">
              {dayLabel(r.date)} · {r.detail}
            </span>
          </span>
          <span className={cn("shrink-0 font-display text-xl tabular-nums", r.stars > 0 ? "text-success-ink" : "text-ink-2")}>
            {r.stars > 0 ? `+${r.stars}` : `−${Math.abs(r.stars)}`} ★
          </span>
        </li>
      ))}
    </ul>
  );
}
