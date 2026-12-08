import { useContext, useEffect, useState, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { animate, motion, useReducedMotion } from "motion/react";
import { selectMe, useDemo, type Celebration } from "@/store/demo-store";
import { REWARDS, TIERS, type TierId } from "@/data/loyalty";
import { productById } from "@/data/menu";
import { cn } from "@/lib/utils";
import { StarsCard } from "@/components/StarsCard";
import { OverlayContext } from "@/components/ui/overlay";
import { PillBar } from "@/features/menu/PillBar";
import { ProductArt } from "@/features/menu/visuals";

const UNLOCK_TITLES: Record<string, string> = {
  "r-frites": "Frites maison débloquées",
  "r-classique": "Classique offert débloqué",
  "r-menu": "Menu offert débloqué",
};

const ADD_LABELS: Record<string, string> = {
  "r-frites": "Ajouter mes frites au panier",
  "r-classique": "Ajouter mon classique au panier",
  "r-menu": "Ajouter mon menu au panier",
};

/** Chronologie en secondes : le tampon frappe à la fin du compteur, tout est posé avant 2,5 s. */
const TIMING = { countAt: 0.5, countFor: 1.1, rewardAt: 1.9 };

const RAIN_SIZES = ["text-sm", "text-xl", "text-display-xs"];

/** Pluie d'étoiles à positions fixes ; la dernière a fini de tomber à 2,4 s. */
const RAIN = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37 + 3) % 94,
  delay: 0.2 + ((i * 53) % 10) / 10,
  duration: 0.8 + ((i * 29) % 6) / 10,
  size: RAIN_SIZES[i % RAIN_SIZES.length]!,
  spin: i % 2 ? 220 : -180,
  pale: i % 3 === 0,
}));

const tierById = (id: TierId) => TIERS.find((t) => t.id === id)!;

/** Moment « wow » : plein écran dans le téléphone tant que `celebration` existe. */
export function CelebrationOverlay({ celebration }: { celebration: Celebration }) {
  const host = useContext(OverlayContext);
  // le cadre du téléphone n'est connu qu'après son premier rendu
  if (!host) return null;
  return createPortal(<CelebrationContent key={celebration.orderId} celebration={celebration} />, host);
}

