import { useState, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, Download, Gauge, TrendingDown } from "lucide-react";
import { isPaused, slotState, useDemo } from "@/store/demo-store";
import { TIERS } from "@/data/loyalty";
import { PRODUCTS } from "@/data/menu";
import { slotLabel } from "@/data/orders";
import { TODAY_BASE } from "@/data/stats";
import { cn, fmtDayLong, fmtEuro, fmtTime } from "@/lib/utils";
import { lateMinutes } from "@/lib/order";
import { StaffPage } from "@/components/StaffPage";
import { ProductVisual } from "@/components/ProductCard";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Segmented } from "@/components/ui/Segmented";
import { dayTotals, ms, rushPoints, tierSplit, topProducts } from "./day-stats";
import { RushChart } from "./RushChart";
import { WeekChart } from "./WeekChart";

const TIER_COLORS = { rookie: "bg-tier-rookie", yankee: "bg-tier-yankee", legend: "bg-tier-legend" };

const fmtPercent = (n: number) => new Intl.NumberFormat("fr-FR", { style: "percent", maximumFractionDigits: 1 }).format(n);

function Kpi({ label, value, pill, detail, highlight }: { label: string; value: string; pill?: ReactNode; detail: string; highlight?: boolean }) {
  return (
    <Card tone={highlight ? "navy" : "surface"} className="flex min-w-0 flex-col gap-2">
      <p className={cn("text-sm font-bold", highlight ? "text-surface/70" : "text-ink-2")}>{label}</p>
      <p className={cn("font-display text-[28px] tabular-nums leading-none sm:text-[40px]", highlight && "text-accent")}>{value}</p>
      {pill && <div>{pill}</div>}
      <p className={cn("text-xs", highlight ? "text-surface/70" : "text-ink-3")}>{detail}</p>
    </Card>
  );
}

