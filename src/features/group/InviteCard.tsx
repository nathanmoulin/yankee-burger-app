import { QRCodeSVG } from "qrcode.react";
import { Copy } from "lucide-react";
import { useDemo, type Group } from "@/store/demo-store";
import { fmtTime } from "@/lib/utils";
import { Countdown } from "@/components/ui/Countdown";

/** Invitation posée sur l'affiche : QR code en sticker, heure limite, lien fictif à copier. */
export function InviteCard({ group }: { group: Group }) {
  const clock = useDemo((s) => s.clock);
  const pushToast = useDemo((s) => s.pushToast);
  // domaine réservé « .example » : le lien ne mène nulle part
  const link = `yankee.example/t/${group.code}`;
  const expired = new Date(clock) >= new Date(group.deadline);

  return (
    <div className="mt-4 space-y-4">
      <div className="flex items-center gap-5">
        <span className="shrink-0 -rotate-3 rounded-client-sm bg-cream p-2.5 text-navy shadow-client-sticker">
          <QRCodeSVG value={link} className="size-28" level="M" marginSize={0} fgColor="currentColor" bgColor="transparent" title={`QR code de la Tournée ${group.code}`} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold leading-snug">Scanne pour ajouter ton burger</p>
          <p className="mt-2 text-xs text-cream-muted">Heure limite</p>
          <p className="font-display text-display-xs tabular-nums text-accent">{fmtTime(group.deadline)}</p>
          {expired ? (
            <p className="text-xs font-bold text-accent">Heure passée : valide dès que possible</p>
          ) : (
            <p className="text-xs text-cream-muted">
              encore <Countdown until={group.deadline} className="font-bold text-cream" />
            </p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-full bg-navy-2 p-1 pl-4">
        <span className="min-w-0 flex-1 truncate text-sm font-medium">{link}</span>
        <button
          type="button"
          onClick={() => pushToast({ tone: "info", title: "Simulé dans la démo", body: "Le lien de la Tournée serait copié, prêt à coller dans la conversation." })}
          className="flex h-touch shrink-0 cursor-pointer items-center gap-2 rounded-full bg-cream px-4 text-sm font-bold text-navy transition-transform duration-(--duration-press) active:scale-97"
        >
          <Copy aria-hidden="true" className="size-4" /> Copier
        </button>
      </div>
    </div>
  );
}
