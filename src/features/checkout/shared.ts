/** Constantes et petites aides propres au tunnel retrait / paiement / suivi. */
import type { Payment } from "@/data/orders";
import type { SlotState } from "@/store/demo-store";

/** Unique adresse enregistrée d'Inès : même libellé que la valeur par défaut de `placeOrder`. */
export { SAVED_ADDRESS } from "@/data/customers";

/** Durée d'un créneau. */
export const SLOT_MINUTES = 15;

/** « J'arrive dans ~5 min ». */
export const ARRIVAL_MINUTES = 5;

export const PAYMENT_LABELS: Record<Payment, string> = {
  cb: "Carte bancaire",
  applepay: "Apple Pay",
  titre_resto: "Titres-resto",
  sur_place: "Payer sur place",
};

export const addMinutes = (iso: string, minutes: number) => new Date(new Date(iso).getTime() + minutes * 60_000).toISOString();

export const isBookable = (state: SlotState) => state === "libre" || state === "presque";
