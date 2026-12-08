import { Lock } from "lucide-react";
import { REWARDS, type Reward } from "@/data/loyalty";
import { productById } from "@/data/menu";
import { selectMe, useDemo } from "@/store/demo-store";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ProductArt } from "./visuals";

function RewardRow({ reward, frozen }: { reward: Reward; frozen: boolean }) {
  const stars = useDemo((s) => selectMe(s).stars);
  // identifiant de la ligne offerte (valeur simple : pas besoin de useShallow)
  const appliedLineId = useDemo((s) => s.cart.find((l) => l.rewardId === reward.id)?.id);
  const otherApplied = useDemo((s) => s.cart.some((l) => l.rewardId && l.rewardId !== reward.id));
  const available = useDemo((s) => s.availability[reward.productId] ?? false);
  const applyReward = useDemo((s) => s.applyReward);
  const removeCartLine = useDemo((s) => s.removeCartLine);
  const pushToast = useDemo((s) => s.pushToast);

  const product = productById(reward.productId);
  const missing = Math.max(0, reward.cost - stars);
  const locked = missing > 0;

  const apply = () => {
    if (!applyReward(reward.id)) return;
    const name = product?.name ?? reward.label;
    pushToast({ tone: "success", title: "Récompense ajoutée", body: `${name} offert · ${reward.cost} ★ débitées au paiement.` });
  };

  return (
    <li className="py-3">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-full bg-navy-2">
          {product && <ProductArt product={product} size="thumb" off={locked || !available} />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-bold leading-snug">{reward.label}</span>
          <span className={appliedLineId ? "block text-xs font-bold text-accent" : "block text-xs text-cream-muted"}>
            {reward.cost} ★{appliedLineId ? " · dans ton panier" : !available ? " · en rupture" : !locked && otherApplied ? " · une seule par commande" : ""}
          </span>
          {locked && <ProgressBar value={stars / reward.cost} tone="accent" label={`${reward.label} : encore ${missing} étoiles`} className="mt-2" trackClassName="bg-navy-2" />}
        </span>
        {appliedLineId ? (
          !frozen && <Button variant="ghost" className="h-touch border-navy-3 bg-transparent text-cream hover:bg-navy-2" onClick={() => removeCartLine(appliedLineId)}>Retirer</Button>
        ) : locked ? (
          <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold text-cream-muted">
            <Lock className="size-3.5" aria-hidden="true" /> encore {missing} ★
          </span>
        ) : (
          <Button variant="ghost" className="h-touch border-cream bg-cream text-navy hover:bg-cream-2" disabled={frozen || otherApplied || !available} onClick={apply}>Utiliser</Button>
        )}
      </div>
    </li>
  );
}

/** Récompenses Stars applicables au panier (F5), en lignes à filets. */
export function RewardList({ frozen }: { frozen: boolean }) {
  const stars = useDemo((s) => selectMe(s).stars);
  return (
    <section className="pt-4">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-base font-bold">Mes récompenses</h2>
        <span className="text-xs font-bold text-accent">Solde : {stars} ★</span>
      </div>
      <ul className="divide-y divide-navy-3">
        {REWARDS.map((r) => <RewardRow key={r.id} reward={r} frozen={frozen} />)}
      </ul>
    </section>
  );
}
