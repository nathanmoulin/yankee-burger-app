/** Gabarit du panier : en-tête clair, puis un seul panneau navy encoché jusqu'en bas (G9). */
import type { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import { ClientScreen } from "@/components/ClientScreen";
import { cn } from "@/lib/utils";
import { useGoBack } from "./shared";

export function CartPanel({ right, footer, children, panelClassName }: {
  right?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  panelClassName?: string;
}) {
  const goBack = useGoBack();
  return (
    <ClientScreen footer={footer} footerClassName="border-0 bg-navy px-5 pb-4 pt-2 text-cream" bodyClassName="flex flex-col overflow-hidden p-0">
      <header className="flex shrink-0 items-center gap-3 px-4 pb-4 pt-1">
        <button type="button" onClick={goBack} aria-label="Retour" className="grid size-touch shrink-0 cursor-pointer place-items-center rounded-client-sm border border-line text-navy transition-transform duration-(--duration-press) active:scale-97">
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <h1 className="min-w-0 flex-1 truncate font-display text-title uppercase text-navy">Panier</h1>
        {right}
      </header>
      <div className="relative flex min-h-0 flex-1 flex-col rounded-t-client-lg bg-navy pt-3 text-cream">
        {/* encoche et poignée du bord haut */}
        <span aria-hidden="true" className="absolute left-1/2 top-0 flex h-3 w-24 -translate-x-1/2 items-start justify-center rounded-b-full bg-bg">
          <span className="mt-0.5 h-1 w-10 rounded-full bg-line" />
        </span>
        <div className={cn("min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-5 pb-4 pt-2 [scrollbar-width:none]", panelClassName)}>{children}</div>
      </div>
    </ClientScreen>
  );
}
