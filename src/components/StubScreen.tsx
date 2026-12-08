import type { ReactNode } from "react";
import { ClientScreen } from "@/components/ClientScreen";
import { StaffPage } from "@/components/StaffPage";
import { Badge } from "@/components/ui/Badge";

/** Écran provisoire d'un lot pas encore construit : montre ce qui est attendu. */
export function StubScreen({ title, lot, items, staff, back, children }: {
  title: string;
  lot: string;
  items: string[];
  staff?: boolean;
  back?: boolean;
  children?: ReactNode;
}) {
  const body = (
    <div className="space-y-4">
      {children}
      <div className="rounded-card border-2 border-dashed border-line bg-surface p-4 text-ink">
        <Badge tone="accent">À construire · {lot}</Badge>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink-2">
          {items.map((i) => <li key={i}>{i}</li>)}
        </ul>
      </div>
    </div>
  );

  return staff ? (
    <StaffPage title={title}>{body}</StaffPage>
  ) : (
    <ClientScreen title={title} back={back}>{body}</ClientScreen>
  );
}
