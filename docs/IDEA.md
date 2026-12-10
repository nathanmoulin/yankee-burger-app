# Yankee Burger · l'app — Idée du prototype

> Version 1 · 4 décembre 2026

## En une phrase
Une app de commande en direct pour Yankee Burger (Nanterre Préfecture) : elle supprime la file et le téléphone au rush du midi grâce à des créneaux de retrait garantis et une cuisson lancée à l'arrivée du client, et elle fidélise avec les Yankee Stars au lieu de payer 30 % de commission aux plateformes.

## Le problème
- **Qui** : côté client, les étudiants et salariés du quartier Préfecture et La Défense qui ont 45 min pour manger. Côté restaurant, le patron et l'équipe en cuisine et au comptoir.
- **Douleur** : au rush de 12h à 14h, il y a la file, le téléphone qui sonne pendant le coup de feu et des frites qui attendent sur le passe. Les commandes Uber Eats et Deliveroo coûtent environ 30 % de commission, et le restaurant ne sait pas qui sont ses clients. La fidélité se fait sur papier, ou pas du tout.
- **Preuves** : aujourd'hui, la seule commande possible hors plateformes passe par téléphone (maquette du site). Le site actuel n'a ni carte ni commande en ligne. Le volume du rush et la part des plateformes restent à confirmer avec le patron.

## Contexte de la démo
- **Devant qui** : le patron de Yankee Burger (pitch Creativ) · **Durée** : 10 min
- **Le « wow »** : Inès appuie sur « J'arrive ». Sa commande passe en tête de l'écran cuisine, en rouge. La cuisine la marque prête, le téléphone d'Inès vibre et ses étoiles remplissent la carte jusqu'au passage au palier **Yankee**, avec un burger offert débloqué.

## Rôles
| Id | Persona | Sous-titre | Vient pour |
|---|---|---|---|
| client | Inès Haddad | Étudiante L3, cliente régulière | Commander pour elle et ses amis, sans file, et cumuler des Stars |
| cuisine | Cuisine (l'équipe) | Au passe, écran cuisine sur tablette | Voir quoi lancer et quand, et marquer « prête » |
| gerant | Gérant | Patron de Yankee Burger | Piloter le rush, gérer les ruptures et voir ce que l'app rapporte |

## Fonctionnalités vedettes
Voir `FEATURES.md`. Résumé :
- **F1** Composer son burger : les couches s'empilent, avec options et passage en menu
- **F2** Click & collect avec créneau garanti (créneaux plafonnés)
- **F3** « J'arrive » : la cuisson se lance à l'approche du client
- **F5** Yankee Stars : fidélité à paliers Rookie, Yankee et Legend
- **F6** La Tournée : commande de groupe, un seul retrait
- **F10** Écran cuisine trié par heure de retrait
- **F11** Pilotage du rush : capacité, pause +15 min, ruptures
- **F12** Tableau de bord du gérant avec les commissions économisées

## Objections attendues et réponses dans le produit
| Objection | Réponse dans le produit |
|---|---|
| « Mes clients ont déjà Uber Eats, ils ne téléchargeront pas une app de plus » | App web sans installation, ouverte par QR (comptoir, sacs). Frites offertes à la 1re commande. Stars **uniquement en direct**. « Mon habituel » en 2 taps (F7) |
| « Au rush, personne ne regarde une tablette » | Écran cuisine trié par heure de retrait (F10), créneaux plafonnés (F2), bouton pause +15 min (F11) |
| « La livraison, il me faut des livreurs » | Livraison désactivable et limitée à 2 km (F8, minimale). Le gain principal vient du click & collect |
| « Ma carte papier marche très bien » | Carte jamais perdue, pas de triche, paliers motivants, et le patron voit qui revient (F12) |
| « Et si le client ne vient pas chercher ? » | Paiement à la commande par défaut. « Payer sur place » n'est proposé qu'après 3 retraits honorés |

## Le récit
12h20 : Inès sort de cours avec trois amis. Elle lance une Tournée, chacun compose son burger en 30 secondes sur son téléphone, et elle prend le créneau de 12:45 parce que 12:30 est complet. En chemin, elle appuie sur « J'arrive » : la commande passe en tête de l'écran cuisine, et les frites sortent quand ils passent la porte, sans file. La commande validée lui fait passer le palier Yankee. À 15h, le gérant ouvre son tableau de bord : midi sans commission, rush mieux réparti, et il remet en vente le Spicy Cancun après la rupture du matin.

## Hors périmètre
- Vrai paiement, vrais comptes, vraies notifications push, vraie géolocalisation (tout est simulé)
- Intégration aux caisses (POS) et aux plateformes existantes
- Livraison complète : pas de gestion de flotte ni d'appli livreur
- Commande à table, avis, chat, campagnes marketing (F13, F14, F17 à F20)

## Hypothèses (à valider)
- Le restaurant n'a qu'une seule adresse (la maquette en mentionne deux : 8 Allée Le Corbusier et 47 Esp. Charles de Gaulle)
- Carte et prix repris de la maquette (37 produits)
- Capacité de la cuisine d'environ 8 commandes par créneau de 15 min (chiffre fictif)
- Stars : 1 € = 1 ★. Paliers sur 12 mois : Rookie (0–4 commandes), Yankee (5–14, ×1,25 ★), Legend (15+, ×1,5 ★ et créneau prioritaire). Récompenses : 40 ★ pour les frites maison, 70 ★ pour un classique, 120 ★ pour un menu bœuf
- Les noms et chiffres de la démo sont fictifs

## Questions ouvertes
- Une ou deux adresses ? Si deux, chaque adresse a-t-elle son propre écran cuisine ?
- Le patron veut-il vraiment livrer lui-même, ou seulement faire du click & collect ?
- Titres-restaurant (Swile, Edenred) : clientèle de bureaux importante ?
- Quelle part du chiffre passe aujourd'hui par les plateformes ? (C'est l'argument central du pitch.)
