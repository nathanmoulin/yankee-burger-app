/**
 * Photos du restaurant, extraites de la maquette du site (references/00-maquette-site-yankee.html).
 * Fichiers locaux, aucune requête distante.
 *
 * Une photo n'est posée sur un produit que si la maquette le nomme (Yankee, frites maison).
 * Les deux autres burgers ne sont pas identifiés : ils illustrent leur catégorie.
 */
import burgerBoeuf from "@/assets/photos/burger-boeuf.jpg";
import burgerPoulet from "@/assets/photos/burger-poulet.jpg";
import frites from "@/assets/photos/frites.jpg";
import yankee from "@/assets/photos/yankee.jpg";
import type { CategoryId } from "./menu";

export interface Photo {
  src: string;
  /** Recadrage en vignette : agrandissement et point visé, pour couper la marge du fond */
  zoom: number;
  focus: string;
}

export const PRODUCT_PHOTOS: Partial<Record<string, Photo>> = {
  yankee: { src: yankee, zoom: 1.4, focus: "48% 56%" },
  frites: { src: frites, zoom: 1.1, focus: "50% 58%" },
};

export const CATEGORY_PHOTOS: Partial<Record<CategoryId, Photo>> = {
  boeuf: { src: burgerBoeuf, zoom: 1.1, focus: "50% 56%" },
  chicken: { src: burgerPoulet, zoom: 1, focus: "50% 52%" },
  texmex: { src: frites, zoom: 1, focus: "50% 58%" },
};
