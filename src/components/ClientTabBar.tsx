import { NavLink } from "react-router-dom";
import { Home, Star, User, Users, UtensilsCrossed } from "lucide-react";
import { useDemo } from "@/store/demo-store";
import { cn } from "@/lib/utils";

const TABS = [
  { to: "/", label: "Accueil", icon: Home },
  { to: "/carte", label: "Carte", icon: UtensilsCrossed },
  { to: "/tournee", label: "Tournée", icon: Users },
  { to: "/stars", label: "Stars", icon: Star },
  { to: "/compte", label: "Compte", icon: User },
];

export function ClientTabBar() {
  const groupSize = useDemo((s) => s.group?.members.length ?? 0);
  const celebrating = useDemo((s) => s.celebration !== null);

  return (
    <nav aria-label="Navigation" className="flex shrink-0 border-t border-line bg-surface px-1 pb-[max(env(safe-area-inset-bottom),6px)] pt-1.5">
      {TABS.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          className={({ isActive }) => cn("relative flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-1 text-[11px] font-bold", isActive ? "text-primary" : "text-ink-3")}
        >
          <Icon className="size-5" />
          {label}
          {to === "/tournee" && groupSize > 0 && (
            <span className="absolute right-3 top-0 grid size-4 place-items-center rounded-full bg-primary text-[10px] text-surface">{groupSize}</span>
          )}
          {to === "/stars" && celebrating && <span className="absolute right-5 top-0 size-2.5 rounded-full bg-accent motion-safe:animate-ping" />}
        </NavLink>
      ))}
    </nav>
  );
}
