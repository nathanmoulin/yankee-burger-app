# Yankee Burger · deux directions artistiques

Statut : **direction A choisie** le 4 décembre 2026, voir [MASTER.md](../../design-system/yankee-burger/MASTER.md). Ce document garde la comparaison.
Base : [REFS-ANALYSE.md](REFS-ANALYSE.md) (gestes G1 à G19) et `references/00-maquette-site-yankee.html`.
Planches : maquettes statiques dessinées avec les données de la démo ([planche.html](directions/planche.html), `?d=a` ou `?d=b`).

## Commun aux deux

| Sujet | Règle |
|---|---|
| Couleurs | navy `#0F1A3C` · rouge `#E3262E` · moutarde `#F4B740` · crème `#F7F0E4` (tokens existants) |
| Polices | Anton en capitales (titres, chiffres) · DM Sans (texte) · Caveat (un accent par écran, au plus), locales |
| Formes | rayons 12 / 22 / 36 ; ombres réservées à ce qui flotte |
| Visuels | `BurgerStack` en grand et en miniature, pictos SVG, aucun emoji |
| Contraste | blanc sur rouge 4,58 · rouge sur crème 4,05 (gros texte seulement) · `ink-3` sur crème 2,91 (interdit en texte) |
| Gérant | sobre et dense dans les deux cas : un KPI + barre du moment saturée + tableau (G15), barres étiquetées, une phrase de lecture par graphique |

## A · « L'Affiche » (recommandée)

Un héros par écran : **le produit**. Axe central, blocs pleine largeur, superpositions, mots géants coupés aux bords.

![Direction A](directions/direction-A.png)

| Écran | Traitement | Gestes |
|---|---|---|
| Accueil | Affiche best-seller sur navy : mot géant au fond, « Un max de » en Caveat, « YANKEE » mordu par le burger, pastille prix inclinée, ruban rouge du rush, « Mon habituel » en pile de cartes, solde ★ en gros chiffre. Catégories et Tournée sous la ligne de flottaison. | G1 G2 G7 G18 G17 |
| Composer | Burger éclaté à la verticale sur le nom géant ; feuille crème à grand rayon ; puces « SANS », formule et boisson en trois rangées séparées par des filets ; barre d'action ›››. | G3 G1 G5 G13 G4 |
| Cuisine « Le Passe » | 4 colonnes égales ; numéro à 82 px, anneau de minutes, bandeau d'état en tête de ticket, modifications en rouge à 21 px, une grande action par ticket. | G16 G4 |

- **Mouvement :** les couches du burger arrivent en ressort, décalées de 60 ms (500 ms au total, interruptible) ; feuille en `cubic-bezier(0.32, 0.72, 0, 1)` ; entrées en `cubic-bezier(0.23, 1, 0.32, 1)` ; pression à `scale(0.97)` ; ruban fixe. Cuisine : pulsation sur « nouveau » et « J'arrive » seulement. Mouvement réduit : fondus.
- **Risque principal :** le héros est haut. L'Accueil cache catégories et Tournée sous le pli, et au Composer les rangées de puces défilent à l'horizontale (des options sont hors champ). Parade : burger éclaté à l'ouverture, resserré au défilement.

## B · « Le Bon »

Un héros par écran : **l'heure et la commande**. Colonne à gauche, filets, pointillés, bords dentelés de ticket.

![Direction B](directions/direction-B.png)

| Écran | Traitement | Gestes |
|---|---|---|
| Accueil | « 12:45 » en moutarde à 158 px, « Zéro file. » en Caveat, jauge ★ en points, bord dentelé ; « Reprendre pour 12:45 » en un geste ; best-sellers en lignes typographiques, burger coupé par le bord droit. | G19 G9 G4 G14 |
| Composer | Burger éclaté à droite, chaque couche reliée à une étiquette : toucher retire la couche, un autocollant « SANS » la remplace. Paires Seul/Menu et Simple/Double ; pied de page en bon de commande. | G3 G11 G6 G9 |
| Cuisine « Le Rail » | Rail des créneaux à 8 segments ; colonnes inégales : Programmées en liste, À lancer et En préparation en bons crème (numéros à 78 px, lignes à 23 px), Prêtes en mur de numéros. | G14 G9 G16 |

- **Mouvement :** la couche retirée sort sur le côté et l'autocollant se pose ; un bon qui change d'état glisse d'une colonne à l'autre ; le bon « J'arrive » arrive incliné. Mêmes courbes qu'en A, moins de ressorts.
- **Risque principal :** les étiquettes du Composer sont serrées (environ 38 px de haut, sous les 44 px d'une cible tactile). Les best-sellers en lignes s'écartent du texte de `SPEC.md` §2 (mot géant derrière le produit), et la colonne Prêtes tiendra mal beaucoup de commandes.

## Choisir

| Critère | A | B |
|---|---|---|
| Effet « miam » à la première seconde | fort | moyen |
| Promesse « zéro file » visible | ruban | titre de l'écran |
| Proximité avec la maquette du site | forte | partielle (carte typographique, accent Caveat) |
| Écart avec `SPEC.md` §2 | faible | best-sellers et colonnes cuisine à réécrire |
| Lecture cuisine | tickets uniformes | bons crème plus contrastés, files hiérarchisées |
| Point fragile | contenu sous le pli | cibles tactiles du Composer |

**Recommandation : A.** Elle part du produit, reprend le plus la maquette et demande le moins de changements à la spec.
**Mélange possible :** client en A avec la cuisine de B, ou A avec le « Reprendre pour 12:45 » de B sur « Mon habituel ».

## Ce que le choix tranche (REFS-ANALYSE §6)

Les deux planches appliquent déjà : visuels `BurgerStack` + SVG sans emoji ; titre de fond en aplat ton sur ton (A) ; en cuisine, « 1 titre + 1 famille de chiffres » à la place de « 2 titres Anton » ; burger éclaté au Composer. Le bandeau de la maquette est repris **fixe**, dans A seulement. Choisir une direction vaut accord sur ces points, sauf avis contraire ; `docs/DESIGN.md` sera alors à mettre à jour.

## Écarté de la base de connaissances

La recherche a proposé un style brutaliste (angles à 0, transitions instantanées), une palette hors charte, Playfair Display SC et Karla via Google Fonts (interdit par `CLAUDE.md`) et un rebond GSAP : rejetés. Gardé : SVG plutôt qu'emojis, contraste 4,5:1, focus visible, mouvement réduit, 1 à 2 éléments animés par vue, graphiques non codés par la seule couleur. Aucun résultat exploitable sur la lecture à distance ni sur le décalage d'animation SVG en React : les réglages correspondants viennent des principes généraux.

## Non vérifié

- Les planches ne sont pas le code de l'application : rien n'est cliquable ; logo et icônes d'onglets sont des repères ; catégories, bouton Tournée et bouton « Imprimer » ne sont pas dessinés.
- Lisibilité à 2 m non testée sur un vrai écran ; sur une tablette de 14 à 15 pouces, les lignes à 22–23 px seraient justes.
- Écrans 375 px non rendus (planches à 390 et 1440).
- Contrastes calculés sur les valeurs hexadécimales.
- Écran gérant : aucune planche, même traitement prévu dans les deux directions.
