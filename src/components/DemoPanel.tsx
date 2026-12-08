import { useEffect, useState } from "react";
import { matchPath, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, FastForward, Play, RotateCcw, UserPlus, X } from "lucide-react";
import { useDemo } from "@/store/demo-store";
import { ROLES, ROLE_LABELS, type Role } from "@/data/meta";
import { GROUP_FRIENDS } from "@/data/customers";
import { DEMO_ACTS, DEMO_STEPS } from "@/data/demo-steps";
import { ROLE_HOME, ROUTE_PATTERNS, roleOfPath } from "@/lib/routes";
import { cn, fmtTime } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const ROLE_HINTS: Record<Role, string> = { client: "Cliente", cuisine: "Au passe", gerant: "Pilotage" };

/** Dernier écran vu par rôle : en revenant chez Inès, on retrouve par exemple son suivi. */
const lastPath: Partial<Record<Role, string>> = {};

const isTyping = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));

/** Télécommande du présentateur (bouton « ▶ Démo » ou touche D). */
export function DemoPanel() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const role = useDemo((s) => s.role);
  const group = useDemo((s) => s.group);
  const step = useDemo((s) => s.demoStep);
  const clock = useDemo((s) => s.clock);

  useEffect(() => {
    if (ROUTE_PATTERNS.some((p) => matchPath(p, pathname))) lastPath[roleOfPath(pathname)] = pathname;
  }, [pathname]);

  /** Rejoint une étape du scénario : bon rôle, bonne route. */
  const goToStep = (n: number) => {
    const target = DEMO_STEPS[n - 1];
    if (!target) return;
    const { setDemoStep, setRole, lastOrderId, pushToast } = useDemo.getState();
    let to = target.to;
    if (to.includes(":commande")) {
      if (lastOrderId) to = to.replace(":commande", lastOrderId);
      else {
        to = "/panier";
        pushToast({ tone: "warning", title: "Pas encore de commande", body: "Joue d'abord les étapes 4 à 8." });
      }
    }
    setDemoStep(n);
    setRole(target.role);
    navigate(to);
    setOpen(false);
  };

  // sans tableau de dépendances : le raccourci voit toujours l'étape et la navigation courantes
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target)) return;
      if (e.key.toLowerCase() === "d") setOpen((v) => !v);
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") goToStep(useDemo.getState().demoStep + 1);
      if (e.key === "ArrowLeft") goToStep(useDemo.getState().demoStep - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const switchRole = (next: Role) => {
    useDemo.getState().setRole(next);
    navigate(lastPath[next] ?? ROLE_HOME[next]);
    setOpen(false);
  };

  const friendJoins = () => {
    const { group: g, joinNextFriend, pushToast } = useDemo.getState();
    if (!g) {
      pushToast({ tone: "warning", title: "Aucune Tournée ouverte", body: "Lance-la depuis le panier d'Inès." });
      return;
    }
    const friend = GROUP_FRIENDS[g.nextFriend];
    if (friend && joinNextFriend()) pushToast({ tone: "success", title: `${friend.name} a rejoint la Tournée`, body: friend.pick.note });
    else pushToast({ tone: "info", title: g.status === "ouverte" ? "Toute la bande est là" : "Tournée déjà validée" });
  };

  const skipTime = () => {
    useDemo.getState().advanceClock(5);
    const { clock: now, pushToast } = useDemo.getState();
    pushToast({ tone: "info", title: `Il est ${fmtTime(now)}`, body: "L'horloge de démo a avancé de 5 minutes." });
  };

  const reset = () => {
    useDemo.getState().resetDemo();
    for (const r of ROLES) delete lastPath[r];
    navigate("/");
    setOpen(false);
    useDemo.getState().pushToast({ tone: "info", title: "Démo réinitialisée", body: "Mardi 8 décembre, 12:20." });
  };

  const left = group?.status === "ouverte" ? GROUP_FRIENDS.length - group.nextFriend : 0;

  // sur mobile côté client, le bouton monte dans la barre d'état pour ne pas couvrir les onglets
  const onPhone = roleOfPath(pathname) === "client";

  return (
    <div
      className={cn(
        "fixed bottom-4 left-4 z-[60] flex flex-col-reverse items-start gap-2",
        onPhone && "max-[480px]:bottom-auto max-[480px]:left-1/2 max-[480px]:top-2 max-[480px]:-translate-x-1/2 max-[480px]:flex-col max-[480px]:items-center",
      )}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex cursor-pointer items-center gap-2 rounded-full border border-surface/25 bg-navy px-4 py-2 text-sm font-bold text-surface shadow-lift max-[480px]:px-3 max-[480px]:py-1 max-[480px]:text-xs"
      >
        <Play className="size-3.5 fill-accent text-accent" /> Démo
      </button>

      <AnimatePresence>
        {open && (
          <motion.section
            aria-label="Panneau de démo"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="max-h-[calc(100dvh-5rem)] w-80 space-y-4 overflow-y-auto rounded-[var(--radius-panel)] border border-line bg-surface p-4 text-ink shadow-lift"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl uppercase">Démo</h2>
              <button type="button" onClick={() => setOpen(false)} aria-label="Fermer le panneau" className="grid size-8 cursor-pointer place-items-center rounded-full bg-surface-2">
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-widest text-ink-3">Changer de rôle</p>
              <div className="grid grid-cols-3 gap-1.5">
                {ROLES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => switchRole(r)}
                    aria-pressed={r === role}
                    className={cn(
                      "flex cursor-pointer flex-col items-center rounded-2xl border px-1 py-1.5 text-center",
                      r === role ? "border-navy bg-navy text-surface" : "border-line hover:border-navy",
                    )}
                  >
                    <span className="text-sm font-bold">{ROLE_LABELS[r].split(" ")[0]}</span>
                    <span className="text-[11px] opacity-60">{ROLE_HINTS[r]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-widest text-ink-3">
                  Scénario · {step ? `étape ${step}/${DEMO_STEPS.length}` : `${DEMO_STEPS.length} étapes`}
                </p>
                <div className="flex gap-1">
                  <button type="button" onClick={() => goToStep(step - 1)} disabled={step <= 1} aria-label="Étape précédente" className="grid size-8 cursor-pointer place-items-center rounded-full bg-surface-2 disabled:cursor-default disabled:opacity-40">
                    <ChevronLeft className="size-4" />
                  </button>
                  <button type="button" onClick={() => goToStep(step + 1)} disabled={step >= DEMO_STEPS.length} aria-label="Étape suivante" className="grid size-8 cursor-pointer place-items-center rounded-full bg-navy text-surface disabled:cursor-default disabled:opacity-40">
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>
              {/* la liste s'adapte à la hauteur de fenêtre pour que le panneau entier tienne sans défiler */}
              <div className="max-h-[clamp(7rem,calc(100dvh-35rem),18rem)] space-y-2 overflow-y-auto rounded-2xl border border-line p-1.5">
                {DEMO_ACTS.map((act, i) => {
                  const before = DEMO_ACTS.slice(0, i).reduce((sum, x) => sum + x.steps.length, 0);
                  return (
                    <div key={act.title}>
                      <p className="px-1.5 py-1 text-[11px] font-bold uppercase tracking-wide text-ink-3">{act.title}</p>
                      <ol>
                        {act.steps.map((s, j) => {
                          const n = before + j + 1;
                          const current = n === step;
                          return (
                            <li
                              key={n}
                              ref={current ? (el) => {
                                el?.scrollIntoView({ block: "nearest" });
                              } : undefined}
                            >
                              <button
                                type="button"
                                onClick={() => goToStep(n)}
                                aria-current={current ? "step" : undefined}
                                className={cn("flex w-full cursor-pointer gap-2 rounded-xl px-1.5 py-1 text-left text-xs", current ? "bg-accent-50" : "hover:bg-surface-2")}
                              >
                                <span className={cn("grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-bold", current ? "bg-primary text-surface" : "bg-surface-2")}>{n}</span>
                                <span className="min-w-0">
                                  <span className="block font-bold">{s.action}</span>
                                  {current && <span className="block text-ink-2">À voir : {s.expected}</span>}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-ink-3">Simuler</p>
              <Button variant="ghost" className="w-full" onClick={friendJoins}>
                <UserPlus className="size-4" /> Un ami rejoint la Tournée{left > 0 ? ` (${left})` : ""}
              </Button>
              <Button variant="ghost" className="w-full" onClick={skipTime}>
                <FastForward className="size-4" /> Avancer de 5 min · {fmtTime(clock)}
              </Button>
              <Button variant="danger" className="w-full" onClick={reset}>
                <RotateCcw className="size-4" /> Réinitialiser la démo
              </Button>
            </div>

            <p className="text-xs text-ink-3">Touche D : ouvrir ou fermer · flèches ← → : étape précédente ou suivante. Tout est simulé.</p>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
