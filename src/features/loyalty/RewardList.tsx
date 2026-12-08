import { useNavigate } from "react-router-dom";
import { Lock } from "lucide-react";
import { selectMe, useDemo } from "@/store/demo-store";
import { REWARDS, type Reward } from "@/data/loyalty";
import { productById } from "@/data/menu";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { PillBar } from "@/features/menu/PillBar";
import { ProductArt } from "@/features/menu/visuals";

const OUTLINE = "h-touch shrink-0 cursor-pointer rounded-full border border-navy px-4 text-sm font-bold text-navy transition-transform duration-(--duration-press) active:scale-97 disabled:cursor-not-allowed disabled:border-line disabled:text-ink-3 disabled:active:scale-100";

/** Récompenses : l'atteignable en tête de pile, les autres en lignes (échangeable, au panier, « encore N ★ »). */
export function RewardList() {
  const navigate = useNavigate();
  const stars = useDemo((s) => selectMe(s).stars);
  const cart = useDemo((s) => s.cart);
  const availability = useDemo((s) => s.availability);
  const applyReward = useDemo((s) => s.applyReward);
  const pushToast = useDemo((s) => s.pushToast);
  const inCartId = cart.find((l) => l.rewardId)?.rewardId;

  const redeem = (reward: Reward) => {
    if (!applyReward(reward.id)) {
      pushToast({ tone: "warning", title: "Récompense indisponible", body: "Une seule récompense par commande." });
      return;
    }
    const name = productById(reward.productId)?.name ?? reward.label;
    pushToast({ tone: "success", title: "Récompense ajoutée au panier", body: `${name} offert. Les ${reward.cost} ★ partent au paiement.` });
    navigate("/panier");
  };

  const state = (r: Reward) => {
    const inCart = inCartId === r.id;
    return { inCart, locked: !inCart && stars < r.cost, soldOut: !availability[r.productId] };
  };

  // en tête : celle du panier, sinon la plus belle qu'on peut s'offrir, sinon la prochaine à atteindre
  const featured =
    REWARDS.find((r) => r.id === inCartId) ??
    [...REWARDS].reverse().find((r) => stars >= r.cost && availability[r.productId]) ??
    REWARDS.find((r) => stars < r.cost) ??
    REWARDS[0]!;
  const top = state(featured);
  const product = productById(featured.productId);

  return (
    <>
      <div className="relative pb-4">
        <span aria-hidden="true" className="absolute inset-x-6 bottom-0 h-10 rounded-b-client-md bg-surface-2" />
        <span aria-hidden="true" className="absolute inset-x-3 bottom-2 h-10 rounded-b-client-md bg-cream-2" />
        <div className="relative rounded-client-md bg-surface p-4 shadow-client-sticker">
          <div className="flex items-center gap-3">
            {product && <ProductArt product={product} off={top.locked} />}
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-bold leading-tight">{featured.label}</h3>
              <p className="mt-1 text-sm text-ink-2">
                {featured.cost} ★{top.locked && <strong> · encore {featured.cost - stars} ★</strong>}
                {top.inCart && <strong className="text-success-ink"> · déjà dans ton panier</strong>}
              </p>
            </div>
          </div>
          {top.inCart ? (
            <PillBar tone="navy" size="compact" className="mt-3" onClick={() => navigate("/panier")}>Voir le panier</PillBar>
          ) : top.locked ? (
            <ProgressBar value={stars / featured.cost} tone="accent" label={`${stars} sur ${featured.cost} étoiles`} trackClassName="mt-3" />
          ) : top.soldOut ? (
            <Badge tone="danger" className="mt-3">En rupture</Badge>
          ) : (
            <PillBar size="compact" className="mt-3" disabled={!!inCartId} onClick={() => redeem(featured)}>Échanger {featured.cost} ★</PillBar>
          )}
        </div>
      </div>

      <ul className="mt-2 divide-y divide-line border-b border-line">
        {REWARDS.filter((r) => r.id !== featured.id).map((r) => {
          const { locked, soldOut } = state(r);
          const item = productById(r.productId);
          return (
            <li key={r.id} className="flex items-center gap-3 py-2">
              {item && <ProductArt product={item} size="thumb" off={locked} />}
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold leading-tight">{r.label}</h3>
                <p className="text-xs text-ink-2">
                  {r.cost} ★{locked && <strong> · encore {r.cost - stars} ★</strong>}
                  {!locked && inCartId && " · une récompense par commande"}
                </p>
              </div>
              {locked ? (
                <span className="grid size-touch shrink-0 place-items-center text-ink-3">
                  <Lock aria-label="Verrouillée" className="size-5" />
                </span>
              ) : soldOut ? (
                <Badge tone="danger">En rupture</Badge>
              ) : (
                <button type="button" className={OUTLINE} disabled={!!inCartId} onClick={() => redeem(r)}>
                  Échanger
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
