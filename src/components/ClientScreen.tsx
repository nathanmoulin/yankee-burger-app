import { createContext, useCallback, useContext, useState, type CSSProperties, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

/** Vrai quand la barre de navigation flotte sur l'écran (posé par ClientLayout). */
export const UnderNav = createContext(false);

/**
 * Gabarit d'un écran client : en-tête (retour + titre), corps défilant, pied fixe (CTA).
 * `back` : `true` = page précédente, ou une route précise.
 * Sous la barre de navigation, le corps défile jusqu'au bord bas sous un fondu, le pied flotte
 * au-dessus de la pilule et une réserve en fin de corps garde le dernier élément atteignable.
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
  const underNav = useContext(UnderNav);
  const [footerHeight, setFooterHeight] = useState(0);
  const measureFooter = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;
    const observer = new ResizeObserver(() => setFooterHeight(el.offsetHeight));
    observer.observe(el);
    return () => {
      observer.disconnect();
      setFooterHeight(0);
    };
  }, []);
  // barre, pied éventuel, et la moitié du fondu pour que le dernier élément sorte du voile
  const reserve = `calc(var(--nav-space) + ${footerHeight}px + var(--spacing-nav-fade) / 2)`;

  const goBack = () => {
    if (typeof back === "string") navigate(back);
    else if ((window.history.state?.idx ?? 0) > 0) navigate(-1);
    else navigate("/");
  };

  return (
    <div className={cn("flex h-full flex-col", underNav && "relative", className)}>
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
      <div
        className={cn("min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-4 pb-6 [scrollbar-width:none]", bodyClassName)}
        // le focus clavier s'arrête lui aussi au-dessus de la barre
        style={underNav ? { scrollPaddingBottom: reserve } : undefined}
      >
        {children}
        {underNav && <div aria-hidden="true" style={{ height: reserve }} />}
      </div>
      {underNav && (
        <div
          aria-hidden="true"
          className={cn("nav-fade pointer-events-none absolute inset-x-0 bottom-0 z-30", !!footer && "nav-fade-footer")}
          style={{ "--footer-space": `${footerHeight}px` } as CSSProperties}
        />
      )}
      {footer && (
        <div
          ref={underNav ? measureFooter : undefined}
          className={cn(
            "shrink-0 border-t border-line bg-surface px-4 py-3",
            footerClassName,
            underNav && "pointer-events-none absolute inset-x-0 bottom-(--nav-space) z-30 bg-transparent *:pointer-events-auto",
          )}
        >
          {footer}
        </div>
      )}
    </div>
  );
}
