import { useEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { BookOpen, ChefHat, Gauge, LayoutDashboard, PackageCheck } from "lucide-react";
import { useDemo } from "@/store/demo-store";
import { DEMO_NOTICE, ROLE_LABELS } from "@/data/meta";
import { cn, fmtDayLong, fmtTime } from "@/lib/utils";
import { Logo } from "@/components/Logo";
import { NotificationBell } from "@/components/NotificationBell";
import { Avatar } from "@/components/ui/Avatar";
import { ToastHost } from "@/components/ui/ToastHost";

const NAV = {
  cuisine: [
    { to: "/cuisine", label: "Écran cuisine", icon: ChefHat },
    { to: "/cuisine/comptoir", label: "Comptoir", icon: PackageCheck },
  ],
  gerant: [
    { to: "/gerant", label: "Tableau de bord", icon: LayoutDashboard },
    { to: "/gerant/rush", label: "Pilotage du rush", icon: Gauge },
    { to: "/gerant/carte", label: "Carte & ruptures", icon: BookOpen },
  ],
};

/** Coquille du restaurant : cuisine (navy, barre compacte) ou gérant (clair, barre latérale). */
export function StaffShell({ role }: { role: "cuisine" | "gerant" }) {
  const clock = useDemo((s) => s.clock);
  const kitchen = role === "cuisine";
  const { pathname } = useLocation();

  // la page entière défile côté restaurant : chaque nouvel écran repart du haut
  // accolades obligatoires : certains navigateurs font renvoyer une promesse à scrollTo
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={cn("flex min-h-dvh flex-col md:flex-row", kitchen ? "bg-navy text-surface" : "bg-bg")}>
      <aside
        className={cn(
          "flex shrink-0 gap-2 p-2 md:sticky md:top-0 md:h-dvh md:flex-col md:p-3 md:pb-20",
          kitchen ? "bg-navy-2 md:w-28 md:items-center" : "border-b border-line bg-surface md:w-64 md:border-b-0 md:border-r",
        )}
      >
        <div className={cn("hidden items-center gap-2 md:mb-4 md:flex", !kitchen && "md:px-2")}>
          <Logo />
          {!kitchen && <span className="hidden font-display text-xl uppercase md:block">Yankee Burger</span>}
        </div>
        <nav aria-label="Navigation" className="flex w-full gap-1 md:flex-col md:gap-2">
          {NAV[role].map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                cn(
                  "flex min-w-0 flex-1 flex-col items-center gap-1 rounded-2xl px-1 py-2 text-center text-[11px] font-bold leading-tight transition md:flex-none",
                  kitchen ? "md:py-3 md:text-xs" : "md:flex-row md:gap-3 md:px-3 md:py-2.5 md:text-left md:text-sm",
                  isActive
                    ? "bg-primary text-surface shadow-cta"
                    : kitchen ? "text-surface/70 hover:bg-navy-3" : "text-ink-2 hover:bg-surface-2",
                )
              }
            >
              <Icon className="size-5 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className={cn("flex items-center justify-between gap-3 border-b px-4 py-3 md:px-6", kitchen ? "border-surface/10" : "border-line")}>
          <div className="flex min-w-0 items-center gap-3">
            <Avatar name={ROLE_LABELS[role]} size="sm" className={kitchen ? "bg-navy-3" : undefined} />
            <div className="min-w-0">
              <p className="truncate text-sm">
                <span className="font-bold">{ROLE_LABELS[role]}</span>
                <span className="opacity-60"> · {kitchen ? "au passe" : "pilotage"}</span>
              </p>
              <p className="text-xs opacity-60">{DEMO_NOTICE}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <p className="hidden text-sm opacity-60 first-letter:uppercase sm:block">{fmtDayLong(clock)}</p>
            <p className="font-display text-[28px] tabular-nums leading-none">{fmtTime(clock)}</p>
            <NotificationBell role={role} />
          </div>
        </header>
        <main className="min-w-0 flex-1 p-4 pb-20 md:p-6">
          <Outlet />
        </main>
      </div>

      <ToastHost className="fixed right-4 top-20 w-80 max-w-[calc(100vw-2rem)]" />
    </div>
  );
}
