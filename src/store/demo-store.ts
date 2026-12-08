import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEMO_NOW, ROLES, type Role } from "@/data/meta";
import { uid } from "@/lib/utils";
import { PRODUCTS, productById, unitPrice } from "@/data/menu";
import { CUSTOMERS, GROUP_FRIENDS, ME_ID, SAVED_ADDRESS, type Customer } from "@/data/customers";
import { REWARDS, starsFor, tierFor, type TierId } from "@/data/loyalty";
import {
  NEXT_ORDER_NUMBER,
  ORDERS,
  SETTINGS,
  SLOTS,
  type Fulfillment,
  type Order,
  type OrderLine,
  type Payment,
  type Settings,
  type Slot,
} from "@/data/orders";

/**
 * Store unique de la démo. Tout est local (localStorage) : aucune requête réseau.
 *
 * Règles :
 *  - un seul store ; les écrans lisent l'état ICI et appellent les actions ;
 *  - toute donnée qui peut changer pendant la démo est copiée depuis src/data/* dans `initialState()`
 *    puis modifiée par des actions ;
 *  - `resetDemo()` remet exactement l'état initial.
 *
 * ⚠️ zustand v5 : un sélecteur qui renvoie un NOUVEAU tableau/objet doit passer par useShallow,
 * sinon boucle de rendu infinie :
 *   const lines = useDemo(useShallow((s) => s.orders.filter((o) => o.status === "prete")));
 */

export interface Toast {
  id: string;
  title: string;
  body?: string;
  tone: "success" | "info" | "warning";
}

export interface AppNotification {
  id: string;
  /** Rôle qui voit la notification */
  audience: Role;
  title: string;
  body: string;
  at: string;
  read: boolean;
  /** Route cible au clic */
  to?: string;
}

/** La Tournée (F6) : commande de groupe en cours de constitution. */
export interface GroupMember {
  name: string;
  status: "compose" | "pret";
}
export interface Group {
  id: string;
  code: string;
  organizerName: string;
  members: GroupMember[];
  /** index du prochain ami simulé dans GROUP_FRIENDS */
  nextFriend: number;
  status: "ouverte" | "validee";
  /** heure limite pour composer */
  deadline: string;
}

export interface Checkout {
  fulfillment: Fulfillment;
  slotId: string | null;
  deliveryAddress: string;
}

/** Déclenche l'animation des étoiles (moment « wow ») sur l'écran Stars. */
export interface Celebration {
  orderId: string;
  starsBefore: number;
  starsAfter: number;
  tierBefore: TierId;
  tierAfter: TierId;
  /** récompense débloquée (coût franchi) */
  unlockedRewardId?: string;
}

export type NewLine = Omit<OrderLine, "id" | "unitPrice">;

interface DemoState {
  // --- Session ---
  role: Role;
  onboarded: boolean;
  /** Horloge de démo : quasi figée, avance de quelques secondes à chaque action pour ordonner les nouveautés */
  clock: string;
  notifications: AppNotification[];
  toasts: Toast[];

  setRole: (role: Role) => void;
  completeOnboarding: () => void;
  logout: () => void;
  notify: (n: Omit<AppNotification, "id" | "at" | "read">) => void;
  markNotificationsRead: (role: Role) => void;
  pushToast: (t: Omit<Toast, "id">) => void;
  dismissToast: (id: string) => void;
  resetDemo: () => void;

  // --- SLICE:state (données vivantes du domaine) ---
  availability: Record<string, boolean>;
  slots: Slot[];
  orders: Order[];
  customers: Customer[];
  settings: Settings;
  cart: OrderLine[];
  checkout: Checkout;
  group: Group | null;
  nextOrderNumber: number;
  celebration: Celebration | null;
  /** id de la dernière commande passée par Inès (pour l'écran Suivi) */
  lastOrderId: string | null;

