# Yankee Burger · analyse des références

> Base de travail avant refonte visuelle. 13 références, 15 écrans, 19 gestes, une liste de tics à bannir.
> Aucun code modifié.

## 0. Méthode et conventions

- **Base client : 390 px.** Sur chaque image, la largeur de l'écran du téléphone est mesurée en pixels source puis ramenée à 390 (`px390 = px source × 390 / largeur écran`). Mesures prises à l'œil sur des recadrages agrandis : **précision ±3 px** (±5 px pour les réfs 03 et 09, écrans de 180 à 240 px source).
- **Titres : hauteur de capitale (« cap ») et % de la largeur d'écran.** Pour traduire en Anton : `font-size ≈ cap / 0,86`.
- Les couleurs citées en hexadécimal sont les dominantes comptées au pixel sur les images ; elles décrivent la référence, elles **ne deviennent pas des tokens**.
- Réf. 00 : valeurs lues dans le CSS de la maquette (exactes), vérifiées sur un rendu local hors réseau.
- État actuel du proto : captures à 390 × 844 (client) et 1440 × 900 (restaurant), état de départ avec un panier de 3 articles ; le suivi a été capturé sur la commande semée Y-47.

## 1. Index des gestes

| # | Geste | Réfs | Routes cibles |
|---|---|---|---|
| G1 | Mot géant ton sur ton qui **sort de l'écran** derrière le produit | 01, 02, 08 | `/produit/:id`, `/` |
| G2 | Titre d'affiche en tête, **le produit mord sur la dernière ligne** | 01, 08 | `/`, `/tournee` |
| G3 | **Burger éclaté** + options en lignes dessous | 09 | `/produit/:id` |
| G4 | Barre d'action **bille + ››› + prix** | 02, 03, 05 | `/panier`, `/paiement`, CartBar |
| G5 | **Feuille à grand rayon** qui monte sur le héros | 02, 08, 09 | `/produit/:id` |
| G6 | Pilules de taille en colonne ou en rang, **quantité géante** | 03, 10 | `/produit/:id` |
| G7 | Cartes **empilées, inclinées, au visuel débordant** | 04, 06 | `/`, `/carte`, `/stars` |
| G8 | Tuiles de catégories à contour, **bande coupée à droite** | 02, 09 | `/carte`, `/`, `/gerant/carte` |
| G9 | Panneau sombre **encoché** + carte « Total » | 05 | `/panier`, `/paiement` |
| G10 | En-tête à **vague**, arc de bas d'écran | 06 | `/`, `/compte` |
| G11 | **Stickers reliés par des pointillés** | 07 | `/produit/:id`, `/tournee` |
| G12 | Écran **« Prête »** : grand titre, un visuel, un bouton | 07 | `/suivi/:id` |
| G13 | Groupes de **chips séparés par un filet** | 08 | `/produit/:id`, `/creneau` |
| G14 | **Trajet** + bloc heure/adresse relié en pointillés | 10 | `/suivi/:id` (livraison), `/creneau` |
| G15 | KPI à variation + **barre du moment en couleur pleine** + tableau | 11 | `/gerant`, `/gerant/rush` |
| G16 | **File de tickets à anneau de progression** | 12 | `/cuisine`, `/cuisine/comptoir` |
| G17 | Script rouge incliné + **Anton bicolore** | 00 | partout (1 par écran au plus) |
| G18 | **Bandeau rouge incliné**, pastille de prix inclinée | 00 | `/`, `/stars`, `/tournee` |
| G19 | **Carte typographique** (nom Anton, prix rouge, sans visuel) et mot géant « YANKEE. » | 00 | `/carte`, `/gerant/carte`, `/compte` |

---

## 2. Fiches

### 00 · Maquette du site Yankee (la marque, source de vérité)
`references/00-maquette-site-yankee.html`

**Composition**
- Conteneur `min(1200px, 100% − 32px)` : **marge mobile 16 px**. Héros en grille 1,05 / 1, une colonne sous 1000 px. Sections espacées de 110 px (80 en mobile).
- Débordements assumés : bandeau rouge incliné −1,5° plus large que la page (−10 px de chaque côté), pastille prix Ø128 inclinée +12° à cheval sur le disque, sticker blanc incliné −4°, cadre rouge de 3 px décalé de 24 px derrière une image, citation sortant de 30 px.
- Hiérarchie : **N1** « Goût. Zéro compromis. » · **N2** burger dans son disque + pastille prix · **N3** sur-titre à filet, paragraphe, deux boutons, trois badges.

**Typographie**
| Élément | Desktop (1200) | Mobile (390) |
|---|---|---|
| h1 Anton | `clamp(58px, 9vw, 128px)` = 108 px, 9 % de la largeur | **58 px = 14,9 %** |
| h2 section | `clamp(44px, 6vw, 80px)` | 44 px = 11,3 % |
| Mot géant de pied « YANKEE. » | `clamp(80px, 17vw, 250px)`, lh 0,85 | 80 px |
| Nom et prix sur carte produit | Anton 28 (navy / rouge) | 28 |
| Sur-titre | DM Sans 700, 13 px, approche .18em, filet 28 × 2 px | idem |
| Corps | 17 px / 1,6 | 16 px |

Anton : interlignage **0,95**, approche +0,01em, toujours en capitales. Caveat : « Un max de » à 0,5 em du h1, incliné −3°, chevauchant la ligne suivante de 4 px.

