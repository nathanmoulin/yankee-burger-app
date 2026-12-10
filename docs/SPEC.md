# Yankee Burger · l'app — Spec du prototype

> Spec courte : tout ce que la démo contient. Source de vérité des écrans, lots, données, actions.
> Horloge figée : `DEMO_NOW = mardi 8 décembre 2026, 12:20` (en plein rush du midi).

## 1. Rôles
| Id | Persona | Accueil | Affichage | Navigation |
|---|---|---|---|---|
| `client` | Inès Haddad, étudiante, cliente Rookie (4 commandes, 58 ★) | `/` | **cadre de téléphone 390 × 844** centré sur desktop, plein écran sur mobile | pilule flottante : Accueil · Carte · Tournée · Stars ; bouton Panier détaché ; « Mon compte » par l'avatar de l'Accueil |
| `cuisine` | Cuisine, au passe | `/cuisine` | plein écran façon tablette paysage, fond navy | barre latérale compacte : Écran cuisine · Comptoir |
| `gerant` | Gérant, patron | `/gerant` | desktop, barre latérale claire | Tableau de bord · Pilotage du rush · Carte & ruptures |

Bascule de rôle : panneau « ▶ Démo » (touche `D`), pas de connexion. La garde par rôle redirige vers l'accueil du rôle si la route ne lui appartient pas.

