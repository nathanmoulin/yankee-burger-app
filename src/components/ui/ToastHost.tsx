import { AnimatePresence, motion } from "motion/react";
import { CircleAlert, CircleCheck, Info } from "lucide-react";
import { useDemo } from "@/store/demo-store";
import { cn } from "@/lib/utils";

const ICONS = { success: CircleCheck, info: Info, warning: CircleAlert };
const COLORS = { success: "text-success", info: "text-info", warning: "text-warning" };

/** Affiche les toasts du store. `className` le positionne (dans le téléphone ou sur la page). */
export function ToastHost({ className }: { className?: string }) {
  const toasts = useDemo((s) => s.toasts);
  const dismiss = useDemo((s) => s.dismissToast);

  return (
    <div aria-live="polite" className={cn("pointer-events-none z-50 flex flex-col gap-2", className)}>
      <AnimatePresence>
        {toasts.map((t) => {
          const Icon = ICONS[t.tone];
          return (
            <motion.button
              key={t.id}
              type="button"
              onClick={() => dismiss(t.id)}
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="pointer-events-auto flex w-full cursor-pointer items-start gap-3 rounded-2xl border border-line bg-surface p-3 text-left text-ink shadow-lift"
            >
              <Icon className={cn("mt-0.5 size-5 shrink-0", COLORS[t.tone])} />
              <span className="min-w-0">
                <span className="block text-sm font-bold">{t.title}</span>
                {t.body && <span className="block text-sm text-ink-2">{t.body}</span>}
              </span>
            </motion.button>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
