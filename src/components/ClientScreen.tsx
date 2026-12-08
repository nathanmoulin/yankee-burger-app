import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Gabarit d'un écran client : en-tête (retour + titre), corps défilant, pied fixe (CTA).
 * `back` : `true` = page précédente, ou une route précise.
 */
export function ClientScreen({ title, back, right, footer, children, className, bodyClassName, footerClassName }: {
  title?: string;
  back?: boolean | string;
  right?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  footerClassName?: string;
}) {
  const navigate = useNavigate();

  const goBack = () => {
    if (typeof back === "string") navigate(back);
    else if ((window.history.state?.idx ?? 0) > 0) navigate(-1);
    else navigate("/");
  };

  return (
    <div className={cn("flex h-full flex-col", className)}>
      {(title || back || right) && (
        <header className="flex shrink-0 items-center gap-3 px-4 pb-3 pt-1">
          {back && (
            <button type="button" onClick={goBack} aria-label="Retour" className="grid size-touch shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-surface text-ink">
              <ChevronLeft className="size-5" />
            </button>
          )}
          {title && <h1 className="min-w-0 flex-1 truncate font-display text-title uppercase">{title}</h1>}
          {right && <div className="ml-auto shrink-0">{right}</div>}
        </header>
      )}
      <div className={cn("min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-4 pb-6 [scrollbar-width:none]", bodyClassName)}>{children}</div>
      {footer && <div className={cn("shrink-0 border-t border-line bg-surface px-4 py-3", footerClassName)}>{footer}</div>}
    </div>
  );
}