## 2. Écrans
| Route | Écran | Rôle | Lot | Contenu | États limites | Actions |
|---|---|---|---|---|---|---|
| `/` | Accueil client | client | L-A | en-tête « Salut Inès » + n° tél resto ; bandeau d'état (rush : « Prochain retrait 12:45 » / pause / fermé) ; carte Stars miniature (palier, barre vers le palier suivant : « Plus qu'1 commande avant Yankee ») ; « Mon habituel » (F7) ; best-sellers en grand (typo Anton géante derrière l'emoji) ; catégories ; bouton « Lancer une Tournée » | pause active (bandeau warning), produit de retour (notif), panier non vide (barre flottante) | ouvrir produit, `reorderUsual`, aller à `/tournee`, `/stars`, `/carte` |
| `/carte` | Carte | client | L-A | onglets catégories (6) avec compteurs ; bascule Seul / Menu (prix recalculés) ; filtres Épicé · Végé · Best-seller (F16) ; cartes produit (emoji, nom en Anton, prix, tags) | **Chicken Club en rupture** (grisé, raison, non cliquable), catégorie filtrée vide (« Aucun produit ») | ouvrir produit ; ajout direct pour les produits à prix fixe |
| `/produit/:id` | Composer (F1) | client | L-A | **burger qui s'empile couche par couche** (animation à l'ouverture, `BurgerStack`) ; titre géant en contour derrière ; liste des couches retirables (chips « SANS … ») ; Seul / Menu avec upsell « +3,90 € frites maison + boisson » ; boisson si Menu ; Simple / Double (Spicy Cancun) ; quantité ; bouton « Ajouter · 13,40 € » | produit sans couches (sides, desserts, menus doublés : fiche simple) ; produit en rupture (bouton désactivé + raison) ; id inconnu → 404 | `addToCart`, retirer/remettre une couche (la couche quitte/rejoint la pile) |
| `/panier` | Panier | client | L-A | lignes avec modifs (« SANS oignons ») et propriétaire si Tournée ; quantités ; récompense Stars applicable (F5) ; sous-total ; « Commander pour moi » (→ `/creneau`) et « En faire une Tournée » (→ `/tournee`) | panier vide (état vide + CTA carte) ; récompense pas assez d'étoiles (verrouillée avec « encore 12 ★ ») | `updateCartQty`, `removeCartLine`, `applyReward`, `startGroup` |
| `/creneau` | Retrait ou livraison (F2, F8) | client | L-B | bascule Retrait / Livraison ; **grille des créneaux de 15 min** (11:30–14:00) avec états ; heure promise ; si livraison : adresse, zone 2 km, frais 2,50 € | **12:30 complet**, **12:45 « 2 places »**, créneaux passés grisés, **pause** (créneaux masqués + bandeau), livraison désactivée par le gérant (option grisée « indisponible aujourd'hui ») | `setFulfillment`, `chooseSlot`, `setDeliveryAddress` |
| `/paiement` | Paiement (F9) | client | L-B | récap (créneau, articles, total, frais) ; moyens : CB, Apple Pay, **titres-resto**, « Payer sur place » ; Stars qui seront gagnées ; bandeau « Paiement simulé » ; bouton « Payer 53,40 € » | « sur place » verrouillé si < 3 retraits honorés (Inès en a 4 : autorisé) ; aucun créneau choisi → retour `/creneau` | `placeOrder` → `/suivi/:id` |
| `/suivi/:id` | Suivi de commande (F3, F4) | client | L-B | n° d'appel géant (Y-52) ; frise Programmée → En cuisine → Prête ; heure promise ; **bouton « J'arrive dans ~5 min »** ; texte « tes frites sortent quand tu passes la porte » ; si prête : écran « Hot and ready » ; si livraison : carte SVG stylisée + trajet | programmée (bouton J'arrive actif), à lancer / en préparation (minuteur), prête (plein écran rouge), retirée (lien vers Stars), livraison en cours | `arriveSoon` |
| `/stars` | Yankee Stars (F5) | client | L-C | carte de fidélité navy (étoiles, palier, solde) ; **animation des étoiles quand `celebration` existe** (compteur qui monte, passage Rookie → Yankee, récompense débloquée) ; paliers et avantages ; récompenses échangeables ; historique des gains | Rookie (départ), célébration en cours, récompense déjà dans le panier | `ackCelebration`, `applyReward` (→ panier) |
| `/tournee` | La Tournée (F6) | client | L-C | création (si pas de groupe) ; QR code + lien copiable + heure limite ; liste des membres qui rejoignent avec leur burger ; total par personne et total ; « Valider la Tournée » → `/creneau` | aucun groupe (écran d'explication + CTA), ami en train de composer (« Léo compose… »), ami qui voulait un produit en rupture (note), panier vide | `startGroup`, `joinNextFriend` (simulé, aussi depuis le panneau Démo), `validateGroup`, `cancelGroup`, copier le lien (toast « Simulé ») |
| `/compte` | Mon compte | client | L-C | profil Inès ; commandes passées (dont la commande du jour) ; mon habituel ; adresse de livraison enregistrée ; n° du resto | aucune commande passée dans la session (liste semée), commande en cours en tête | ouvrir le suivi ; `reorderUsual` ; « Se déconnecter » (toast Simulé) |
| `/cuisine` | Écran cuisine (F10) | cuisine | L-D | 4 colonnes Programmées · **À lancer** · En préparation · Prêtes ; tickets triés par heure de retrait ; minuteur ; modifs en rouge (« SANS oignons ») ; badge Tournée / Livraison / Titre-resto ; compteur de charge du créneau ; un tap = étape suivante | **Y-44 en retard** (rouge, « +5 min »), **Y-45 prête non retirée 12 min**, nouvelle commande (flash), arrivée « J'arrive » (ticket qui saute en tête, pulsation) | `advanceOrder` |
| `/cuisine/comptoir` | Comptoir & livraisons | cuisine | L-D | n° d'appel prêts en très grand ; « Remis » ; livraisons à partir (adresse, départ) | aucune commande prête (état vide), commande prête depuis longtemps | `handOver`, `advanceOrder` (livraison) |
| `/gerant` | Tableau de bord (F12) | gerant | L-D | KPI : CA du midi, commandes, panier moyen, **commissions économisées** (CA × 30 % − 1,5 % de frais) ; graphique commandes par créneau aujourd'hui vs mardi dernier (rush lissé) ; top 5 produits ; clients par palier ; part des Tournées | avant 11:30 (vide), comparaison semaine précédente | liens vers rush et carte ; « Exporter » (toast Simulé) |
| `/gerant/rush` | Pilotage du rush (F11) | gerant | L-D | grille des créneaux avec jauge réservé / capacité ; +/− capacité ; **Pause +15 min / +30 min / Reprendre** ; livraison on/off ; charge cuisine en direct | créneau plein, pause active (compte à rebours), capacité à 0 (fermé) | `setSlotCapacity`, `setPause`, `toggleDelivery` |
| `/gerant/carte` | Carte & ruptures (F15) | gerant | L-D | liste des produits par catégorie ; interrupteur disponible / rupture ; raison ; prix (lecture seule, modification = toast Simulé) | **Chicken Club en rupture** au départ | `setProductAvailability` |
| `*` | 404 | tous | socle | message + retour à l'accueil du rôle | — | navigation |

## 3. Lots (construction en parallèle)
| Lot | Domaine / dossier | Écrans | Dépend de |
|---|---|---|---|
| L-A | `src/features/menu/` | Accueil, Carte, Composer, Panier | socle (`BurgerStack`, `ProductCard`, `StarsCard`) |
| L-B | `src/features/checkout/` | Retrait ou livraison, Paiement, Suivi | socle (`SlotPill`, `OrderTimeline`) |
| L-C | `src/features/loyalty/`, `src/features/group/`, `src/features/account/` | Yankee Stars, La Tournée, Mon compte | socle (`StarsCard`) |
| L-D | `src/features/kitchen/`, `src/features/admin/` | Écran cuisine, Comptoir, Tableau de bord, Pilotage du rush, Carte & ruptures | socle (`OrderTicket`, `StaffShell`) |

## 4. Composants partagés
- **UI** (`src/components/ui/`) : Button (primary rouge / navy / ghost / danger, taille xl pour les CTA pleine largeur), Badge (statuts + tags produit), Card, Avatar (initiales), Modal, Sheet (feuille basse mobile), Tabs, Segmented (Seul/Menu, Retrait/Livraison), Switch, Stepper (+/−), EmptyState, ToastHost, ProgressBar, Countdown.
- **Métier** (`src/components/`) :
  - `PhoneFrame` : cadre téléphone 390 px pour le rôle client (desktop), barre d'état « 12:20 », safe areas.
  - `ClientTabBar` (pilule de 4 onglets et bouton Panier détaché ; « Mon compte » par l'avatar de l'Accueil).
  - `StaffShell` : barre latérale cuisine / gérant + cloche des notifications.
  - `BurgerStack` : empile des `Layer` (couleur/forme par `LayerKind`), anime l'entrée couche par couche (`motion/react`, 60 ms de décalage), retire une couche avec un léger rebond. **Pièce maîtresse du « wow » F1.**
  - `ProductCard` : emoji sur disque navy, nom en Anton, prix Seul/Menu, tags, état rupture.
  - `StarsCard` : carte de fidélité navy (★ en motif, palier, solde, barre de progression).
  - `SlotPill` : créneau avec état (libre, presque, complet, passé, pause).
  - `OrderTicket` : ticket cuisine (n°, nom, créneau, lignes + modifs, badges, minuteur, couleur selon retard).
  - `OrderTimeline` : frise de statut côté client.
  - `DemoPanel` : rôles, étapes du scénario, actions simulées (« Un ami rejoint la Tournée », « Avancer de 5 min »), réinitialiser.
- **Gabarits et aides** (construits au socle) : chaque écran client est un export par défaut enveloppé dans `ClientScreen` (titre, retour, pied fixe) ; chaque écran restaurant dans `StaffPage`. Aussi : `EmojiDisc`, `tierProgress`, `NotificationBell` (déjà placée : barre d'état du téléphone et en-tête restaurant), `Logo` ; libellés de commande dans `src/lib/order.ts`, routes dans `src/lib/routes.ts`.

## 5. Modèle de données (`src/data/`)
```ts
// menu.ts
type Product = { id; cat: CategoryId; name; desc; emoji; tags: Tag[]; solo?; menu?; doubleSolo?; doubleMenu?; price?; from?; layers?: Layer[]; available; unavailableReason? }
type Layer = { id; label; kind: LayerKind; removable }
unitPrice(p, formula, double) ; menuUpsell(p)
// orders.ts
type OrderLine = { id; productId; formula: "seul"|"menu"; double; removed: string[]; drink?; qty; unitPrice; owner?; rewardId? }
type Order = { id; code: "Y-52"; customerId; customerName; lines; total; fulfillment: "retrait"|"livraison"; slotId; payment; status: OrderStatus; placedAt; arrivingAt?; startedAt?; readyAt?; handedAt?; groupId?; deliveryAddress?; starsEarned? }
type Slot = { id; start; capacity; booked }
type Settings = { pausedUntil; deliveryEnabled; deliveryFee; deliveryZoneKm; autoLaunchMinutes; platformRate; paymentRate }
// customers.ts
type Customer = { id; name; firstName; phone; ordersCount; stars; pickupsHonored; usual?; favoriteSlot? }
GROUP_FRIENDS : Léo (Yankee menu), Maya (Chicken Country menu, SANS oignons, voulait un Club), Yanis (M4)
// loyalty.ts
TIERS (Rookie 0 / Yankee 5 / Legend 15 commandes), REWARDS (40 / 70 / 120 ★), tierFor, starsFor
// stats.ts
TODAY_BASE, RUSH_BY_SLOT (aujourd'hui vs mardi dernier), TOP_PRODUCTS, WEEK_REVENUE, TIER_SPLIT
```
Jeux de données : 37 produits (carte de la maquette), 11 créneaux (12:30 complet, 12:45 à 6/8), 7 commandes vivantes (en retard, prête non retirée, à lancer ×2, en préparation, programmée, livraison), 9 clients, 3 amis de Tournée, statistiques du midi.

## 6. Actions du store
| Action | Effet | Notifie |
|---|---|---|
| `addToCart(line)` | ajoute une ligne avec le prix calculé ; refuse un produit en rupture | — |
| `updateCartQty` / `removeCartLine` / `clearCart` | panier | — |
| `reorderUsual()` | ajoute « mon habituel » + toast | — |
| `applyReward(rewardId)` | ajoute le produit offert (0 €) si assez d'étoiles ; une seule récompense par commande | — |
| `startGroup()` | crée la Tournée (code, heure limite +10 min), les lignes existantes appartiennent à Inès | — |
| `joinNextFriend()` | **simulé** : l'ami suivant rejoint, son choix entre dans le panier commun | — |
| `validateGroup()` / `cancelGroup()` | fige / annule la Tournée | — |
| `setFulfillment` / `setDeliveryAddress` / `chooseSlot` | préparation du retrait ; refuse un créneau complet, passé ou en pause | — |
| `placeOrder(payment)` | crée la commande Y-52 (programmée), +1 au créneau, débite la récompense, vide panier et Tournée → renvoie l'id | cuisine |
| `arriveSoon(orderId)` | programmée → à lancer, `arrivingAt` | cuisine |
| `advanceOrder(orderId)` | programmée → à lancer → en préparation → prête (→ en livraison → livrée) | client (quand prête) |
| `handOver(orderId)` | prête → retirée, crédite les ★ au palier d'avant, +1 commande, crée `celebration` pour Inès | client |
| `ackCelebration()` | fin de l'animation des étoiles | — |
| `setPause(min \| null)` | `pausedUntil = horloge + min` ; masque les créneaux avant | client |
| `setSlotCapacity(slotId, n)` | capacité du créneau | — |
| `setProductAvailability(id, bool)` | rupture / remise en vente | client (si remis en vente) |
| `toggleDelivery()` | livraison on/off (repasse le client en retrait) | — |

Sélecteurs : `cartTotal`, `selectMe`, `earliestStart`, `slotState` (passe, complet, presque, libre, pause).

## 7. Règles métier
- Prix : `unitPrice` (Seul / Menu / Double) ; Menu = burger + frites maison + boisson ; produits à prix fixe sans formule.
- Créneau réservable si début > horloge + 10 min, places restantes > 0 et hors pause. « Presque » = 1 ou 2 places.
- Une Tournée = une commande, un créneau, un paiement (organisatrice) ; chaque ligne garde son propriétaire.
- Lancement : à « J'arrive », sinon automatiquement 10 min avant le créneau (`autoLaunchMinutes`).
- Retard : en préparation ou à lancer alors que l'heure du créneau est dépassée → rouge.
- Stars : `floor(total × multiplicateur du palier AVANT la commande)`, créditées au **retrait** (pas au paiement) ; palier selon les commandes retirées sur 12 mois ; Stars uniquement en commande directe.
- Paiement « sur place » : seulement si ≥ 3 retraits honorés.
- Livraison : zone 2 km, 2,50 € de frais, désactivable par le gérant.
- Commission économisée = CA en direct × 30 % − CA × 1,5 % (taux indicatifs, à valider).
- Rupture : n'annule pas les commandes déjà validées.

## 8. Notifications entre rôles
| Déclencheur | Pour | Texte |
|---|---|---|
| `placeOrder` | cuisine | « Nouvelle commande Y-52 · Tournée de Inès · 4 articles · retrait programmé » |
| `arriveSoon` | cuisine | « Y-52 arrive dans ~5 min : à lancer maintenant » |
| `advanceOrder` → prête | client | « C'est prêt ! Commande Y-52. Montre le n° au comptoir, pas de file. » |
| `handOver` | client | « +53 ★ Yankee Stars · Ouvre ta carte pour voir ton nouveau palier » |
| `setPause` | client | « Rush en cuisine : nouveaux retraits décalés de 15 min » |
| `setProductAvailability(true)` | client | « Chicken Club est de retour » |
| départ (semé) | gérant | « Rupture : Chicken Club » |
| départ (semé) | cuisine | « Y-45 prête depuis 12:08 » |

## 9. Hors périmètre
- Vrai paiement, vraie géolocalisation (« J'arrive » est un bouton), vraies notifications push, comptes réels.
- Intégration caisse et plateformes, impression de tickets (toast « Simulé »).
- Gestion de flotte de livreurs, appli livreur.
- Offres heures creuses, fichier clients et campagnes, commande à table, avis, chat, badges.
- Plusieurs adresses (une seule retenue : 47 Esplanade Charles de Gaulle).

## 10. Écarts (constatés à la construction)
- Action ajoutée : `advanceClock(min)` (avance l'horloge, lance automatiquement les commandes proches de leur créneau, lève une pause expirée) ; sélecteur `isPaused`.
- `arriveSoon` pousse le toast « La cuisine lance ta commande » ; `placeOrder` refuse un créneau devenu complet, passé ou en pause.
- Créneaux : un créneau dont l'heure est dépassée s'affiche « Passé » même s'il était plein.
- Tournée validée : le panier est figé par le store (ajout, quantités, retrait, vider, récompense, habituel) ; seul un article tombé en rupture reste retirable. Valider avant l'arrivée de tous les amis demande confirmation.
- Récompenses : le « menu bœuf » offert est bien un menu ; le choix du produit offert n'est pas proposé (Giant pour « un classique », Yankee pour le menu).
- Livraison : adresse fictive d'Inès `SAVED_ADDRESS` (le « 47 Esplanade » du §9 est l'adresse du restaurant), modifiable sur `/creneau` seulement ; pas de « J'arrive » ; « Payer sur place » réservé au retrait.
- Panier vide sur `/creneau` et `/paiement` : état vide au lieu d'une redirection.
- Cuisine : toucher un ticket retrait « Prête » mène au comptoir (pas de remise par un tap).
- Produits « dès » (wings, nuggets…) : seule la plus petite portion est ajoutée.
- Données ajoutées : `src/data/history.ts` (4 commandes passées d'Inès = 58 ★).
- Ajouts : « Remettre au panier » (commandes passées), carte « Chicken Club est de retour » (accueil), « Fermer / Rouvrir » un créneau, bascule Créneaux / 7 jours et dernières commandes (gérant).

### Parcours (P1 à P3)
- Horloge de démo : 5 secondes par action au lieu d'une minute, pour que « +5 min » (Y-44) et le minuteur d'arrivée restent justes. Le temps avance à la demande (« Avancer de 5 min »).
- Scénario modifié (deux étapes irréalisables telles quelles) : étape 15 en « Pause +30 min » (+15 ne masque aucun créneau réservable), étape 20 « prochain retrait 13:00 » ; étape 2 précise de toucher « Chicken » pour voir le Chicken Club.
- Panneau Démo : étape courante mémorisée (`demoStep`), flèches ← →. Clé de sauvegarde passée en `-v2`.

### À arbitrer avec le restaurateur
- Étape 8 : les titres-resto règlent 53,40 € en entier ; le plafond légal journalier (25 €, à vérifier) n'est pas simulé.
