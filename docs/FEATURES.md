# Yankee Burger · l'app — Fonctionnalités

> Version 1 · 4 décembre 2026 · les identifiants F* ne changent jamais d'une version à l'autre.

## Verdicts
| Id | Fonctionnalité (« l'utilisateur peut… ») | Valeur | Douleur | Alternative simple | Démo | Adoption | Cohérence | Total | Verdict | Origine |
|---|---|---|---|---|---|---|---|---|---|---|
| F1 | composer son burger : couches qui s'empilent, sans/avec ingrédients, double steak, Seul → Menu (+3,90 €) | Agir | 2 | 2 | 3 | 3 | 3 | 13 | **Vedette** | idée initiale |
| F2 | réserver un créneau de retrait garanti (créneaux plafonnés, complet → créneau suivant proposé) | Agir | 3 | 3 | 3 | 3 | 3 | 15 | **Vedette** | idée initiale (click & collect) |
| F3 | appuyer sur « J'arrive » pour lancer la cuisson à son approche (sinon lancement auto 10 min avant le créneau) | Agir | 3 | 3 | 3 | 2 | 2 | 13 | **Vedette** | proposée |
| F4 | suivre sa commande en direct (reçue → en cuisine → prête, n° d'appel) et être notifié | Informer | 2 | 2 | 2 | 3 | 3 | 12 | Soutien (inclus dans F2/F3) | idée initiale |
| F5 | cumuler des Yankee Stars, monter de palier (Rookie, Yankee, Legend) et échanger des récompenses ; frites offertes à la 1re commande | Fidéliser | 3 | 2 | 3 | 3 | 3 | 14 | **Vedette** | idée initiale |
| F6 | lancer « La Tournée » : lien partagé, chacun compose, un retrait, paiement par l'organisateur ou partagé | Connecter | 3 | 2 | 3 | 2 | 2 | 12 | **Vedette** | proposée |
| F7 | recommander « mon habituel » en 2 taps | Agir | 2 | 2 | 1 | 3 | 3 | 11 | Soutien | proposée |
| F8 | se faire livrer en direct (zone 2 km, frais fixes, suivi simple) | Agir | 2 | 1 | 2 | 1 | 2 | 8 | Soutien minimal | idée initiale |
| F9 | payer en ligne (CB, Apple Pay, titres-resto) ou sur place si client fiable | Agir | 2 | 1 | 1 | 3 | 3 | 10 | Soutien | idée initiale |
| F10 | (cuisine) voir les commandes triées par heure de retrait, avec minuteurs, et les marquer prêtes | Organiser | 3 | 2 | 3 | 2 | 3 | 13 | **Vedette** | idée initiale (portail) |
| F11 | (gérant) régler la capacité des créneaux, mettre en pause +15 min, signaler une rupture en 1 tap | Organiser | 3 | 3 | 3 | 2 | 3 | 14 | **Vedette** | idée initiale (portail) |
| F12 | (gérant) suivre CA, commandes, panier moyen, top produits, rush par créneau et commissions économisées | Mesurer | 2 | 2 | 3 | 3 | 3 | 13 | **Vedette** | idée initiale (portail) |
| F13 | (gérant) lancer une offre heures creuses (ex. 15h–17h) poussée aux clients | Fidéliser | 2 | 2 | 2 | 2 | 2 | 10 | Plus tard | proposée |
| F14 | (gérant) consulter le fichier clients et relancer les inactifs | Fidéliser | 2 | 2 | 2 | 2 | 2 | 10 | Plus tard | proposée |
| F15 | (gérant) modifier la carte : prix, disponibilité, nouveautés | Organiser | 2 | 2 | 1 | 3 | 3 | 11 | Soutien | idée initiale (portail) |
| F16 | filtrer la carte (végé, épicé, best-sellers) | Informer | 2 | 2 | 1 | 3 | 3 | 11 | Soutien | proposée |
| F17 | laisser un avis après commande | Informer | 1 | 1 | 1 | 2 | 2 | 7 | Couper | proposée |
| F18 | discuter avec le restaurant par chat | Connecter | 1 | 1 | 1 | 1 | 1 | 5 | Couper | proposée |
| F19 | gagner des badges et défis (« goûte les 9 bœufs ») | Fidéliser | 1 | 2 | 2 | 1 | 1 | 7 | Couper | proposée |
| F20 | commander à table via QR | Agir | 2 | 2 | 2 | 2 | 2 | 10 | Plus tard | proposée |

Légende : Vedette (≥ 11 et démo ≥ 2) · Soutien · Plus tard · Couper.
Justification d'une phrase pour toute note ≤ 1 :
- F7 (démo 1) — utile mais sans effet « ah », il apparaît en passant sur l'accueil.
- F8 (alternative 1, adoption 1) — les plateformes livrent déjà, et le restaurant doit avoir des livreurs. On le garde parce que le client l'a demandé, mais en version minimale et désactivable.
- F9 (alternative 1, démo 1) — tout le monde sait payer. Les titres-resto et le paiement sur place conditionnel sont les seuls détails qui comptent.
- F15, F16 (démo 1) — nécessaires mais invisibles en démo. F15 se limite au bouton rupture de F11.
- F17 — Google Avis fait déjà le travail.
- F18 — le téléphone existe et ajoute un canal de plus à surveiller pendant le rush.
- F19 — la fidélité à paliers couvre déjà la motivation. Ce serait un deuxième système.

## Les vedettes en détail
### F1 — Composer son burger
- **Pour qui** : client
- **Ce qu'on voit dans la démo** : Inès ouvre le Spicy Cancun. Les couches tombent une à une (pain, steak, cheddar épicé, bacon de veau…). Elle retire les oignons, la couche s'en va, puis elle passe en Menu et le prix passe de 9,50 € à 13,40 €.
- **États limites** : produit en rupture (grisé, « revient demain »), version double (Spicy Cancun 12,90 € / 16,80 €), menus doublés et Tex Mex sans composition
- **Règle métier** : prix Seul/Menu repris de la carte ; Menu = burger + frites maison + boisson

### F2 — Créneau de retrait garanti
- **Pour qui** : client (et gérant, qui fixe la capacité)
- **Ce qu'on voit dans la démo** : grille de créneaux de 15 min ; 12:30 « complet », 12:45 « 2 places », heure promise affichée sur le reçu
- **États limites** : créneau complet, restaurant en pause (+15 min affiché), restaurant fermé (prochain créneau demain)
- **Règle métier** : capacité par créneau (8 commandes par défaut) ; une Tournée compte pour une commande mais pour son nombre d'articles en charge cuisine

### F3 — « J'arrive »
- **Pour qui** : client → cuisine
- **Ce qu'on voit dans la démo** : bouton « J'arrive dans ~5 min ». La commande passe de « Programmée » à « À lancer maintenant » en cuisine, et le minuteur démarre.
- **États limites** : client qui n'appuie pas (lancement auto 10 min avant le créneau), appui trop tôt (au-delà de 20 min avant le créneau : « on lance à 12:35 »)
- **Règle métier** : préparation estimée à 6 min pour un burger, 9 min au-delà de 4 burgers

### F5 — Yankee Stars
- **Pour qui** : client (et gérant, qui voit l'effet dans F12)
- **Ce qu'on voit dans la démo** : carte de fidélité aux couleurs navy et étoiles. Après la commande, les étoiles s'ajoutent et Inès passe de Rookie à **Yankee**, ce qui débloque un classique offert.
- **États limites** : nouveau client (frites offertes à la 1re commande), récompense pas encore atteinte (barre de progression), récompense utilisée dans le panier
- **Règle métier** : 1 € = 1 ★ ; Rookie 0–4 commandes, Yankee 5–14 (×1,25), Legend 15+ (×1,5 et créneau prioritaire) ; récompenses à 40, 70 et 120 ★ ; Stars uniquement en commande directe

### F6 — La Tournée
- **Pour qui** : client (organisatrice + amis simulés)
- **Ce qu'on voit dans la démo** : Inès crée la Tournée et partage le lien (QR / copier). Les amis « rejoignent » en direct (simulé) et leurs burgers apparaissent un par un. Elle valide et choisit un seul créneau.
- **États limites** : ami qui n'a pas encore choisi (« Léo compose… »), Tournée fermée à l'heure limite, paiement partagé avec une part en attente
- **Règle métier** : l'organisatrice valide ; chacun gagne ses Stars sur sa part s'il a un compte

### F10 — Écran cuisine
- **Pour qui** : cuisine
- **Ce qu'on voit dans la démo** : colonnes Programmées · À lancer · En préparation · Prêtes. Les cartes sont triées par heure de retrait, avec minuteur, détail des modifications (« SANS oignons ») et badge Tournée. Un appui fait passer à l'étape suivante.
- **États limites** : commande en retard (rouge), commande prête non retirée depuis 10 min, rush (le compteur de charge s'affiche)
- **Règle métier** : une commande passe en « À lancer » soit sur « J'arrive », soit automatiquement 10 min avant le créneau

### F11 — Pilotage du rush
- **Pour qui** : gérant (et cuisine)
- **Ce qu'on voit dans la démo** : Le gérant met le Spicy Cancun en rupture et il disparaît de l'app client. Il active « Pause +15 min » et les créneaux du client se décalent. Il remonte la capacité de 12:30 à 10.
- **États limites** : pause active (bandeau chez le client), produit remis en vente, capacité à zéro (créneau fermé)
- **Règle métier** : une rupture n'annule pas les commandes déjà validées ; une pause décale seulement les nouvelles commandes

### F12 — Tableau de bord gérant
- **Pour qui** : gérant
- **Ce qu'on voit dans la démo** : CA du jour, nombre de commandes, panier moyen, graphique des commandes par créneau (rush 12h–14h), top 5 produits, carte « Commissions économisées aujourd'hui » et part des clients Yankee et Legend
- **États limites** : journée vide (avant 11h), comparaison avec la semaine dernière
- **Règle métier** : commission économisée = CA en direct × 30 % (taux plateforme indicatif, à valider) − frais de paiement (1,5 %)

## Hors périmètre
- F13, F14, F20 (plus tard) ; F17, F18, F19 (coupées)
- Vrai paiement, vraie géolocalisation, vraies notifications, intégration caisse et plateformes
- Livraison au-delà d'un parcours minimal (pas de flotte, pas d'appli livreur)