function CelebrationContent({ celebration }: { celebration: Celebration }) {
  const { orderId, starsBefore, starsAfter, tierBefore, tierAfter, unlockedRewardId } = celebration;
  const reduced = useReducedMotion();
  const navigate = useNavigate();
  const me = useDemo(selectMe);
  const code = useDemo((s) => s.orders.find((o) => o.id === orderId)?.code);
  const ackCelebration = useDemo((s) => s.ackCelebration);

  const [skipped, setSkipped] = useState(false);
  /** état final d'emblée : mouvement réduit, ou animation passée d'un toucher */
  const settled = !!reduced || skipped;
  const [count, setCount] = useState(settled ? starsAfter : starsBefore);
  /** 0 : le compteur monte · 1 : le palier se frappe · 2 : la récompense monte */
  const [step, setStep] = useState(settled ? 2 : 0);

  useEffect(() => {
    if (settled) {
      setCount(starsAfter);
      setStep(2);
      return;
    }
    setCount(starsBefore);
    setStep(0);
    const controls = animate(starsBefore, starsAfter, {
      delay: TIMING.countAt,
      duration: TIMING.countFor,
      ease: "easeInOut",
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        setCount(starsAfter);
        setStep((s) => Math.max(s, 1));
      },
    });
    const timer = window.setTimeout(() => setStep(2), TIMING.rewardAt * 1000);
    return () => {
      controls.stop();
      window.clearTimeout(timer);
    };
  }, [starsBefore, starsAfter, settled]);

  const before = tierById(tierBefore);
  const after = tierById(tierAfter);
  const levelUp = tierBefore !== tierAfter;
  const reward = REWARDS.find((r) => r.id === unlockedRewardId);
  const nextReward = REWARDS.find((r) => r.cost > starsAfter);
  const shown = reward ?? nextReward;
  const product = shown && productById(shown.productId);
  const gained = starsAfter - starsBefore;

  const skip = (e: PointerEvent) => {
    if (step < 2 && !(e.target as Element).closest("button")) setSkipped(true);
  };

  const addReward = () => {
    if (!reward) return;
    const { applyReward, pushToast, availability } = useDemo.getState();
    if (!availability[reward.productId]) {
      pushToast({ tone: "warning", title: "Produit en rupture", body: "Ta récompense reste disponible pour plus tard." });
      return;
    }
    if (!applyReward(reward.id)) {
      pushToast({ tone: "warning", title: "Une récompense par commande", body: "Il y en a déjà une dans ton panier." });
      return;
    }
    ackCelebration();
    pushToast({ tone: "success", title: "Récompense ajoutée au panier", body: `${product?.name ?? reward.label} offert (0 €).` });
    navigate("/panier");
  };

  return (
    // aucun fondu sur le fond : la page derrière affiche déjà le nouveau solde et le nouveau palier
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Tes nouvelles Yankee Stars"
      className="absolute inset-0 z-40 flex touch-manipulation flex-col overflow-hidden bg-primary text-surface"
      onPointerDown={skip}
    >
      {!settled && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {RAIN.map((s, i) => (
            <motion.span
              key={i}
              className={cn("absolute top-0 leading-none", s.size, s.pale ? "text-surface/70" : "text-accent")}
              style={{ left: `${s.left}%` }}
              initial={{ y: -60, opacity: 0, rotate: 0 }}
              animate={{ y: 900, opacity: [0, 1, 1, 0], rotate: s.spin }}
              transition={{ delay: s.delay, duration: s.duration, ease: "easeIn" }}
            >
              ★
            </motion.span>
          ))}
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        Ton solde passe de {starsBefore} à {starsAfter} étoiles.
      </p>

      {/* la clé repose tout d'un coup à l'état final quand on passe l'animation ; en mouvement réduit, un seul fondu */}
      <motion.div key={settled ? "pose" : "joue"} initial={reduced ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} className="relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden px-6 pt-11 [scrollbar-width:none] [@media(max-height:759px)]:pt-9">
        <div className="my-auto py-2 [@media(max-height:759px)]:py-0">
          <p className="text-center text-sm font-bold">{code ? `Commande ${code} retirée` : "Commande retirée"}</p>
          <p className="-rotate-3 text-center font-script text-display-xs">Bien joué, {me.firstName} !</p>

          <motion.div
            className="relative mt-6 [@media(max-height:759px)]:mt-3"
            initial={settled ? false : { opacity: 0, y: 56, rotate: -12 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <span aria-hidden="true" className="absolute inset-0 rotate-6 rounded-client-lg bg-navy-3" />
            <StarsCard customer={me} stars={count} ordersCount={step >= 1 ? me.ordersCount : me.ordersCount - 1} />
          </motion.div>

          <div className={cn("mt-7 text-center transition-opacity duration-(--duration-ui) [@media(max-height:759px)]:mt-4", step < 1 && "opacity-0")}>
            <p className="text-base font-bold">
              +{gained} ★ · {levelUp ? `tu passes de ${before.label} à ${after.label}` : `palier ${after.label}`}
            </p>
            <p className="text-sm">{after.perks[0]} dès ta prochaine commande</p>
          </div>

          <motion.div
            className="mt-5 flex items-center gap-3 rounded-client-md bg-surface p-3 text-ink shadow-client-float [@media(max-height:759px)]:mt-3"
            initial={settled ? false : { opacity: 0, y: 44, rotate: 0 }}
            animate={step >= 2 ? { opacity: 1, y: 0, rotate: 2 } : { opacity: 0, y: 44, rotate: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
          >
            {product && <ProductArt product={product} />}
            <span className="min-w-0">
              {reward ? (
                <>
                  <span className="block font-display text-title uppercase text-navy [@media(max-height:759px)]:text-xl">{UNLOCK_TITLES[reward.id] ?? `${reward.label} débloqué`}</span>
                  <span className="block text-xs text-ink-2 [@media(max-height:759px)]:sr-only">
                    {reward.label} · {reward.cost} ★, quand tu veux
                  </span>
                </>
              ) : (
                <>
                  <span className="block font-display text-title uppercase text-navy">
                    {nextReward ? `Encore ${nextReward.cost - starsAfter} ★` : "Tout est à toi"}
                  </span>
                  <span className="block text-xs text-ink-2">{nextReward ? `Avant : ${nextReward.label}` : "Échange tes récompenses depuis ta carte."}</span>
                </>
              )}
            </span>
          </motion.div>
        </div>
      </motion.div>

      <div className="relative z-10 shrink-0 px-6 pb-3 pt-2">
        <PillBar tone="navy" autoFocus className="focus-visible:outline-surface" onClick={ackCelebration}>
          Super !
        </PillBar>
        {reward && (
          <button type="button" className="mt-1 h-touch w-full cursor-pointer text-sm font-bold underline underline-offset-4 focus-visible:outline-surface" onClick={addReward}>
            {ADD_LABELS[reward.id] ?? "Ajouter au panier"}
          </button>
        )}
      </div>
    </div>
  );
}
