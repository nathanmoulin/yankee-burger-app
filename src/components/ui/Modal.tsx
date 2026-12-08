import { useContext, useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { OverlayContext } from "./overlay";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  className?: string;
}

function Dialog({ open, onClose, title, children, className, placement }: DialogProps & { placement: "center" | "bottom" }) {
  const host = useContext(OverlayContext);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const bottom = placement === "bottom";

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className={cn(
            "inset-0 z-40 flex bg-navy/55",
            host ? "absolute" : "fixed",
            bottom ? "items-end justify-center" : "items-center justify-center p-4",
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={cn(
              "flex max-h-[85%] w-full flex-col overflow-hidden bg-bg text-ink shadow-lift",
              bottom ? "max-w-lg rounded-t-[var(--radius-panel)]" : "max-w-md rounded-[var(--radius-panel)]",
              className,
            )}
            initial={bottom ? { y: "100%" } : { scale: 0.94, y: 12 }}
            animate={bottom ? { y: 0 } : { scale: 1, y: 0 }}
            exit={bottom ? { y: "100%" } : { scale: 0.96, y: 8 }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-5 pt-4">
              <h2 className="font-display text-xl uppercase">{title}</h2>
              <button type="button" onClick={onClose} aria-label="Fermer" className="grid size-touch shrink-0 cursor-pointer place-items-center rounded-full bg-surface-2">
                <X className="size-4" />
              </button>
            </div>
            <div className="overflow-y-auto px-5 pb-5 pt-3">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    host ?? document.body,
  );
}

export const Modal = (props: DialogProps) => <Dialog {...props} placement="center" />;

/** Feuille basse (mobile). */
export const Sheet = (props: DialogProps) => <Dialog {...props} placement="bottom" />;
