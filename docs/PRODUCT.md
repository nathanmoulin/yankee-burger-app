# Yankee Burger · l'app — Produit

## Vision
L'app de commande en direct de Yankee Burger (Nanterre Préfecture). Elle transforme le rush du midi : créneaux de retrait plafonnés, cuisson lancée à l'arrivée du client, commande de groupe. Elle donne aux habitués une raison de commander en direct plutôt que sur les plateformes : les Yankee Stars. Le patron pilote tout depuis un écran cuisine et un tableau de bord.

## Personas et rôles
| Id | Nom | Rôle | Objectifs | Frustrations |
|---|---|---|---|---|
| `client` | Inès Haddad | Étudiante, cliente régulière (Rookie, 58 ★) | Manger chaud en 45 min avec ses amis, sans file | La file de 12h30, les frites tièdes, l'appel qui sonne occupé, les frais Uber |
| `cuisine` | Cuisine (l'équipe) | Au passe | Savoir quoi lancer et quand, ne pas laisser refroidir | Le téléphone pendant le coup de feu, les tickets dans le désordre, les commandes prêtes qui attendent |
| `gerant` | Gérant | Patron | Servir plus au rush, payer moins de commissions, garder ses habitués | 30 % de commission, le rush qui déborde, aucune donnée sur ses clients |

## Fonctionnalités vedettes (V1 démo)
- **F1** Composer son burger couche par couche, avec options et passage en menu — client
- **F2** Créneau de retrait garanti, plafonné par créneau de 15 min — client (capacité réglée par le gérant)
- **F3** « J'arrive » : la commande passe « À lancer » chez la cuisine — client → cuisine
- **F5** Yankee Stars à paliers (Rookie, Yankee, Legend) et récompenses — client
- **F6** La Tournée : commande de groupe, un seul retrait — client
- **F10** Écran cuisine trié par heure de retrait — cuisine
- **F11** Pilotage du rush : capacité, pause, livraison, ruptures — gérant
- **F12** Tableau de bord avec les commissions économisées — gérant
- Soutien : F4 suivi + notification, F7 mon habituel, F8 livraison minimale, F9 paiement simulé (titres-resto), F15 carte & ruptures, F16 filtres.

## Principes de produit
- Le click & collect avant la livraison : c'est le gain le plus fort et le moins risqué pour le restaurant.
- Une app web sans installation : un QR sur le comptoir et les sacs suffit pour commencer.
- La cuisine décide du rythme : l'app propose les créneaux que la cuisine peut tenir, jamais plus.
- On ne remplace pas le téléphone ni les plateformes du jour au lendemain : on devient la porte d'entrée la plus avantageuse.
- Un geste = un effet visible chez l'autre rôle.

## Parcours cible
1. Inès compose son burger, lance une Tournée, ses amis ajoutent leur burger.
2. Elle prend le créneau proposé (12:30 complet → 12:45) et paie en titres-resto.
3. En chemin, elle appuie sur « J'arrive » : l'équipe lance la commande au bon moment.
4. Le gérant voit le midi : commissions économisées, rush lissé ; il met en pause et gère une rupture.
5. Inès récupère sa commande sans file et passe au palier Yankee.

## Hors périmètre de la démo
- Vrai paiement, vraie géolocalisation, vraies notifications, intégration caisse et plateformes.
- Flotte de livreurs, offres heures creuses, fichier clients, commande à table, avis, chat, badges.
- Plusieurs adresses.

## Réponses aux objections
| Objection | Réponse produit |
|---|---|
| « Mes clients ont déjà Uber Eats » | App web par QR, frites offertes à la 1re commande, Stars uniquement en direct, « mon habituel » en 2 taps |
| « Au rush, personne ne regarde une tablette » | Écran cuisine trié par heure de retrait, créneaux plafonnés, pause +15 min en un geste |
| « Je n'ai pas de livreurs » | Livraison désactivable et limitée à 2 km ; le cœur du produit, c'est le click & collect |
| « Ma carte papier marche » | Carte jamais perdue, pas de triche, paliers, et le patron voit qui revient |
| « Et si le client ne vient pas chercher ? » | Paiement à la commande ; « sur place » seulement après 3 retraits honorés |