  // --- SLICE:actions (actions du domaine) ---
  // Client · panier (F1, F7)
  addToCart: (line: NewLine) => void;
  updateCartQty: (lineId: string, qty: number) => void;
  removeCartLine: (lineId: string) => void;
  clearCart: () => void;
  reorderUsual: () => void;
  applyReward: (rewardId: string) => boolean;
  // Client · Tournée (F6)
  startGroup: () => void;
  joinNextFriend: () => boolean;
  validateGroup: () => void;
  cancelGroup: () => void;
  // Client · retrait, paiement, suivi (F2, F3, F8, F9)
  setFulfillment: (mode: Fulfillment) => void;
  setDeliveryAddress: (address: string) => void;
  chooseSlot: (slotId: string) => void;
  placeOrder: (payment: Payment) => string | null;
  arriveSoon: (orderId: string) => void;
  // Cuisine (F10)
  advanceOrder: (orderId: string) => void;
  handOver: (orderId: string) => void;
  // Client · fidélité (F5)
  ackCelebration: () => void;
  // Gérant (F11, F15)
  setPause: (minutes: number | null) => void;
  setSlotCapacity: (slotId: string, capacity: number) => void;
  setProductAvailability: (productId: string, available: boolean) => void;
  toggleDelivery: () => void;
  // Démo
  /** étape du scénario affichée par le panneau Démo (0 : pas commencé) */
  demoStep: number;
  setDemoStep: (n: number) => void;
  /** Avance l'horloge et lance automatiquement les commandes programmées proches de leur créneau */
  advanceClock: (minutes: number) => void;
}

/** 5 secondes par action : les 20 étapes tiennent dans la même minute, les durées annoncées restent justes. */
export const nextTick = (iso: string) => new Date(new Date(iso).getTime() + 5_000).toISOString();
const addMinutes = (iso: string, m: number) => new Date(new Date(iso).getTime() + m * 60_000).toISOString();
const round2 = (n: number) => Math.round(n * 100) / 100;

/** Une Tournée validée fige le panier : on refuse et on explique. */
const refusedWhenFrozen = (s: Pick<DemoState, "group" | "pushToast">) => {
  if (s.group?.status !== "validee") return false;
  s.pushToast({ tone: "warning", title: "Tournée déjà validée", body: "La commande est figée : choisis le créneau depuis le panier." });
  return true;
};

const initialState = () => ({
  role: ROLES[0] as Role,
  onboarded: false,
  clock: DEMO_NOW,
  notifications: [
    {
      id: "n-seed-1", audience: "gerant" as Role, title: "Rupture : Chicken Club",
      body: "Plus de chèvre frais depuis 11:50. Le produit est masqué dans l'app.", at: "2026-12-08T11:50:00+01:00", read: false, to: "/gerant/carte",
    },
    {
      id: "n-seed-2", audience: "cuisine" as Role, title: "Y-45 prête depuis 12:08",
      body: "Sarah L. n'est pas encore passée.", at: "2026-12-08T12:18:00+01:00", read: false, to: "/cuisine/comptoir",
    },
  ] as AppNotification[],
  toasts: [] as Toast[],
  // --- SLICE:initial (copie structuredClone des données de src/data) ---
  availability: Object.fromEntries(PRODUCTS.map((p) => [p.id, p.available])) as Record<string, boolean>,
  slots: structuredClone(SLOTS),
  orders: structuredClone(ORDERS),
  customers: structuredClone(CUSTOMERS),
  settings: structuredClone(SETTINGS),
  cart: [] as OrderLine[],
  checkout: { fulfillment: "retrait", slotId: null, deliveryAddress: "" } as Checkout,
  group: null as Group | null,
  nextOrderNumber: NEXT_ORDER_NUMBER,
  celebration: null as Celebration | null,
  lastOrderId: null as string | null,
  demoStep: 0,
});

// ---------- sélecteurs purs (à utiliser avec useShallow s'ils renvoient un tableau) ----------

export const cartTotal = (lines: OrderLine[]) => round2(lines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0));

