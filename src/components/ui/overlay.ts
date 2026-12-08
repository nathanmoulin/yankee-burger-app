import { createContext } from "react";

/**
 * Élément dans lequel s'affichent Modal / Sheet / ToastHost.
 * `PhoneFrame` fournit son écran : les superpositions du client restent dans le téléphone.
 * Sans fournisseur (cuisine, gérant) : `document.body`.
 */
export const OverlayContext = createContext<HTMLElement | null>(null);
