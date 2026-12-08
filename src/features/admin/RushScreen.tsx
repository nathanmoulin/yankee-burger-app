import { Bike, Pause, Play } from "lucide-react";
import { isPaused, useDemo } from "@/store/demo-store";
import { slotLabel } from "@/data/orders";
import { cn, fmtEuro, fmtTime } from "@/lib/utils";
import { StaffPage } from "@/components/StaffPage";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Countdown } from "@/components/ui/Countdown";
import { Switch } from "@/components/ui/Switch";
import { ms } from "./day-stats";
import { KitchenLoad } from "./KitchenLoad";
import { RushSlotCard } from "./RushSlotCard";

export default function RushScreen() {
  const orders = useDemo((s) => s.orders);
  const slots = useDemo((s) => s.slots);
  const clock = useDemo((s) => s.clock);
  const settings = useDemo((s) => s.settings);
  const setPause = useDemo((s) => s.setPause);
  const setSlotCapacity = useDemo((s) => s.setSlotCapacity);
  const toggleDelivery = useDemo((s) => s.toggleDelivery);
  const pushToast = useDemo((s) => s.pushToast);

  const paused = isPaused({ clock, settings });
  const upcoming = slots.filter((s) => ms(s.start) > ms(clock));
  const freePlaces = upcoming.reduce((n, s) => n + Math.max(0, s.capacity - s.booked), 0);
  const hidden = paused && settings.pausedUntil ? upcoming.filter((s) => ms(s.start) < ms(settings.pausedUntil!)) : [];
  const deliveries = orders.filter((o) => o.fulfillment === "livraison" && o.status !== "livree").length;

  const pause = (minutes: number) => {
    setPause(minutes);
    const until = useDemo.getState().settings.pausedUntil;
    pushToast({ tone: "warning", title: `Pause de ${minutes} min activée`, body: until ? `Nouveaux retraits à partir de ${fmtTime(until)}. Les clients sont prévenus.` : undefined });
  };

  const resume = () => {
    setPause(null);
    pushToast({ tone: "success", title: "Retraits rouverts", body: "Les créneaux sont de nouveau proposés aux clients." });
  };

  const switchDelivery = () => {
    const enabled = !settings.deliveryEnabled;
    toggleDelivery();
    pushToast({
      tone: enabled ? "success" : "warning",
      title: enabled ? "Livraison ouverte" : "Livraison coupée",
      body: enabled ? "L'option réapparaît à la commande." : "Les livraisons déjà payées restent à assurer.",
    });
  };

  return (
    <StaffPage title="Pilotage du rush" subtitle={`${freePlaces} places restantes sur les créneaux à venir · à ${fmtTime(clock)}`}>
      {paused && settings.pausedUntil && (
        <div role="status" className="flex flex-wrap items-center justify-between gap-3 rounded-card border-2 border-warning bg-warning-50 p-4">
          <div>
            <p className="font-display text-[28px] uppercase leading-tight">Pause jusqu'à {fmtTime(settings.pausedUntil)}</p>
            <p className="text-sm text-ink-2">
              {hidden.length > 0
                ? `Créneaux masqués aux nouveaux clients : ${hidden.map(slotLabel).join(", ")}.`
                : "Aucun nouveau retrait n'est accepté avant cette heure."}{" "}
              Les commandes validées sont maintenues.
            </p>
          </div>
          <p className="text-right">
            <span className="block text-xs font-bold uppercase tracking-widest text-ink-2">Reprise dans</span>
            <Countdown until={settings.pausedUntil} className="font-display text-[28px] uppercase text-warning" />
          </p>
        </div>
      )}

      <div className="grid gap-3 xl:grid-cols-3">
        <Card className="space-y-3 xl:col-span-2">
          <div>
            <h2 className="text-base font-bold">Pause cuisine</h2>
            <p className="text-sm text-ink-2">
              {paused ? "Un nouveau choix repart de l'heure actuelle." : "Décale les nouveaux retraits sans toucher aux commandes en cours."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => pause(15)}>
              <Pause className="size-4" /> Pause +15 min
            </Button>
            <Button variant="navy" onClick={() => pause(30)}>
              <Pause className="size-4" /> Pause +30 min
            </Button>
            <Button variant="ghost" onClick={resume} disabled={!paused}>
              <Play className="size-4" /> Reprendre
            </Button>
          </div>
        </Card>

        <Card className="flex items-center gap-3">
          <span className={cn("grid size-11 shrink-0 place-items-center rounded-full text-surface", settings.deliveryEnabled ? "bg-navy" : "bg-ink-3")}>
            <Bike className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-bold">Livraison {settings.deliveryEnabled ? "ouverte" : "coupée"}</h2>
            <p className="text-sm text-ink-2">
              Zone {settings.deliveryZoneKm} km · {fmtEuro(settings.deliveryFee)} · {deliveries} en cours
            </p>
          </div>
          <Switch checked={settings.deliveryEnabled} onChange={switchDelivery} label="Livraison" />
        </Card>
      </div>

      <section aria-label="Créneaux du midi" className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-base font-bold">Créneaux de 15 min</h2>
          <p className="text-sm text-ink-3">+ / − règle le nombre de commandes acceptées</p>
        </div>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6">
          {slots.map((slot) => (
            <RushSlotCard
              key={slot.id}
              slot={slot}
              clock={clock}
              settings={settings}
              onCapacity={(capacity) => setSlotCapacity(slot.id, capacity)}
            />
          ))}
        </ul>
      </section>

      <KitchenLoad orders={orders} slots={slots} clock={clock} />
    </StaffPage>
  );
}