export const selectMe = (s: Pick<DemoState, "customers">) => s.customers.find((c) => c.id === ME_ID)!;

/** Premier départ possible : 10 min de préparation après l'horloge, et après la pause éventuelle. */
export const earliestStart = (s: Pick<DemoState, "clock" | "settings">) => {
  const prep = addMinutes(s.clock, 10);
  const pause = s.settings.pausedUntil;
  return pause && pause > prep ? pause : prep;
};

export type SlotState = "passe" | "complet" | "presque" | "libre" | "pause";

export function slotState(slot: Slot, s: Pick<DemoState, "clock" | "settings">): SlotState {
  const left = slot.capacity - slot.booked;
  if (new Date(slot.start) <= new Date(s.clock)) return "passe";
  // créneau à venir : « Complet » prime sur « trop tard pour préparer » (à 12:20, 12:30 affiche Complet)
  if (left <= 0) return "complet";
  if (new Date(slot.start) <= new Date(addMinutes(s.clock, 10))) return "passe";
  if (s.settings.pausedUntil && new Date(slot.start) < new Date(s.settings.pausedUntil)) return "pause";
  if (left <= 2) return "presque";
  return "libre";
}

/** Pause cuisine en cours à l'heure de la démo. */
export const isPaused = (s: Pick<DemoState, "clock" | "settings">) =>
  !!s.settings.pausedUntil && new Date(s.settings.pausedUntil) > new Date(s.clock);

export const DELIVERY_FEE_LABEL = (fee: number) => `${fee.toFixed(2).replace(".", ",")} €`;