**Rayons · ombres · densité · couleurs**
- Rayons : 999 (boutons, onglets) · 16 à 20 (cartes) · 22 (piliers) · 32 (bloc stats, images) · 48 (raccord de section).
- **Une seule ombre** : `0 20px 50px −20px` navy 35 %, sur les éléments flottants et au survol. **Au repos, une carte = un filet 1 px, sans ombre.** Ombre rouge réservée au bouton rouge.
- Densité aérée. Par écran : crème, navy, rouge, plus la moutarde en ponctuation (4).

**Gestes signature**
1. **G17** : script incliné + Anton bicolore (« Zéro » seul en rouge). → `/` (accroche), `/stars` (célébration).
2. **G18** : bandeau défilant rouge incliné −1,5°, Anton 30 px, séparateurs ✸ moutarde ; pastille prix ronde inclinée 12° (chiffre Anton 42). → `/` (best-sellers), `/tournee`.
3. **G19** : grille de cartes **sans aucun visuel**, nom Anton 28 à gauche, prix Anton rouge 28 à droite, « Seul 10,90 € » 12 px dessous, filet 1 px, rayon 20, padding 22. Mot géant « YANKEE. » avec point rouge. → `/carte`, `/gerant/carte`, pied de `/compte`.

**On n'en reprend pas** : les photos intégrées (aucune image dans le proto), les Google Fonts et l'iframe de carte (réseau interdit), le formulaire de contact, les badges emoji du héros.

---

### 01 · Produit à typo géante, fond sombre
`01-produit-typo-geante-sombre.png` · écran source ≈ 248 px

**Composition**
- Accueil : une carte héros à **13 px des bords** (94 % de la largeur), ≈ 53 % de la hauteur ; puis chips coupés à droite, puis deux tuiles coupées par la barre d'onglets flottante.
- Fiche : héros couleur sur **42 % de la hauteur**, bord à bord ; bas sombre, marge 28 px.
- Hiérarchie fiche : **N1** mot géant + produit (64 % de la largeur) · **N2** nom + prix sur la même ligne de tête · **N3** deux tuiles d'infos, paragraphe, CTA.

