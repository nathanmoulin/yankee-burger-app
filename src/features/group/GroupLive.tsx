import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { cartTotal, useDemo, type Group } from "@/store/demo-store";
import { GROUP_FRIENDS } from "@/data/customers";
import { slotLabel } from "@/data/orders";
import { cn, fmtEuro, initials } from "@/lib/utils";
import { itemCount, itemsLabel } from "@/lib/order";
import { ClientScreen } from "@/components/ClientScreen";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { PillBar } from "@/features/menu/PillBar";
import { InviteCard } from "./InviteCard";
import { MemberStop, Stop, Trail } from "./MemberStop";
import { Poster } from "./Poster";

type Dialog = "annuler" | "valider" | null;

/** Tournée en cours (ouverte) ou figée (validée). */
export function GroupLive({ group }: { group: Group }) {
  const navigate = useNavigate();
  const reduced = useReducedMotion();
  const cart = useDemo((s) => s.cart);
  const slot = useDemo((s) => s.slots.find((x) => x.id === s.checkout.slotId));
  const { joinNextFriend, validateGroup, cancelGroup, reorderUsual, pushToast } = useDemo.getState();
  const [dialog, setDialog] = useState<Dialog>(null);

  const open = group.status === "ouverte";
  const friend = open ? GROUP_FRIENDS[group.nextFriend] : undefined;
  const linesOf = (name: string) => cart.filter((l) => (l.owner ?? group.organizerName) === name);
  const empty = cart.length === 0;
  const total = cartTotal(cart);

  // à chaque arrivée, on fait défiler jusqu'au nouveau membre
  const anchor = useRef<HTMLDivElement>(null);
  const size = useRef(group.members.length);
  useEffect(() => {
    if (group.members.length > size.current) anchor.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
    size.current = group.members.length;
  }, [group.members.length, reduced]);

  const simulateJoin = () => {
    if (friend && joinNextFriend()) pushToast({ tone: "success", title: `${friend.name} a rejoint la Tournée`, body: friend.pick.note });
  };

  const validate = () => {
    setDialog(null);
    validateGroup();
    navigate("/creneau");
  };

  const cancel = () => {
    setDialog(null);
    cancelGroup();
    pushToast({ tone: "info", title: "Tournée annulée", body: "Tes articles restent dans ton panier." });
  };

  const footer = (
    <div className="space-y-2">
      <div className="flex items-end justify-between gap-3">
        <span className="pb-1 text-sm text-ink-2">Total de la Tournée · {itemsLabel(itemCount(cart))}</span>
        <span className="shrink-0 font-display text-display-xs tabular-nums text-navy">{fmtEuro(total)}</span>
      </div>
      {empty && <p className="text-xs font-bold text-warning-ink">Panier vide : ajoute au moins un article pour {open ? "valider" : "continuer"}.</p>}
      {open ? (
        <PillBar disabled={empty} onClick={() => (friend ? setDialog("valider") : validate())}>Valider la Tournée</PillBar>
      ) : (
        <PillBar disabled={empty} onClick={() => navigate("/creneau")}>{slot ? `Voir le créneau · ${slotLabel(slot)}` : "Choisir le créneau"}</PillBar>
      )}
    </div>
  );

  return (
    <ClientScreen footer={footer} footerClassName="border-0 bg-bg px-5 pt-2" bodyClassName="p-0">
      <Poster word="Potes" className="pb-10 pt-2">
        <div className="flex items-center justify-between gap-3">
          <h1 className="font-display text-display-xs uppercase">La Tournée</h1>
          <span className={cn("shrink-0 rotate-3 rounded-full px-3 py-1 text-sm font-bold shadow-client-sticker", open ? "bg-accent text-navy" : "bg-cream text-success-ink")}>
            {open ? "Ouverte" : "Validée"}
          </span>
        </div>
        {open ? (
          <InviteCard group={group} />
        ) : (
          <div className="mt-3">
            <p className="font-display text-title uppercase text-accent">Tournée {group.code} figée</p>
            <p className="mt-1 text-sm text-cream-muted">Plus personne ne rejoint. Une commande, un créneau, un paiement : à toi de jouer.</p>
          </div>
        )}
      </Poster>

      <div className="relative z-10 -mt-6 rounded-t-client-lg bg-bg px-5 pb-5 pt-5">
        <section aria-labelledby="crew-title">
          <h2 id="crew-title" className="mb-3 text-base font-bold">La bande · {group.members.length}</h2>
          <ol>
            <AnimatePresence initial={false}>
              {group.members.map((m, i) => {
                const organizer = m.name === group.organizerName;
                const lines = linesOf(m.name);
                return (
                  <motion.li
                    key={m.name}
                    initial={reduced ? false : { opacity: 0, y: 24, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  >
                    {i > 0 && <Trail from={i - 1} />}
                    <MemberStop index={i} name={m.name} organizer={organizer} lines={lines}>
                      {organizer && lines.length === 0 && open && (
                        <div className="mt-2">
                          <p className="text-sm font-bold">Ton burger manque à l'appel</p>
                          <p className="text-xs text-ink-2">Choisis-le sur la carte, il rejoint le panier commun.</p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            <Button variant="navy" onClick={() => navigate("/carte")}>Ajouter mon burger</Button>
                            <Button variant="ghost" onClick={reorderUsual}>Mon habituel</Button>
                          </div>
                        </div>
                      )}
                      {organizer && lines.length > 0 && open && (
                        <button type="button" onClick={() => navigate("/carte")} className="flex min-h-touch cursor-pointer items-center gap-1 text-sm font-bold text-primary-600">
                          <Plus aria-hidden="true" className="size-4" /> Ajouter autre chose
                        </button>
                      )}
                      {lines.length === 0 && !(organizer && open) && <p className="mt-1 text-xs text-ink-2">Rien dans le panier.</p>}
                    </MemberStop>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ol>

          {/* l'ami qui compose : la prochaine étape du trajet */}
          {friend && (
            <>
              <Trail from={group.members.length - 1} />
              <Stop index={group.members.length} waiting sticker={<span className="font-display text-title">{initials(friend.name)}</span>}>
                <p className="pt-1 text-base font-bold text-ink-2" aria-live="polite">
                  {friend.name} compose
                  <Dots still={!!reduced} />
                </p>
                <button
                  type="button"
                  onClick={simulateJoin}
                  className="mt-1 min-h-touch cursor-pointer rounded-full border border-line px-4 text-sm font-bold text-navy transition-transform duration-(--duration-press) hover:border-navy active:scale-97"
                >
                  Simuler : {friend.name} rejoint
                </button>
              </Stop>
            </>
          )}
          {open && !friend && <p className="mt-4 text-base font-bold text-success-ink">Toute la bande est là !</p>}
          <div ref={anchor} />
        </section>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
          <Button variant="ghost" disabled={empty} onClick={() => navigate("/panier")}>Voir le panier</Button>
          <button type="button" onClick={() => setDialog("annuler")} className="min-h-touch cursor-pointer px-2 text-sm font-bold text-danger-ink underline underline-offset-4">
            Annuler la Tournée
          </button>
        </div>
      </div>

      <Modal open={dialog === "annuler"} onClose={() => setDialog(null)} title="Annuler la Tournée ?">
        <p className="text-sm text-ink-2">Les burgers de tes amis sortent du panier. Les tiens restent.</p>
        <div className="mt-4 flex flex-col gap-2">
          <Button onClick={cancel}>Oui, annuler la Tournée</Button>
          <Button variant="ghost" onClick={() => setDialog(null)}>
            Garder la Tournée
          </Button>
        </div>
      </Modal>

      <Modal open={dialog === "valider"} onClose={() => setDialog(null)} title="Valider maintenant ?">
        <p className="text-sm text-ink-2">
          {friend?.name ?? "Un ami"} compose encore. Une fois la Tournée validée, plus personne ne peut la rejoindre.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <Button onClick={validate}>Valider sans attendre</Button>
          <Button variant="ghost" onClick={() => setDialog(null)}>
            Attendre encore
          </Button>
        </div>
      </Modal>
    </ClientScreen>
  );
}

/** Points de suspension animés de « Léo compose… ». */
function Dots({ still }: { still: boolean }) {
  if (still) return <span>…</span>;
  return (
    <span aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <motion.span key={i} animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}>
          .
        </motion.span>
      ))}
    </span>
  );
}