function LinkCard({ to, icon, title, text, alert }: { to: string; icon: ReactNode; title: string; text: string; alert?: boolean }) {
  return (
    <Link to={to} className="flex items-center gap-3 rounded-card border border-line bg-surface p-4 shadow-soft transition hover:border-navy">
      <span className={cn("grid size-11 shrink-0 place-items-center rounded-full", alert ? "bg-primary text-surface" : "bg-navy text-surface")}>{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-bold">{title}</span>
        <span className="block text-sm text-ink-2">{text}</span>
      </span>
      <ArrowRight className="size-5 shrink-0" />
    </Link>
  );
}

export default function DashboardScreen() {
  const navigate = useNavigate();
  const orders = useDemo((s) => s.orders);
  const slots = useDemo((s) => s.slots);
  const clock = useDemo((s) => s.clock);
  const settings = useDemo((s) => s.settings);
  const customers = useDemo((s) => s.customers);
  const availability = useDemo((s) => s.availability);
  const pushToast = useDemo((s) => s.pushToast);
  const [view, setView] = useState<"creneaux" | "semaine">("creneaux");

  const points = rushPoints(slots, clock);
  const peak = points.reduce((a, b) => (b.lastWeek > a.lastWeek ? b : a));
  const opening = slots[0];

  // avant l'ouverture, il n'y a encore aucun chiffre à montrer
  if (opening && ms(clock) < ms(opening.start)) {
    return (
      <StaffPage title="Tableau de bord" subtitle={`${fmtDayLong(clock)} · avant le service du midi`}>
        <Card>
          <EmptyState
            emoji="⏰"
            title="Le midi n'a pas commencé"
            text={`Les chiffres arrivent à partir de ${slotLabel(opening)}. Mardi dernier, le pic était à ${peak.label} (${peak.lastWeek} commandes).`}
            action={<Button onClick={() => navigate("/gerant/rush")}>Préparer les créneaux</Button>}
          />
        </Card>
      </StaffPage>
    );
  }

  const totals = dayTotals(orders, settings);
  const peakDelta = peak.lastWeek ? (peak.today - peak.lastWeek) / peak.lastWeek : 0;
  const top = topProducts(orders);
  const topMax = Math.max(1, ...top.map((t) => t.count));
  const split = tierSplit(customers);
  const clients = split.rookie + split.yankee + split.legend;
  const recent = [...orders].sort((a, b) => ms(b.placedAt) - ms(a.placedAt)).slice(0, 6);
  const ruptures = PRODUCTS.filter((p) => !availability[p.id]);
  const paused = isPaused({ clock, settings });
  const fullSlots = slots.filter((s) => slotState(s, { clock, settings }) === "complet").length;
  const sharePct = Math.round(totals.groupShare * 1000) / 10;

  return (
    <StaffPage
      title="Tableau de bord"
      subtitle={`Service du midi · ${fmtDayLong(clock)} · en direct à ${fmtTime(clock)}`}
      actions={
        <Button variant="ghost" onClick={() => pushToast({ tone: "info", title: "Simulé dans la démo", body: "L'export du midi ne génère aucun fichier." })}>
          <Download className="size-4" /> Exporter
        </Button>
      }
    >
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Kpi
          label="CA du midi"
          value={fmtEuro(totals.revenue)}
          pill={<Badge tone="success">En direct</Badge>}
          detail={`dont ${fmtEuro(totals.revenue - TODAY_BASE.revenue)} suivis sur l'écran cuisine`}
        />
        <Kpi
          label="Commandes"
          value={String(totals.count)}
          pill={<Badge tone="info">{totals.inProgress} en cours</Badge>}
          detail={`${TODAY_BASE.newCustomers} nouveaux clients dans l'app ce midi`}
        />
        <Kpi
          label="Panier moyen"
          value={fmtEuro(totals.basket)}
          pill={totals.groupBasket != null ? <Badge tone="accent">Tournée {fmtEuro(totals.groupBasket)}</Badge> : <Badge>Frais inclus</Badge>}
          detail={`${fmtEuro(totals.revenue)} ÷ ${totals.count} commandes`}
        />
        <Kpi
          highlight
          label="Commissions économisées"
          value={fmtEuro(totals.saved)}
          pill={<Badge tone="accent">{fmtPercent(settings.platformRate)} évités</Badge>}
          detail={`Plateforme ${fmtEuro(totals.platformFee)} − paiement ${fmtPercent(settings.paymentRate)} ${fmtEuro(totals.paymentFee)} · taux indicatifs`}
        />
      </div>

      <div className="grid gap-3 xl:grid-cols-3">
        <Card className="min-w-0 space-y-4 xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold">{view === "creneaux" ? "Commandes par créneau" : "Chiffre d'affaires sur 7 jours"}</h2>
              <p className="text-xs text-ink-3">{view === "creneaux" ? "Tous canaux : app, téléphone, comptoir" : "Commandes en direct uniquement"}</p>
            </div>
            <Segmented
              className="w-52"
              value={view}
              onChange={setView}
              options={[{ value: "creneaux", label: "Créneaux" }, { value: "semaine", label: "7 jours" }]}
            />
          </div>
          {view === "creneaux" ? (
            <>
              <p className="flex items-start gap-2 rounded-2xl bg-success-50 px-3 py-2 text-sm">
                <TrendingDown className="mt-0.5 size-4 shrink-0 text-success" />
                <span>
                  <strong>À {peak.label} : {peak.today} commandes contre {peak.lastWeek} mardi dernier</strong>
                  {peakDelta < 0 ? ` (−${Math.round(-peakDelta * 100)} %). Le pic de la file est lissé.` : "."}
                </span>
              </p>
              <RushChart points={points} peakLabel={peak.label} />
            </>
          ) : (
            <WeekChart todayRevenue={totals.revenue} />
          )}
        </Card>

        <Card className="min-w-0 space-y-3">
          <h2 className="text-base font-bold">Top 5 produits du midi</h2>
          <ol className="space-y-3">
            {top.map((t, i) => (
              <li key={t.id} className="flex items-center gap-3">
                <ProductVisual product={t.product} size="sm" />
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="flex items-baseline justify-between gap-2 text-sm">
                    <span className="truncate font-bold">{i + 1}. {t.product?.name ?? t.id}</span>
                    <span className="shrink-0 tabular-nums text-ink-2">{t.count} vendus</span>
                  </p>
                  <ProgressBar value={t.count / topMax} tone={i === 0 ? "primary" : "navy"} label={`Ventes ${t.product?.name ?? t.id}`} />
                </div>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <div className="grid gap-3 xl:grid-cols-3">
        <Card className="space-y-3">
          <div>
            <h2 className="text-base font-bold">Clients par palier</h2>
            <p className="text-xs text-ink-3">{clients} clients Yankee Stars dans l'app</p>
          </div>
          <ul className="space-y-3">
            {TIERS.map((tier) => (
              <li key={tier.id} className="space-y-1">
                <p className="flex items-baseline justify-between text-sm">
                  <span className="flex items-center gap-2 font-bold"><span className={cn("size-3 rounded-full", TIER_COLORS[tier.id])} />{tier.label}</span>
                  <span className="tabular-nums text-ink-2">{split[tier.id]} · {fmtPercent(split[tier.id] / clients)}</span>
                </p>
                <div className="h-2 overflow-hidden rounded-full bg-surface-2">
                  <div className={cn("h-full rounded-full", TIER_COLORS[tier.id])} style={{ width: `${(split[tier.id] / clients) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="space-y-3">
          <h2 className="text-base font-bold">Part des Tournées</h2>
          <div className="flex items-center gap-4">
            <div className="relative size-28 shrink-0">
              <svg viewBox="0 0 36 36" className="size-full -rotate-90" aria-hidden="true">
                <circle cx="18" cy="18" r="15.915" fill="none" strokeWidth="4" className="stroke-surface-2" />
                <circle cx="18" cy="18" r="15.915" fill="none" strokeWidth="4" className="stroke-primary" strokeDasharray={`${sharePct} ${100 - sharePct}`} />
              </svg>
              <span className="absolute inset-0 grid place-items-center font-display text-xl tabular-nums">{fmtPercent(totals.groupShare)}</span>
            </div>
            <p className="text-sm text-ink-2">
              <strong className="text-ink">{totals.groups} Tournées</strong> sur {totals.count} commandes ce midi.
              <span className="mt-1 block">Une Tournée = un seul créneau et un seul paiement pour toute la bande.</span>
            </p>
          </div>
        </Card>

        <div className="flex flex-col gap-3">
          <LinkCard
            to="/gerant/rush"
            icon={<Gauge className="size-5" />}
            title="Pilotage du rush"
            alert={paused}
            text={paused && settings.pausedUntil ? `Pause jusqu'à ${fmtTime(settings.pausedUntil)}` : `${fullSlots} créneau${fullSlots > 1 ? "x" : ""} complet${fullSlots > 1 ? "s" : ""} à venir`}
          />
          <LinkCard
            to="/gerant/carte"
            icon={<BookOpen className="size-5" />}
            title="Carte & ruptures"
            alert={ruptures.length > 0}
            text={ruptures.length ? `En rupture : ${ruptures.map((p) => p.name).join(", ")}` : "Toute la carte est en vente"}
          />
        </div>
      </div>

      <Card className="space-y-2">
        <h2 className="text-base font-bold">Dernières commandes de l'app</h2>
        {recent.length === 0 ? (
          <p className="py-4 text-center text-sm text-ink-3">Aucune commande pour l'instant.</p>
        ) : (
          <ul className="divide-y divide-line">
            {recent.map((o) => {
              const slot = slots.find((s) => s.id === o.slotId);
              return (
                <li key={o.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-2.5 text-sm">
                  <span className="w-12 font-bold">{o.code}</span>
                  <span className="min-w-0 flex-1 basis-32 truncate">{o.customerName}</span>
                  <span className="tabular-nums text-ink-2">{o.fulfillment === "livraison" ? "Livraison" : "Retrait"} {slot ? slotLabel(slot) : ""}</span>
                  <StatusBadge status={o.status} late={lateMinutes(o, slot, clock) > 0} />
                  <span className="ml-auto w-20 text-right font-bold tabular-nums">{fmtEuro(o.total)}</span>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </StaffPage>
  );
}
