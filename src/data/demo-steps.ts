/** Étapes du scénario de démo (miroir de docs/DEMO-SCRIPT.md), jouables depuis le panneau « ▶ Démo ». */
import type { Role } from "@/data/meta";

export interface DemoStep {
  role: Role;
  /** route de départ ; « :commande » est remplacé par la dernière commande d'Inès */
  to: string;
  action: string;
  expected: string;
}

export interface DemoAct {
  title: string;
  steps: DemoStep[];
}

export const DEMO_ACTS: DemoAct[] = [
  {
    title: "Acte 1 · Inès, sans file",
    steps: [
      { role: "client", to: "/", action: "Ouvrir l'accueil d'Inès", expected: "Prochain retrait 12:45 · Rookie 58 ★ · mon habituel" },
      { role: "client", to: "/carte", action: "Menu, filtre Épicé, puis onglet Chicken", expected: "Spicy Cancun 13,40 € · Chicken Club en rupture" },
      { role: "client", to: "/produit/spicy-cancun", action: "Composer le Spicy Cancun", expected: "Sans oignons, en menu, Coca zéro : 13,40 €" },
      { role: "client", to: "/panier", action: "« En faire une Tournée »", expected: "La Tournée se crée" },
      { role: "client", to: "/tournee", action: "Montrer le QR, « Un ami rejoint » ×3", expected: "Léo, Maya, Yanis · total 53,40 €" },
      { role: "client", to: "/tournee", action: "« Valider la Tournée »", expected: "Choix du créneau, Tournée figée" },
      { role: "client", to: "/creneau", action: "Toucher 12:30 puis 12:45", expected: "Complet, puis 2 places · livraison 2,50 €" },
      { role: "client", to: "/paiement", action: "Titres-resto, « Payer 53,40 € »", expected: "Paiement simulé · +53 ★ au retrait" },
      { role: "client", to: "/suivi/:commande", action: "Lire le suivi", expected: "Y-52 en géant · programmée pour 12:45" },
    ],
  },
  {
    title: "Acte 2 · La cuisine, au passe",
    steps: [
      { role: "cuisine", to: "/cuisine", action: "Découvrir l'écran cuisine", expected: "Y-52 programmée · Y-44 en retard +5 min" },
      { role: "client", to: "/suivi/:commande", action: "Inès appuie sur « J'arrive »", expected: "La cuisine lance la commande" },
      { role: "cuisine", to: "/cuisine", action: "Revenir en cuisine", expected: "Y-52 en tête de « À lancer »" },
      { role: "cuisine", to: "/cuisine", action: "Toucher Y-52 : Lancer, puis Prête", expected: "En préparation, puis Prêtes" },
    ],
  },
  {
    title: "Acte 3 · Le gérant pilote",
    steps: [
      { role: "gerant", to: "/gerant", action: "Lire le tableau de bord", expected: "Commissions économisées · pic de 12:30 lissé" },
      { role: "gerant", to: "/gerant/rush", action: "« Pause +30 min », 13:15 à 10 places", expected: "Pause jusqu'à 12:50 · 3/10" },
      { role: "gerant", to: "/gerant/carte", action: "Remettre le Chicken Club en vente", expected: "Interrupteur vert · Inès prévenue" },
    ],
  },
  {
    title: "Final · le « wow »",
    steps: [
      { role: "client", to: "/suivi/:commande", action: "Retour chez Inès", expected: "« Hot and ready » : montre Y-52" },
      { role: "cuisine", to: "/cuisine/comptoir", action: "L'équipe touche « Remis » sur Y-52", expected: "Y-52 quitte la liste" },
      { role: "client", to: "/stars", action: "Ouvrir les Yankee Stars", expected: "58 → 111 ★ · Rookie → Yankee" },
      { role: "client", to: "/", action: "Revenir à l'accueil", expected: "Pause, retrait 13:00, Chicken Club de retour" },
    ],
  },
];

export const DEMO_STEPS: DemoStep[] = DEMO_ACTS.flatMap((a) => a.steps);