export const useDemo = create<DemoState>()(
  persist(
    (set, get) => ({
      ...initialState(),

      setRole: (role) => set({ role }),
      completeOnboarding: () => set({ onboarded: true }),
      logout: () => set({ onboarded: false, role: ROLES[0] as Role }),

      notify: (n) => {
        const clock = nextTick(get().clock);
        set((s) => ({ clock, notifications: [{ ...n, id: uid("n"), at: clock, read: false }, ...s.notifications] }));
      },

      markNotificationsRead: (role) =>
        set((s) => ({ notifications: s.notifications.map((n) => (n.audience === role ? { ...n, read: true } : n)) })),

      pushToast: (t) => {
        const id = uid("t");
        set((s) => ({ toasts: [...s.toasts, { ...t, id }] }));
        setTimeout(() => get().dismissToast(id), 4000);
      },
      dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

      resetDemo: () => set(initialState()),
      setDemoStep: (demoStep) => set({ demoStep }),

      // --- SLICE:impl (implémentation des actions du domaine) ---

      addToCart: (input) => {
        const p = productById(input.productId);
        if (!p || !get().availability[p.id] || refusedWhenFrozen(get())) return;
        // pendant une Tournée, une ligne sans propriétaire est à l'organisatrice
        const owner = input.owner ?? get().group?.organizerName;
        const line: OrderLine = { ...input, owner, id: uid("l"), unitPrice: unitPrice(p, input.formula, input.double) };
        set((s) => ({ cart: [...s.cart, line] }));
      },

      updateCartQty: (lineId, qty) => {
        if (qty <= 0) return get().removeCartLine(lineId);
        if (refusedWhenFrozen(get())) return;
        // une ligne offerte reste à 1 exemplaire
        set((s) => ({ cart: s.cart.map((l) => (l.id === lineId ? { ...l, qty: l.rewardId ? 1 : qty } : l)) }));
      },

      removeCartLine: (lineId) => {
        const line = get().cart.find((l) => l.id === lineId);
        // même figée, une Tournée laisse retirer un article tombé en rupture
        if (line && get().availability[line.productId] && refusedWhenFrozen(get())) return;
        set((s) => ({ cart: s.cart.filter((l) => l.id !== lineId) }));
      },

      clearCart: () => {
        if (!refusedWhenFrozen(get())) set({ cart: [] });
      },

      reorderUsual: () => {
        const me = selectMe(get());
        if (!me.usual || refusedWhenFrozen(get())) return;
        if (!get().availability[me.usual.productId]) {
          get().pushToast({ tone: "warning", title: "Ton habituel est en rupture", body: "Jette un œil à la carte." });
          return;
        }
        get().addToCart({ productId: me.usual.productId, formula: me.usual.formula, double: false, removed: [], qty: 1, drink: "Coca-Cola zéro" });
        get().pushToast({ tone: "success", title: "Ton habituel est dans le panier", body: me.usual.label });
      },

      applyReward: (rewardId) => {
        const r = REWARDS.find((x) => x.id === rewardId);
        const me = selectMe(get());
        if (!r || me.stars < r.cost || get().cart.some((l) => l.rewardId)) return false;
        if (!get().availability[r.productId] || refusedWhenFrozen(get())) return false;
        const line: OrderLine = { id: uid("l"), productId: r.productId, formula: r.formula ?? "seul", double: false, removed: [], qty: 1, unitPrice: 0, rewardId, owner: get().group?.organizerName };
        set((s) => ({ cart: [...s.cart, line] }));
        return true;
      },

      startGroup: () => {
        if (get().group) return;
        const me = selectMe(get());
        const code = `TRN-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
        set((s) => ({
          group: {
            id: uid("g"), code, organizerName: me.firstName, status: "ouverte", nextFriend: 0,
            members: [{ name: me.firstName, status: "pret" }], deadline: addMinutes(s.clock, 10),
          },
          cart: s.cart.map((l) => ({ ...l, owner: l.owner ?? me.firstName })),
        }));
      },

      /** Simulé : l'ami suivant « rejoint » et son choix arrive dans le panier commun. */
      joinNextFriend: () => {
        const g = get().group;
        if (!g || g.status !== "ouverte") return false;
        const friend = GROUP_FRIENDS[g.nextFriend];
        if (!friend) return false;
        const p = productById(friend.pick.productId)!;
        const line: OrderLine = {
          id: uid("l"), productId: p.id, formula: friend.pick.formula, double: false, removed: friend.pick.removed,
          drink: friend.pick.drink, qty: 1, unitPrice: unitPrice(p, friend.pick.formula), owner: friend.name,
        };
        set((s) => ({
          cart: [...s.cart, line],
          group: s.group && { ...s.group, nextFriend: s.group.nextFriend + 1, members: [...s.group.members, { name: friend.name, status: "pret" }] },
          clock: nextTick(s.clock),
        }));
        return true;
      },

      validateGroup: () => set((s) => ({ group: s.group && { ...s.group, status: "validee" } })),
      cancelGroup: () => set((s) => ({ group: null, cart: s.cart.filter((l) => !l.owner || l.owner === selectMe(s).firstName) })),

      setFulfillment: (mode) => {
        if (mode === "livraison" && !get().settings.deliveryEnabled) return;
        set((s) => ({ checkout: { ...s.checkout, fulfillment: mode } }));
      },
      setDeliveryAddress: (address) => set((s) => ({ checkout: { ...s.checkout, deliveryAddress: address } })),

      chooseSlot: (slotId) => {
        const slot = get().slots.find((x) => x.id === slotId);
        if (!slot) return;
        const st = slotState(slot, get());
        if (st === "complet" || st === "passe" || st === "pause") return;
        set((s) => ({ checkout: { ...s.checkout, slotId } }));
      },

      placeOrder: (payment) => {
        const s = get();
        const me = selectMe(s);
        if (s.cart.length === 0 || !s.checkout.slotId) return null;
        if (payment === "sur_place" && me.pickupsHonored < 3) return null;
        // le créneau choisi a pu se remplir, passer ou tomber sous une pause entre-temps
        const slot = s.slots.find((x) => x.id === s.checkout.slotId);
        if (!slot || ["complet", "passe", "pause"].includes(slotState(slot, s))) return null;
        const fee = s.checkout.fulfillment === "livraison" ? s.settings.deliveryFee : 0;
        const clock = nextTick(s.clock);
        const id = uid("o");
        const code = `Y-${s.nextOrderNumber}`;
        const order: Order = {
          id, code, customerId: me.id, customerName: s.group ? `Tournée de ${me.firstName}` : `${me.firstName} H.`,
          lines: s.cart, total: round2(cartTotal(s.cart) + fee), fulfillment: s.checkout.fulfillment, slotId: s.checkout.slotId,
          payment, status: "programmee", placedAt: clock, groupId: s.group?.id,
          deliveryAddress: s.checkout.fulfillment === "livraison" ? s.checkout.deliveryAddress || SAVED_ADDRESS : undefined,
        };
        const reward = s.cart.find((l) => l.rewardId);
        const rewardCost = reward ? REWARDS.find((r) => r.id === reward.rewardId)?.cost ?? 0 : 0;
        set({
          clock,
          orders: [...s.orders, order],
          slots: s.slots.map((x) => (x.id === order.slotId ? { ...x, booked: x.booked + 1 } : x)),
          customers: s.customers.map((c) => (c.id === me.id ? { ...c, stars: c.stars - rewardCost } : c)),
          cart: [],
          group: null,
          checkout: { fulfillment: "retrait", slotId: null, deliveryAddress: "" },
          nextOrderNumber: s.nextOrderNumber + 1,
          lastOrderId: id,
        });
        const items = order.lines.reduce((n, l) => n + l.qty, 0);
        get().notify({
          audience: "cuisine", title: `Nouvelle commande ${code}`,
          body: `${order.customerName} · ${items} article${items > 1 ? "s" : ""} · retrait programmé`, to: "/cuisine",
        });
        return id;
      },

      arriveSoon: (orderId) => {
        const o = get().orders.find((x) => x.id === orderId);
        if (!o || o.status !== "programmee") return;
        const clock = nextTick(get().clock);
        set((s) => ({ clock, orders: s.orders.map((x) => (x.id === orderId ? { ...x, status: "a_lancer", arrivingAt: clock } : x)) }));
        get().notify({ audience: "cuisine", title: `${o.code} arrive dans ~5 min`, body: `${o.customerName} a appuyé sur « J'arrive » : à lancer maintenant.`, to: "/cuisine" });
        if (o.customerId === ME_ID) {
          get().pushToast({ tone: "success", title: "La cuisine lance ta commande", body: "Tes frites sortent quand tu passes la porte." });
        }
      },

      advanceOrder: (orderId) => {
        const o = get().orders.find((x) => x.id === orderId);
        if (!o) return;
        const clock = nextTick(get().clock);
        const next: Partial<Order> =
          o.status === "programmee" ? { status: "a_lancer" }
          : o.status === "a_lancer" ? { status: "en_preparation", startedAt: clock }
          : o.status === "en_preparation" ? { status: "prete", readyAt: clock }
          : o.status === "prete" && o.fulfillment === "livraison" ? { status: "en_livraison" }
          : o.status === "en_livraison" ? { status: "livree", handedAt: clock }
          : {};
        if (!next.status) return;
        set((s) => ({ clock, orders: s.orders.map((x) => (x.id === orderId ? { ...x, ...next } : x)) }));
        if (next.status === "prete" && o.customerId === ME_ID) {
          get().notify({
            audience: "client", title: `C'est prêt ! Commande ${o.code}`,
            body: o.fulfillment === "livraison" ? "Ton livreur part maintenant." : `Montre le n° ${o.code} au comptoir, pas de file.`, to: `/suivi/${o.id}`,
          });
        }
      },

      handOver: (orderId) => {
        const s = get();
        const o = s.orders.find((x) => x.id === orderId);
        if (!o || (o.status !== "prete" && o.status !== "en_livraison")) return;
        const clock = nextTick(s.clock);
        let starsEarned: number | undefined;
        let celebration: Celebration | null = s.celebration;
        let customers = s.customers;
        const c = s.customers.find((x) => x.id === o.customerId);
        if (c) {
          const tierBefore = tierFor(c.ordersCount);
          starsEarned = starsFor(o.total, tierBefore);
          const after = { ...c, stars: c.stars + starsEarned, ordersCount: c.ordersCount + 1, pickupsHonored: c.pickupsHonored + 1 };
          customers = s.customers.map((x) => (x.id === c.id ? after : x));
          if (c.id === ME_ID) {
            const unlocked = REWARDS.find((r) => c.stars < r.cost && after.stars >= r.cost);
            celebration = {
              orderId, starsBefore: c.stars, starsAfter: after.stars, tierBefore: tierBefore.id,
              tierAfter: tierFor(after.ordersCount).id, unlockedRewardId: unlocked?.id,
            };
          }
        }
        set({
          clock, customers, celebration,
          orders: s.orders.map((x) => (x.id === orderId ? { ...x, status: x.fulfillment === "livraison" ? "livree" : "retiree", handedAt: clock, starsEarned } : x)),
        });
        if (o.customerId === ME_ID) {
          get().notify({ audience: "client", title: `+${starsEarned} ★ Yankee Stars`, body: "Merci ! Ouvre ta carte pour voir ton nouveau palier.", to: "/stars" });
        }
      },

      ackCelebration: () => set({ celebration: null }),

      setPause: (minutes) => {
        const pausedUntil = minutes == null ? null : addMinutes(get().clock, minutes);
        set((s) => ({ settings: { ...s.settings, pausedUntil } }));
        get().notify({
          audience: "client",
          title: minutes == null ? "Retraits rouverts" : "Rush en cuisine",
          body: minutes == null ? "Les créneaux sont de nouveau disponibles." : `Les nouveaux retraits sont décalés de ${minutes} min. Ta commande en cours n'est pas touchée.`,
          to: "/creneau",
        });
      },

      setSlotCapacity: (slotId, capacity) =>
        set((s) => ({ slots: s.slots.map((x) => (x.id === slotId ? { ...x, capacity: Math.max(0, capacity) } : x)) })),

      setProductAvailability: (productId, available) => {
        set((s) => ({ availability: { ...s.availability, [productId]: available } }));
        const p = productById(productId);
        if (available && p) {
          get().notify({ audience: "client", title: `${p.name} est de retour`, body: "Disponible dès maintenant dans l'app.", to: `/produit/${p.id}` });
        }
      },

      toggleDelivery: () =>
        set((s) => ({
          settings: { ...s.settings, deliveryEnabled: !s.settings.deliveryEnabled },
          checkout: s.settings.deliveryEnabled ? { ...s.checkout, fulfillment: "retrait" } : s.checkout,
        })),

      advanceClock: (minutes) => {
        const s = get();
        const clock = addMinutes(s.clock, minutes);
        const lead = s.settings.autoLaunchMinutes;
        const due = s.orders.filter((o) => {
          const slot = s.slots.find((x) => x.id === o.slotId);
          return o.status === "programmee" && !!slot && new Date(slot.start) <= new Date(addMinutes(clock, lead));
        });
        const ids = new Set(due.map((o) => o.id));
        const pause = s.settings.pausedUntil;
        set({
          clock,
          orders: s.orders.map((o) => (ids.has(o.id) ? { ...o, status: "a_lancer" } : o)),
          settings: pause && new Date(pause) <= new Date(clock) ? { ...s.settings, pausedUntil: null } : s.settings,
        });
        if (due.length > 0) {
          get().notify({ audience: "cuisine", title: "Lancement automatique", body: `${due.map((o) => o.code).join(", ")} : à lancer maintenant.`, to: "/cuisine" });
        }
      },
    }),
    {
      name: "yankee-burger-app-demo-v2",
      partialize: ({ toasts, ...rest }) => rest,
    },
  ),
);