**Typographie** (condensée très grasse, capitales)
- Mot de fond : cap ≈ **118 px (30 % de la largeur)**, deux lignes, **coupé à gauche et à droite**, aplat ton sur ton opaque (#69AC54 sur #8BC176), interligne serré.
- Titre d'affiche accueil : cap 50 px (12,8 %), « ROAST » = 68 % de la largeur, centré, le visuel recouvre ≈ 30 % du bas de la ligne.
- Nom produit : cap 28 px (7 %), 2 lignes, interligne ≈ 1,0, ferré à gauche ; prix couleur à droite, ancien prix barré dessous.

**Rayons · ombres · densité · couleurs**
Carte héros ≈ 40 px ; tuiles ≈ 22 ; chips et CTA pilules. **Aucune ombre dans l'écran.** Accueil dense, fiche aérée. 3 couleurs : anthracite #1D2321, une couleur produit (jaune #FECE5E ou vert #8BC176), blanc.

**Gestes signature**
1. **G1** mot géant opaque ton sur ton, 30 % de la largeur en cap, sortant des deux bords. → `/produit/:id`.
2. **G2** titre d'affiche centré dans une carte pleine couleur, visuel par-dessus, pilule « nom · prix » + bouton rond « + » en surimpression à 46 px de haut. → `/` (best-seller du jour).
3. CTA pilule de **54 % de la largeur × 53 px**, flottant sur le texte qui s'efface. → `/produit/:id` (feuille).

**On n'en reprend pas** : la photo de personne, le nom et le logo de la marque, le vert, les avis et les valeurs nutritionnelles (hors périmètre).

---

### 02 · Carrousel, catégories, barre à glisser
`02-carrousel-categories-slide-to-pay.png` · écran source 327 px

**Composition**
- Marge 26 px. Bande de tuiles de **99 × 132 px**, écart 13, la 4ᵉ coupée.
- Carrousel : produit central = **59 % de la largeur**, voisins coupés par les bords, posés sur un arc fin ; bouton « + » à cheval sur le bas du socle.
- Fiche : aplat orange sur **50 % de la hauteur**, feuille crème par-dessus, contenu centré (seul écran centré, et il ne porte que 4 blocs).
- Hiérarchie fiche : **N1** produit sur typo répétée · **N2** nom · **N3** description, tailles, barre prix.

**Typographie**
Condensée grasse, casse mixte. « Jalapeño Taco » : cap 32 px (8 %), 62 % de la largeur. Titre de section : cap 24 px (6 %). Fond : **6 lignes de texte répété**, cap 60 px (15 %), ton sur ton à ≈ 12 %, toutes coupées.

**Rayons · ombres · densité · couleurs**
Tuiles 22 ; feuille 32 ; nav et barre pilules. **0 ombre** : contours 1 px et aplats. Aéré. 3 couleurs : crème #FEF9E9, orange #FA7726, olive #36422E.

**Gestes signature**
1. **G8** tuiles hautes (3:4) à filet 1 px, dessin au trait + libellé ; active = aplat, sans filet. → `/carte`, `/`.
2. **G4** barre **347 × 74 px** (89 %), fond foncé : bille claire 75 × 50 à gauche, **›››** en opacité 100 / 60 / 30 % au centre, prix à droite en condensé. → `/paiement`, `/panier`, CartBar.
3. **G1** (variante répétée) texte de fond en lignes pleines. → `/produit/:id` des produits sans couches.

**On n'en reprend pas** : les illustrations vectorielles, le logo et le nom, l'orange et l'olive, le geste réel de glissement (un clic suffit en démo).

---

### 03 · Pilules de taille et quantité
`03-tailles-pilules-quantite.png` · écran source ≈ 182 px

**Composition**
- Fiche en deux colonnes : **colonne de pilules à gauche**, produit à droite (57 % de la largeur). Nom sur 2 lignes au-dessus de la colonne.
- Quantité seule sur son étage, centrée ; « − » et « + » logés dans des **encoches aux deux bords**.
- Hiérarchie : **N1** produit · **N2** quantité « 03 » + pastille prix · **N3** tailles, volume, barre.

**Typographie**
Sans géométrique semi-grasse, casse mixte. Accroche centrale sur 3 lignes, cap 35 px (9 %), 86 % de la largeur, un mot sur bloc couleur (rayon ≈ 14). Quantité : cap 35 px, toujours sur deux chiffres.

**Rayons · ombres · densité · couleurs**
Pilules rondes Ø 64, pas de 78 ; carte carrousel ≈ 40 avec côtés concaves ; barre pilule. Ombres quasi nulles. Très aéré. 3 couleurs par écran : blanc, noir #0D111C, bleu clair + un cyan.

**Gestes signature**
1. **G6** colonne de pilules Ø 64 ; sélection = aplat noir, les autres gris très clair. → `/produit/:id` : Seul / Menu, Simple / Double.
2. **G6** quantité géante + prix en pastille noire 135 × 58 juste dessous. → `/produit/:id`.
3. **G4** barre claire 89 % × 70 px, bille noire à icône, libellé, ››› gris à droite. → CartBar.

**On n'en reprend pas** : le bleu, les gobelets, la photo de visage, l'écran d'accueil publicitaire, la nav à encoche (nos 5 onglets ne la supportent pas).

---

### 04 · Collections en cartes empilées
`04-cartes-collections-empilees.png` · écran source 324 px

**Composition**
- Marge 22 px. Salutation, recherche (50 px), chips (48 px), puis **une carte héros qui prend 88 % de la largeur** avec un panneau intérieur à 80 %.
- Sous le héros : **deux tranches** décalées de ≈ 12 px, chacune plus étroite et plus pâle : la pile.
- Liste : rangées de **351 × 163 px** (≈ 2,15:1), écart 16, **le visuel casse le bord supérieur** de 20 à 28 px et sort à droite.
- Ouverture : deux cartes inclinées −14° et +10°, reliées par des flèches courbes.
- Hiérarchie accueil : **N1** carte héros · **N2** nom en haut à gauche dans la carte · **N3** prix + bouton, chips, salutation.

**Typographie**
Sans grasse, casse mixte. « Potato Chips » : cap 29 px (7,4 %), 2 lignes, interligne ≈ 1,15. Accroche : même taille, **une partie grasse, une partie maigre**. Rangées : nom 18 gras + trois mots séparés par « • » en 14.

**Rayons · ombres · densité · couleurs**
≈ 29 partout sur les cartes ; chips et boutons pilules. **Aucune ombre** : la profondeur vient des tranches et des aplats. Densité moyenne. Blanc cassé #F9F9F9, noir, jaune #FECC02 + 2 teintes pastel de la même famille chaude.

**Gestes signature**
1. **G7 pile** : 1 carte + 2 tranches (−12 px, −24 px de largeur, opacité décroissante). → `/` (« Mon habituel »), `/stars` (récompenses).
2. **G7 rangée débordante** : fond teinté propre à chaque rangée, visuel à droite dépassant en haut. → `/carte` (best-sellers en tête de catégorie).
3. **G7 inclinaison** : 2 cartes à −14° / +10°. → `/tournee` (les burgers de la bande).

**On n'en reprend pas** : les paquets et les marques de snacks, la photo de profil, les cœurs favoris, la recherche (non prévue).

---

### 05 · Panier, total, paiement
`05-panier-total-paiement.png` · écran source ≈ 326 px

**Composition**
- Panier : titre + compteur rond sur clair (≈ 20 % de la hauteur), puis **un seul grand panneau sombre** jusqu'en bas, bord haut ondulé avec poignée.
- Lignes **sans cartes** : vignette ronde Ø 67, nom + détail, **pastille de prix blanche à droite**, pas de 90 px.
- Carte « Total » : 80 % de la largeur, ≈ 196 px de haut, bord haut encoché, un visuel débordant dans l'angle.
- Fiche : produit 73 % de la largeur, quantité géante, CTA.
- Hiérarchie panier : **N1** montant total · **N2** bouton de paiement · **N3** lignes, frais, titre.

**Typographie**
Sans grotesque. « USD 38.00 » : cap 23 px, très gras, sous un libellé 18 maigre. Quantité « 02 » : cap 38 px (10 %). Titre d'écran discret : cap 20 px.

**Rayons · ombres · densité · couleurs**
Panneau et carte Total ≈ 38 ; boutons pilules. Ombres : **halos très diffus** (≥ 30 px de flou). Densité faible : 3 lignes, 1 total, 1 bouton. Bordeaux #560324 → #880139, pêche, rose pâle, blanc.

**Gestes signature**
1. **G9** panneau sombre unique portant les lignes, prix en pastilles claires 70 × 26. → `/panier` (navy).
2. **G9** carte « Total » claire encochée posée dans le panneau, montant en très grand. → `/panier`, `/paiement`.
3. **G4** bouton **314 × 82 px** clair, libellé à gauche, bille moutarde ≈ 90 × 64 avec ››› à droite. → `/paiement`.

**On n'en reprend pas** : le bordeaux et le dégradé, les pots et leur marque, l'avatar 3D, les halos et les bulles de fond.

---

### 06 · Accueil à vague et « Pour toi »
`06-accueil-vague-recommandations.png` · écran source 279 px (rapport 1:2,17)

**Composition**
- En-tête couleur sur **13 % de la hauteur**, bord bas en vague (amplitude ≈ 49 px).
- Rangée horizontale : cartes de **145 × 182 px** (37 % de la largeur), visuel dépassant en haut, bouton « + » **à cheval sur le bord bas**, carte suivante coupée.
- Bas d'écran : **grand arc plein** (≈ 36 % de la hauteur), vignettes disposées en orbite, le produit principal **sort de l'écran de ≈ 62 px à droite**.
- Hiérarchie : **N1** arc + produit débordant · **N2** rangée de nouveautés · **N3** recherche, titres, « View All ».

**Typographie**
Sans arrondie. Peu de grand texte : titres de section ≈ 19 px gras avec lien « voir tout » à droite ; accroche d'ouverture centrée sur 2 lignes, cap 25 px (6,5 %), 68 % de la largeur. Prix en couleur, plus gros que le nom.

**Rayons · ombres · densité · couleurs**
Cartes ≈ 28 aux côtés légèrement courbes ; boutons carrés très arrondis. Une grande ombre douce autour du téléphone, presque rien dans l'écran. Aéré. Vert #02714B, blanc, noir, menthe pâle.

**Gestes signature**
1. **G10** en-tête navy à vague. → `/`, `/compte`.
2. **G10** arc de bas d'écran avec produit débordant à droite. → `/` (invitation « Lancer une Tournée »).
3. Rangée à « + » à cheval. → `/` (« Mon habituel » + best-sellers).

**On n'en reprend pas** : **aucun élément de la marque de chaîne de café** (logo, sirène, vert, gobelets, nom des boissons), la photo, le champ de recherche.

---

### 07 · Stickers d'ingrédients et « Hot and ready »
`07-personnalisation-stickers-pret.png` · écran source 323 px

**Composition**
- Composition : titre centré, **6 stickers en zigzag sur 2 colonnes**, reliés par un trait pointillé fléché ; le gobelet (78 % de la largeur) occupe les 35 % du bas, **coupé par le bord**.
- Écran prêt : titre, produit (**70 % de la largeur, 46 % de la hauteur**), un bouton, un lien. Rien d'autre.
- Accueil de la même réf : grille 2 colonnes à cadres blancs.
- Hiérarchie écran prêt : **N1** produit · **N2** titre 2 lignes · **N3** bouton + lien.

**Typographie**
Titre « HOT AND READY » : lettrage découpé en capitales, rouge, cap 28 px (7 %), 62 % de la largeur, interligne ≈ 1,0. Chez nous en Anton il doit monter plus haut (cible 24 % de la largeur en corps). Étiquettes de stickers : gras 14, inclinées avec leur sticker.

**Rayons · ombres · densité · couleurs**
Stickers : détourage blanc **4 px**, largeur 85 à 100 px, rotation ±5 à 12°. Bouton principal **rectangle sans rayon**, 90 % × 57 px. Une seule ombre de contact sous le produit. Très aéré. 3 couleurs : blanc cassé #F3F4EF, rouge #E92B32, noir.

**Gestes signature**
1. **G11** stickers + pointillés 1 px fléchés. → `/produit/:id` (couches retirées qui « partent » en sticker), `/tournee` (les membres qui rejoignent).
2. **G12** écran prêt à 3 éléments, vapeur discrète. → `/suivi/:id` statut Prête.
3. Visuel géant coupé par le bord bas. → `/tournee` (intro), `/panier` vide.

**On n'en reprend pas** : les gobelets, la marque et son lettrage découpé, les photos détourées (nos stickers sont des couches SVG de `BurgerStack`).

---

### 08 · Titre géant derrière le produit, options en chips
`08-titre-contour-options-chips.png` · écran source 283 px

**Composition**
- Ouverture : visuel bord à bord, titre en haut, **feuille blanche sur les 27 % du bas**.
- Réglages : héros 40 % de la hauteur, **feuille blanche sur 60 %**, marge 21 px. Groupes séparés par un filet 1 px ; le 3ᵉ groupe s'estompe sous le CTA.
- Hiérarchie réglages : **N1** produit (34 % de la largeur) sur mot fantôme · **N2** « Customize » · **N3** groupes et chips, CTA.

**Typographie**
Grotesque très grasse étendue, capitales, blanche. 3 lignes centrées, cap 41 px (**10,5 %**), ligne la plus large **81 % de la largeur**, pas de ligne 53 px ; les gobelets mordent le bas de la 3ᵉ ligne. Sur l'écran de réglages : le même titre en **aplat quasi invisible (≈ 5 %)**, coupé aux deux bords. Titre de feuille 22, titres de groupe 18, chips 13.

> Écart avec `docs/DESIGN.md` : l'image montre un **aplat estompé**, pas un contour.

**Rayons · ombres · densité · couleurs**
Feuille ≈ 39 ; chips pilules **36 px de haut**, écart 6 à 8 ; CTA pilule **335 × 54 px**. Ombre : uniquement sous le CTA flottant. Aéré. Beige #E9E5D7, blanc, presque noir #232123.

**Gestes signature**
1. **G2** titre 3 lignes à 81 % de la largeur mordu par le visuel. → `/tournee`, `/` (retour du Chicken Club).
2. **G13** chips : non choisi = filet 1 px ; choisi = aplat beige, sans filet ; un filet entre groupes, pas de carte. → `/produit/:id` (boisson, « SANS … »), `/creneau`.
3. **G5** feuille à grand rayon + CTA flottant sur fondu. → `/produit/:id`.

**On n'en reprend pas** : la photo, le ciel, les mains, le badge « NEW » à étincelle.

---

### 09 · Burger éclaté
`09-burger-eclate-couches.png` · écran source ≈ 239 px

**Composition**
- Héros rouge sur **63 % de la hauteur**, bord à bord, avec une ligne de comptoir en bas ; feuille claire par-dessus.
- **7 couches** sur un axe vertical : pain, salade, tomate, oignon, fromage, steak, pain. Pas ≈ 56 px, **vide visible entre couches 13 à 23 px**, pain à 45 % de la largeur, pile ≈ 48 % de la hauteur d'écran, légères rotations différentes.
- Options : rangées de 60 px, libellé à gauche, stepper et case (33 px) à droite ; filet ; prix à gauche, bouton à droite.
- Carte : titre « Menu », ronds de catégorie Ø 67, cartes d'offre avec **pilule de prix à cheval sur le bord bas**.
- Hiérarchie fiche : **N1** pile éclatée · **N2** prix + « Add to Cart » · **N3** nom, retour, options.

**Typographie**
Grotesque grasse, casse mixte, sobre : nom 20 px de cap dans le héros, « Menu » 29 px (7,5 %), prix ≈ 34 px de corps. Le burger remplace le titre géant.

**Rayons · ombres · densité · couleurs**
Feuille ≈ 36 ; retour en carré arrondi à filet (50 px) ; CTA pilule 145 × 56. Ombres portées sous les couches seulement. Aéré. Rouge profond #861927 → #AA222F, blanc cassé, noir.

**Gestes signature**
1. **G3** éclatement réel, chaque ingrédient lisible isolément. → `/produit/:id` : état ouvert éclaté (écart ≥ 14 px), refermé à l'ajout au panier.
2. **G3** une rangée = un ingrédient, alignée avec sa couche. → `/produit/:id`.
3. **G8** pilule de prix à cheval sur le bas d'une carte rouge. → `/`, `/carte`.

**On n'en reprend pas** : les photos, la planche en bois, les noms de produits et de marques, les pictos pizza et taco.

---

### 10 · Tailles, suivi de livraison
`10-tailles-suivi-livraison-carte.png` · écran source 310 px

**Composition**
- Fiche : marge 30 px ; burger **85 % de la largeur**, 33 % de la hauteur ; bulle de quantité (≈ 105 px) **posée sur le bas droit du visuel** avec « + » et « − » en satellites ; trois ronds de taille ; prix en bas à gauche, boutons ronds à droite.
- Suivi : **carte sur 63 % de la hauteur**, bloc « heure / adresse » relié par un pointillé vertical, bande livreur sur 15 %.
- Hiérarchie suivi : **N1** trajet · **N2** délai et adresse · **N3** contact livreur.

**Typographie**
Géométrique fine. « **Beef** Burgers » : gras + maigre sur la même ligne, cap 25 px (6,5 %). Libellés 13 gris, valeurs 18 noir. Prix ≈ 32 de cap.

**Rayons · ombres · densité · couleurs**
Ronds Ø 69 au pas de 87 ; cartes ≈ 8 ; écrans à angles droits. Ombres très larges et pâles sous les ronds. Très aéré. Blanc, moutarde #FEBB41, noir #272727.

**Gestes signature**
1. **G6** bulle de quantité chevauchant le visuel. → `/produit/:id`.
2. **G14** itinéraire 4 px moutarde, épingle goutte Ø 56 au départ, mini burger à l'arrivée. → `/suivi/:id` livraison.
3. **G14** deux rangées « heure » / « adresse » reliées en pointillés. → `/suivi/:id`, `/creneau`.

**On n'en reprend pas** : la photo du burger, le fond de plan réel et ses noms de rues (aucune tuile), la photo et le nom du livreur (pas de gestion de flotte).

---

### 11 · Tableau de bord
`11-dashboard-kpi-graphique.png` · capture agrandie ≈ 1,43× (valeurs ramenées en px CSS)

**Composition**
- Barre latérale claire ≈ 222 px ; entrées au pas de 38, active = pilule blanche, **pas de couleur pleine**.
- Gouttière unique ≈ 9 px entre panneaux : tout s'emboîte.
- KPI ≈ 250 × 113 : libellé en haut, valeur en bas à gauche, **pastille de variation à droite** sur la même ligne.
- Graphique pleine largeur, puis tableau (rangées 44 px, en-têtes 11 px capitales, filets).
- Hiérarchie : **N1** barre du mois en cours · **N2** valeurs des KPI · **N3** tableau, navigation.

**Typographie**
Sans moyenne, aucune condensée. Titre d'écran ≈ 22 px. Valeurs ≈ 27 px. Corps 14. Contraste par la graisse, pas par la taille.

**Rayons · ombres · densité · couleurs**
Panneaux ≈ 14 ; barres arrondies en haut (≈ 7) ; filets 1 px, **aucune ombre**. Dense. Neutres + **un seul accent** corail #E36348 + vert pour la hausse.

**Gestes signature**
1. **G15** barres : largeur 52 % du pas, passées à ≈ 40 % de teinte, **la période courante pleine, seule étiquetée**, 4 lignes de grille. → `/gerant`.
2. **G15** valeur + pastille « ↑ 22,1 % » à filet. → `/gerant` (variation face à mardi dernier).
3. Tableau des dernières commandes à filets. → `/gerant`, `/gerant/carte`.

**On n'en reprend pas** : le dégradé rosé, le chrome de navigateur, l'encart « Upgrade to pro », le nom et le logo.

---

### 12 · File de commandes cuisine
`12-kds-file-commandes.png` · vue en perspective : **ratios seulement**

**Composition**
- Barre sombre à deux étages : rail d'icônes (≈ 7 % de la largeur) + menu ; zone de travail claire.
- « Order Queues » **en tout premier**, avant tout autre contenu.
- Ticket ≈ **1,8:1**, 3 visibles et le dernier coupé (la file continue).
- Hiérarchie ticket : **N1** anneau + statut · **N2** nom client · **N3** n° de commande, heure, table, nb d'articles.

**Typographie**
Sans compacte. Numéro petit et coloré par statut, nom en moyen, date en gris. (Pour nous, lisible à 2 m, le n° d'appel reste N1 en Anton.)

**Rayons · ombres · densité · couleurs**
Tickets ≈ 14 ; pilule interne ronde. Léger lavis de la couleur du statut en haut du ticket ; ombres faibles. Très dense. Brun noir #180B05, blanc, orange (en cuisson), vert (disponible).

**Gestes signature**
1. **G16** anneau de progression (Ø ≈ 16 % de la largeur du ticket, trait ≈ 10 % du Ø, % au centre). → `/cuisine` (temps écoulé / temps jusqu'au créneau).
2. **G16** lavis de statut sur le ticket plutôt qu'un badge de plus. → `/cuisine`, `/cuisine/comptoir`.
3. Pilule basse « statut · n articles ↗ ». → `/cuisine`.

**On n'en reprend pas** : la grille « Add to cart », les photos de plats, la perspective et le titre « KDS DASHBOARD », la signature de l'auteur, le multi-établissement.

---

## 3. Grammaire commune (ce que les références font toutes, en chiffres)

| Règle | Références | Proto aujourd'hui | Cible proposée (390 px) |
|---|---|---|---|
| Titre principal | 10 à 15 % de la largeur (00 : 58 px ; 08 : cap 41) | 28 px = 7,2 % partout | **56 à 64 px** sur les écrans vitrine (`/`, `/stars`, `/tournee`, prête) ; 28 à 32 sur les écrans utilitaires |
| Mot de fond | cap 60 à 118 px, **coupé** | ≈ 103 px, ajusté pour tenir | corps 160 à 200 px, aplat ton sur ton, sort des deux bords |
| Produit héros | 59 à 85 % de la largeur | 48 % (composer) | ≥ 62 % |
| Marge latérale | 21 à 30 px | 16 px | 20 à 24 px (16 conservé pour les grilles denses) |
| Feuille / héros | rayon 32 à 40, bord à bord | boîte 272 px encadrée de marges | héros bord à bord, feuille rayon 32 |
| Ombres | 0 dans l'écran (01, 02, 04, 11) | sur presque chaque carte | filet **ou** aplat ; ombre réservée aux flottants |
| Couleurs vives par écran | 1 à 2 + neutres | jusqu'à 4 ou 5 | rouge + moutarde ; les couleurs d'état seulement en cuisine et gérant |
| Barre d'action | 70 à 82 px de haut, 80 à 89 % | 56 px | 72 px, bille 72 × 52 |
| Débordement | au moins un élément coupé par écran | quasi aucun | **un débordement volontaire par écran client** |

Rayons proposés, 3 niveaux seulement : **12** (champs, tickets, tableaux) · **22** (cartes, tuiles) · **36** (feuilles, héros) ; pilules pour les boutons et chips.

## 4. Les 15 écrans

| Route | Réfs → gestes | Constat mesuré aujourd'hui | Cible : 3 niveaux et geste à construire |
|---|---|---|---|
| `/` | 00, 01, 04, 06 → G2, G7, G10, G17, G18 | 5 blocs empilés de même poids (bandeau, Stars, habituel, best-seller, catégories) ; le best-seller commence à y ≈ 550 sur 844 | N1 affiche du best-seller (≥ 50 % de la hauteur, titre 2 lignes mordu par la `BurgerStack`) · N2 « Mon habituel » en pile · N3 état du rush, Stars en une ligne |
| `/carte` | 00, 02, 04, 09 → G8, G19, G7 | en-têtes et filtres jusqu'à y ≈ 300 (35 %) ; cartes identiques de ≈ 106 px ; même 🍔 pour 8 produits | N1 nom Anton 28 + prix rouge (carte typographique de la maquette) · N2 une rangée débordante pour le best-seller · N3 tuiles de catégories, filtres |
| `/produit/:id` | 09, 08, 01, 03, 10 → G3, G1, G5, G6, G13 | burger 186 px (48 %), couches collées (`spread` 4) ; titre en contour à 20 % masqué par le burger ; héros encadré | N1 burger éclaté ≥ 62 %, héros bord à bord ≥ 55 % de la hauteur, mot géant coupé · N2 nom + prix · N3 feuille : chips « SANS », pilules, quantité. Sans couches : variante G1 répétée (02) |
| `/panier` | 05, 02 → G9, G4 | 3 cartes identiques + 2 boutons pleine largeur (pied ≈ 144 px, 17 %) ; total sous la ligne de flottaison | N1 total en carte encochée · N2 barre ››› « Commander pour moi » ; Tournée en action secondaire non pleine · N3 lignes sans cartes sur panneau navy, récompenses |
| `/creneau` | 08, 10 → G13, G14 | grille 3 × 4 dont 4 tuiles « Passé » ; CTA désactivé rose pâle | N1 **heure promise en 96 px** · N2 créneaux libres en chips, passés réduits à une ligne · N3 retrait / livraison, bloc adresse relié |
| `/paiement` | 05, 02 → G9, G4 | bandeau bleu, carte récap, carte navy, carte moutarde : seul le haut du 1ᵉʳ moyen de paiement dépasse | N1 montant · N2 barre « Payer ››› » 72 px · N3 moyens de paiement visibles sans défiler, récap replié, « simulé » en une ligne |
| `/suivi/:id` | 07, 10, 00 → G12, G14 | n° d'appel déjà fort (96 px) mais enfermé dans une carte, suivi de 3 cartes ; écran prêt : titre, disque emoji, carte blanche, ★ décoratives | En cours : N1 n° d'appel bord à bord · N2 « J'arrive » · N3 frise, détail. Prête : 3 éléments (titre ≥ 96 px, burger SVG ≥ 60 %, n°). Livraison : carte sur ≥ 50 %, bloc relié |
| `/stars` | 00, 04 → G17, G7, G18 | carte navy puis liste de cartes ; barres de progression répétées 3 fois | N1 solde en ≥ 128 px · N2 récompense atteignable en pile · N3 paliers, historique à filets |
| `/tournee` | 08, 07, 04 → G2, G11, G7, G18 | intro : pastilles d'initiales centrées + 3 cartes numérotées identiques | N1 titre d'affiche à 81 % · N2 membres reliés en pointillés, burger de chacun en sticker incliné · N3 QR, lien, total |
| `/compte` | 06, 00, 11 → G10, G19 | 5 cartes à la suite, carte Stars dupliquée de l'accueil | N1 prénom Anton sous vague navy · N2 commande en cours ou habituel · N3 commandes passées en lignes à filets ; mot « YANKEE. » en pied |
| `/cuisine` | 12 → G16 | titre + bande de charge : le 1ᵉʳ ticket commence à y = 358 sur 900 (40 %) ; ≈ 1,5 ticket visible par colonne | N1 n° d'appel + anneau · N2 modifs en rouge · N3 nom, badges. En-tête ≤ 15 % de la hauteur, charge en une ligne, ≥ 2 tickets entiers par colonne |
| `/cuisine/comptoir` | 12, 07 → G16, G12 | une carte de 416 px, **≈ les deux tiers de la zone vides** | N1 n° prêt en ≥ 200 px sur la moitié gauche · N2 « Remis » · N3 livraisons en file à droite |
| `/gerant` | 11 → G15 | 4 KPI à pastilles de remplissage ; 18 barres toutes étiquetées ; 5 disques emoji ; 4 couleurs vives | N1 commissions économisées (seul KPI mis en avant, plus large) · N2 barre 12:30 pleine contre mardi dernier · N3 KPI avec variation, tableau, top 5 en barres sans disques |
| `/gerant/rush` | 11, 12 → G15, G16 | 11 cartes identiques en 3 rangées, une rangée entière de créneaux passés | N1 Pause (ou compte à rebours) · N2 créneaux à venir en **colonnes de jauge** sur un axe horaire · N3 passés repliés, livraison |
| `/gerant/carte` | 00, 11 → G19, G8 | tableau correct mais disque emoji + description tronquée à chaque ligne | N1 ruptures · N2 nom + interrupteur · N3 prix alignés en colonnes (Seul, Menu), sans visuel |

Écrans sans référence directe (`/creneau`, `/stars`, `/compte`, `/gerant/rush`, `/cuisine/comptoir`) : les cibles sont **dérivées** des gestes voisins, à valider sur maquette.

## 5. Liste « anti-AI-slop » du projet

Chaque tic : où il est, puis la règle de remplacement. Chemins relatifs à `src/`.

1. **Une seule recette de carte.** `components/ui/Card.tsx:10` (`rounded-card border bg-surface shadow-soft`), 38 `<Card>` dans 18 fichiers, recopiée à la main dans `components/ProductCard.tsx:33`, `features/menu/HomeScreen.tsx:36`, `features/menu/CartLineRow.tsx:24`, `features/menu/CartScreen.tsx:148`, `features/admin/DashboardScreen.tsx:40`, `features/admin/RushSlotCard.tsx:40`. → Une liste est faite de **lignes à filets** ; la carte est réservée à un objet qu'on manipule. Au plus 2 styles de conteneur par écran.
2. **Ceinture et bretelles** : filet **et** ombre floue sur le même bloc (mêmes fichiers). → L'un ou l'autre ; ombre seulement sur ce qui flotte (barre, feuille, toast).
3. **Halo dégradé générique** : `index.css:113-117`, appliqué par `components/PhoneFrame.tsx:17` et `components/NotFound.tsx:12`. → Aplat navy ou crème, éventuellement les rayures et ★ du disque de la maquette.
4. **Emojis en guise de produits.** `components/ProductCard.tsx:9-17` ; le même 🍔 pour 8 burgers (`data/menu.ts:72-138`), une 🐔 vivante pour le poulet pané (`data/menu.ts:117-148`), ✌️ et 📦 en visuels géants (`features/menu/BestSellers.tsx:36`). → `BurgerStack` miniature par recette (elle existe déjà et distingue chaque produit) ; pictos SVG au trait pour les sides et desserts ; sinon carte typographique (G19).
5. **Emojis posés au hasard** : `features/menu/ComposerScreen.tsx:172` (🍟), `features/menu/HomeScreen.tsx:117` (catégories), `features/checkout/HotAndReady.tsx:45` (🍔), `features/checkout/DeliveryMap.tsx:63` (🛵), `features/admin/DashboardScreen.tsx:72` (⏰), `features/kitchen/CounterScreen.tsx:66` (🛎️), `features/admin/MenuAdminScreen.tsx:77`. → Zéro emoji dans l'interface : SVG maison ou lucide.
6. **Étoiles décoratives semées** : deux par disque (`components/ProductCard.tsx:12-13`), filigranes `components/StarsCard.tsx:40`, `features/checkout/TrackingScreen.tsx:90`, `features/checkout/HotAndReady.tsx:21-22`. → ★ = monnaie de fidélité uniquement. Motif d'étoiles : un seul endroit, la carte Stars.
7. **Titre géant timide.** `components/GiantTitle.tsx:23` plafonne et ajuste le mot pour qu'il tienne ; `features/menu/ComposerScreen.tsx:107` le met en contour 1,5 px à 20 %, illisible derrière le burger ; même logique `features/menu/BestSellers.tsx:35`, `features/group/GroupIntro.tsx:48`. → Le mot **doit** sortir du cadre, en aplat ton sur ton.
8. **Même en-tête sur tous les écrans** : `components/ClientScreen.tsx:36` (28 px), `components/StaffPage.tsx:16` (40 px + sous-titre gris). → Deux gabarits : affiche (titre 56 à 64) et utilitaire. L'écran prêt, le composer et la cuisine n'ont pas besoin de titre de page.
9. **Anton partout, donc nulle part.** La règle « 2 titres Anton visibles au plus » (`docs/DESIGN.md`) n'est pas tenue : accueil (titre, palier, solde, mot géant, nom), `/cuisine` (`components/OrderTicket.tsx:40-42`, `features/kitchen/SlotLoadStrip.tsx:26-27`), `/gerant/rush` (`features/admin/RushSlotCard.tsx:48` × 11). → Par écran : 1 titre Anton + 1 famille de chiffres ; le reste en DM Sans tabulaire.
10. **Sur-libellé en petites capitales espacées à chaque section** : `features/menu/HomeScreen.tsx:40`, `features/menu/CartScreen.tsx:117`, `features/loyalty/StarsScreen.tsx:99`, `features/account/AccountScreen.tsx:97`, `features/checkout/PaymentScreen.tsx:116`, `features/group/GroupLive.tsx:98`, `components/StarsCard.tsx:43`. → Supprimer quand le contenu se nomme seul ; sinon le sur-titre à filet rouge de la maquette, une fois par écran.
11. **Boîtes en pointillés comme remplissage** : `features/menu/ComposerScreen.tsx:170`, `features/menu/CartScreen.tsx:140`, `features/group/GroupLive.tsx:112` et `:138`, `features/kitchen/KitchenScreen.tsx:106`, `features/kitchen/CounterScreen.tsx:103`. → Le pointillé signifie un **trajet ou un lien** (G11, G14) ; l'upsell devient une pilule pleine ; une colonne vide reste vide, avec une ligne de texte.
12. **Bandeaux pastel empilés** : `features/menu/StatusBanner.tsx:53`, `features/menu/HomeScreen.tsx:88`, `features/checkout/PaymentScreen.tsx:108` (bleu) et `:145`, `features/menu/ComposerScreen.tsx:177`, `features/checkout/SlotScreen.tsx:141` et `:160`. → Un message d'état par écran, intégré à la composition (bandeau incliné G18 pour le rush).
13. **Centrage systématique** : `features/checkout/HotAndReady.tsx:20`, `features/group/GroupIntro.tsx:47`, `features/checkout/TrackingScreen.tsx:89`, `features/kitchen/ReadyCard.tsx:24`, `features/menu/HomeScreen.tsx:115` et `:129`. → Ferré à gauche par défaut ; centré seulement pour une affiche à 3 éléments.
14. **Grilles de tuiles clonées** : catégories 3 × 2 (`features/menu/HomeScreen.tsx:109-120`), trois étapes numérotées identiques (`features/group/GroupIntro.tsx:14-18` et `:58-70`). → Bande coupée à droite (G8) ; les étapes deviennent un seul trajet en pointillés.
15. **Quatuor de KPI par défaut** : `features/admin/DashboardScreen.tsx:27-36` et `:104-130`, avec des pastilles sans information (« En direct », « Frais inclus »). → Une pastille = une variation chiffrée, ou rien ; un KPI dominant.
16. **Rouge dilué** : entrée de navigation active en rouge avec ombre CTA (`components/StaffShell.tsx:59`) à côté d'un bouton primaire rouge ; « +» d'ajout, prix, liens et bandeaux rouges sur le même écran. → Rouge = l'action principale et le retard. Navigation active neutre (réf. 11).
17. **Deux boutons pleine largeur empilés** : `features/menu/CartScreen.tsx:67-80`. → Une barre G4 + un lien ou bouton compact.
18. **Entrée « fondu + montée » en cascade** : `features/menu/BestSellers.tsx:29-31`. → Le mouvement est réservé aux gestes métier : couches qui tombent, couche retirée, compteur d'étoiles, ticket « J'arrive ».

**À garder** (déjà propre au projet) : les tokens navy / rouge / moutarde / crème, le dessin SVG de `BurgerStack`, le n° d'appel géant du suivi, les états « retard » et « J'arrive » de la cuisine, la phrase de lecture du graphique gérant (« 8 commandes contre 15 mardi dernier »).

## 6. À arbitrer avant de coder

1. **Visuels** : `docs/DESIGN.md` impose « emoji sur disque navy + ★ ». Cette analyse propose de le remplacer (tics 4 à 6). Recommandation : `BurgerStack` miniature + pictos SVG.
2. **Titre de fond** : contour (écrit dans `docs/DESIGN.md`) ou aplat ton sur ton (ce que montrent 01, 02, 08) ? Recommandation : aplat.
3. **Règle des 2 titres Anton** : la reformuler « 1 titre + 1 famille de chiffres » pour que la cuisine puisse l'appliquer.
4. **Bandeau défilant** (G18) : repris de la maquette mais absent de `docs/DESIGN.md` ; à ajouter, avec arrêt sous `prefers-reduced-motion`.
5. **Burger éclaté** (G3) : à 390 × 844, un héros de 55 % pousse les options sous la ligne de flottaison. Recommandation : éclaté à l'ouverture, resserré au défilement.
