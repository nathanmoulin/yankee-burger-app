import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell } from "lucide-react";
import { useShallow } from "zustand/react/shallow";
import { useDemo } from "@/store/demo-store";
import type { Role } from "@/data/meta";
import { cn, fmtTime } from "@/lib/utils";
import { Modal, Sheet } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";

/** Cloche des notifications d'un rôle : pastille de non-lues, liste, clic → écran concerné. */
export function NotificationBell({ role, className }: { role: Role; className?: string }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const items = useDemo(useShallow((s) => s.notifications.filter((n) => n.audience === role)));
  const markRead = useDemo((s) => s.markNotificationsRead);
  const unread = items.filter((n) => !n.read).length;

  const close = useCallback(() => {
    setOpen(false);
    markRead(role);
  }, [markRead, role]);

  const Panel = role === "client" ? Sheet : Modal;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={unread ? `Notifications : ${unread} non lues` : "Notifications"}
        className={cn("relative grid size-9 cursor-pointer place-items-center rounded-full", className)}
      >
        <Bell className="size-5" />
        {unread > 0 && (
          <span className="absolute right-0 top-0 grid size-4 place-items-center rounded-full bg-primary text-[10px] font-bold text-surface">{unread}</span>
        )}
      </button>
      <Panel open={open} onClose={close} title="Notifications">
        {items.length === 0 ? (
          <EmptyState emoji="🔔" title="Rien de neuf" text="Les nouvelles de ta commande arriveront ici." />
        ) : (
          <ul className="space-y-2">
            {items.map((n) => (
              <li key={n.id}>
                <button
                  type="button"
                  onClick={() => {
                    close();
                    if (n.to) navigate(n.to);
                  }}
                  className={cn(
                    "w-full cursor-pointer rounded-2xl border p-3 text-left text-ink",
                    n.read ? "border-line bg-surface" : "border-accent bg-accent-50",
                  )}
                >
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold">{n.title}</span>
                    <span className="shrink-0 text-xs text-ink-3">{fmtTime(n.at)}</span>
                  </span>
                  <span className="block text-sm text-ink-2">{n.body}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </>
  );
}
