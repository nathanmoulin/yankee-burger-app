# Yankee Burger · l'app — Scénario de démo (10 min)

Préparation : `npm run dev` → http://localhost:5173 · fenêtre 1440 px · zoom 100 % · « ▶ Démo » (touche `D`) → Réinitialiser.
Horloge figée : mardi 8 décembre 2026, 12:20, en plein rush (elle avance de quelques secondes à chaque action). Tout est fictif.
Les 20 étapes sont cliquables dans le panneau « ▶ Démo » ; flèches ← → pour enchaîner.

Chiffres attendus : Tournée de 4 menus = 13,40 + 14,80 + 11,40 + 13,80 = **53,40 €** · Inès 58 ★ → **111 ★** · palier Rookie → **Yankee** · récompense « classique offert » (70 ★) débloquée.

## Acte 1 — Inès commande pour sa bande, sans file
| # | Rôle | Écran | Action | Résultat attendu |
|---|---|---|---|---|
| 1 | client | `/` | Ouvrir l'accueil d'Inès | Bandeau « Rush · prochain retrait 12:45 », carte Stars Rookie 58 ★ « Plus qu'1 commande avant Yankee », « Mon habituel : Spicy Cancun en menu », best-sellers en grand |
| 2 | client | `/carte` | Basculer en « Menu », filtrer « Épicé », puis retirer le filtre et toucher « Chicken » | Prix recalculés (Spicy Cancun 13,40 €) ; le Chicken Club apparaît grisé « Plus de chèvre frais » quand on retire le filtre |
| 3 | client | `/produit/spicy-cancun` | Ouvrir le Spicy Cancun, retirer « Oignons », passer en Menu, choisir Coca zéro | Le burger s'empile couche par couche ; la couche oignons quitte la pile ; le prix passe de 9,50 € à 13,40 € avec « +3,90 € frites maison + boisson » |
| 4 | client | `/panier` | Ajouter puis appuyer sur « En faire une Tournée » | Le panier montre « Spicy Cancun · Menu · SANS oignons » ; la Tournée se crée |
| 5 | client | `/tournee` | Montrer le QR et le lien, puis « ▶ Démo » → « Un ami rejoint » ×3 | Léo (Yankee), Maya (Chicken Country, « voulait un Club en rupture ») et Yanis (M4) apparaissent un par un ; total 53,40 € |
| 6 | client | `/tournee` | « Valider la Tournée » | Redirection vers le choix du créneau, Tournée figée |
| 7 | client | `/creneau` | Toucher 12:30 puis 12:45 | 12:30 refusé (« Complet »), 12:45 « 2 places » sélectionné, heure promise affichée ; l'option Livraison montre la zone 2 km et 2,50 € |
| 8 | client | `/paiement` | Choisir « Titres-resto », « Payer 53,40 € » | Bandeau « Paiement simulé », « +53 ★ au retrait » ; redirection vers le suivi de Y-52 |
| 9 | client | `/suivi/:id` | Lire le suivi | N° d'appel Y-52 en géant, « Programmée pour 12:45 », bouton « J'arrive dans ~5 min » |

## Acte 2 — En cuisine : le rush sous contrôle
| # | Rôle | Écran | Action | Résultat attendu |
|---|---|---|---|---|
| 10 | cuisine | `/cuisine` | Basculer sur la cuisine | 4 colonnes ; Y-52 en « Programmées » avec badge Tournée et « SANS oignons » en rouge ; Y-44 en retard (rouge, +5 min) ; Y-45 prête non retirée |
| 11 | client | `/suivi/:id` | Revenir chez Inès, appuyer sur « J'arrive » | Toast « La cuisine lance ta commande » ; frise en « En cuisine » |
| 12 | cuisine | `/cuisine` | Revenir en cuisine | Y-52 a sauté en tête de « À lancer », pulsation rouge ; notification « Y-52 arrive dans ~5 min » |
| 13 | cuisine | `/cuisine` | Toucher Y-52 deux fois (Lancer, puis Prête) | Le ticket passe en préparation (minuteur) puis en « Prêtes » ; notification envoyée à Inès |

## Acte 3 — Le gérant pilote son midi
| # | Rôle | Écran | Action | Résultat attendu |
|---|---|---|---|---|
| 14 | gerant | `/gerant` | Basculer sur le gérant | CA du midi, panier moyen, **commissions économisées** ; graphique : le pic de 12:30 est lissé par rapport à mardi dernier (8 contre 15) ; part des Tournées |
| 15 | gerant | `/gerant/rush` | Appuyer sur « Pause +30 min », monter 13:15 à 10 places | Bandeau « Pause jusqu'à 12:50 » ; la jauge de 13:15 passe à 3/10 |
| 16 | gerant | `/gerant/carte` | Remettre le Chicken Club en vente (« chèvre livré ») | L'interrupteur passe au vert ; notification client « Chicken Club est de retour » |

## Final — retour chez Inès : le « wow »
| # | Rôle | Écran | Action | Résultat attendu |
|---|---|---|---|---|
| 17 | client | `/suivi/:id` | Basculer sur Inès | Écran « Hot and ready » rouge plein : « Montre Y-52 au comptoir » ; bandeau pause sur l'accueil |
| 18 | cuisine | `/cuisine/comptoir` | L'équipe touche « Remis » sur Y-52 | Y-52 quitte la liste des prêtes |
| 19 | client | `/stars` | Ouvrir la carte Stars d'Inès | Les étoiles tombent : 58 → 111 ★, Rookie → **Yankee**, « Classique offert débloqué » |
| 20 | client | `/` | Revenir à l'accueil | Chicken Club disponible, prochain retrait décalé à 13:00 par la pause, carte Yankee |

## Texte d'accompagnement (oral)
- Ouverture : « Un mardi à 12:20, chez vous, c'est ça : la file, le téléphone et Uber qui prend 30 %. Voici le même midi avec votre app. »
- Acte 1 : « Inès ne fait pas la queue. Elle compose, ses amis ajoutent leur burger depuis leur téléphone, et le créneau de 12:30 est plein : l'app l'envoie à 12:45 au lieu de surcharger votre cuisine. »
- Acte 2 : « La cuisine ne lance rien trop tôt. Quand Inès appuie sur J'arrive, la commande passe en tête : les frites sortent quand elle passe la porte. »
- Acte 3 : « Vous voyez combien vous n'avez pas donné aux plateformes, vous mettez la cuisine en pause en un geste, et une rupture se gère sans appeler personne. »
- Final : « Et Inès a une raison de revenir chez vous, pas sur Uber : ses étoiles n'existent qu'en direct. »

## Plan B
`npm run build && npm run preview` · si l'état est incohérent : « ▶ Démo » → Réinitialiser la démo.
