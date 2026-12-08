# Yankee Burger · Design System · MASTER

Source de vérité de la direction **A « L'Affiche »**, choisie le 4 décembre 2026.
Tokens : bloc `@theme` de `src/index.css` (miroir documentaire : `assets/design-tokens.json`).
Origine des gestes : [REFS-ANALYSE.md](../../docs/design/REFS-ANALYSE.md) · planche : [direction-A.png](../../docs/design/directions/direction-A.png).
Un fichier `pages/<écran>.md`, s'il existe, l'emporte sur celui-ci.

## Direction

Diner américain contemporain, généreux, pas « startup SaaS ». Un héros par écran : **le produit**. Axe central, blocs pleine largeur, superpositions, mots géants coupés aux bords.

| Surface | Intention | Variance · mouvement · densité |
|---|---|---|
| Client (390 px) | affiche : donner faim, commander vite | haute · moyen · aérée |
| Cuisine (1440, à 2 m) | passe : voir le numéro, l'heure, l'alerte | faible · minimal · haute |
| Gérant | sobre : un chiffre, une courbe, un tableau | faible · minimal · haute |

## Couleurs

| Rôle | Token | Valeur |
|---|---|---|
| Fond | `bg` / `cream` | `#F7F0E4` |
| Fond secondaire | `cream-2`, `surface-2` | `#EFE4D1`, `#EEE7DC` |
| Carte | `surface` | `#FFFFFF` |
| Fond sombre | `navy`, `navy-2`, `navy-3` | `#0F1A3C`, `#18265A`, `#2A3A74` |
| Action | `primary`, `primary-600` | `#E3262E`, `#C32128` |
| Récompense, heure | `accent` | `#F4B740` |
| Texte | `ink`, `ink-2`, `ink-3` (discret) ; sur navy `cream`, `cream-muted` | `#14141A`, `#585657`, `#66625F`, `#F7F0E4`, `#B7BCCF` |
| Paliers | `tier-rookie`, `tier-yankee`, `tier-legend` | `#9AA3BD`, `#F4B740`, `#E3262E` |
| États (aplats, pictos) | `success`, `warning`, `danger`, `info` | inchangés |
| États en texte sur fond clair | `success-ink`, `warning-ink`, `danger-ink`, `info-ink`, `accent-ink` | `#11693A`, `#9C420B`, `#B4232A`, `#1B5BB5`, `#7A5200` |

Règles de contraste :
- **Crème sur navy : 15,03.** Libre.
- **Rouge sur crème : 4,05.** Gros texte (≥ 24 px, ou ≥ 19 px gras) et éléments d'interface. En petit : `text-primary-600` (5,20).
- **Moutarde sur navy : 9,48.** Libre. Moutarde sur crème : 1,59, jamais en texte (`accent-ink`).
- Rouge sur navy : 3,72, gros texte seulement.
- `navy-2` sur `navy` (1,19) : décor, jamais d'information.
- Aplats `success` et `warning` : texte `ink`, pas blanc.
- `ink-3` (5,33 sur crème, 4,80 sur `cream-2`) : texte discret sur fond clair. Sur navy : 2,82, jamais en texte (utiliser `cream-muted`).

## Typographie

`font-display` Anton, toujours `uppercase` · `font-sans` DM Sans · `font-script` Caveat, un accent par écran au plus. Polices locales (`@fontsource`).

| Classe | Taille | Usage |
|---|---|---|
| `text-display-bg` | 216 px | mot de fond coupé aux bords (décor, `aria-hidden`) |
| `text-display-lg` | 128 px | titre d'affiche (Accueil), n° d'appel au comptoir et sur « Prête » |
| `text-display-md` | 96 px | mot géant d'une fiche produit, n° de commande côté client |
| `text-display-sm` | 64 px | horloge cuisine, solde ★, titres de célébration |
| `text-display-xs` | 40 px | nom de produit sur la feuille, prix mis en avant |
| `text-title` | 28 px | titre d'écran utilitaire (en-tête client), en Anton |
| `text-kds-call` | 82 px | n° d'appel sur un ticket cuisine |
| `text-kds-line` | 22 px | ligne de commande en cuisine |
| `text-kds-mod` | 21 px | « SANS … » en cuisine, sur fond rouge |

Corps : 16 px, minimum 12 px pour une légende. Une règle : **1 titre Anton + 1 famille de chiffres Anton** par écran.
Mot de fond : aplat ton sur ton (pas de contour).

## Formes et profondeur, par surface

| | Client | Cuisine | Gérant |
|---|---|---|---|
| Rayons | `rounded-client-sm` 12 · `-md` 22 · `-lg` 36 (feuille) · `rounded-full` (pilules) | `rounded-kds-sm` 6 · `-md` 12 (ticket) | `rounded-admin-sm` 6 · `-md` 10 |
| Ombres | `shadow-client-float` (feuille, barre), `shadow-client-sticker` (pastille, autocollant), `shadow-cta` | **aucune profondeur** ; anneaux d'état `shadow-kds-alert` (rouge), `shadow-kds-new` (moutarde) | `shadow-admin` ; `shadow-admin-pop` pour menus et modales |
| Séparation | superposition et aplats | aplats navy / navy-2, bandeau d'état | filets `line` |
| Hauteurs | cible `h-touch` 44 · barre d'action `h-bar` 72 · navigation `h-nav` 56 | action `h-kds-action` 52 | cible 44 |

Une carte posée à plat n'a pas d'ombre. Marges client : 20 à 24 px ; espacements multiples de 4.
`rounded-card`, `rounded-[var(--radius-panel)]`, `shadow-soft` et `shadow-lift` restent en place pour les écrans actuels ; les remplacer écran par écran lors de la refonte.

## Photos et visuels

- Photos du restaurant, **locales** (`src/assets/photos/`, déclarées dans `src/data/photos.ts`), extraites de la maquette du site.
- Une photo n'est attachée à un produit que si la maquette le nomme : `yankee`, `frites`. Les burgers bœuf et poulet non identifiés illustrent leur **catégorie**.
- Elles ont un fond papier opaque : les présenter en bloc cadré ou en vignette ronde. Pas de détourage simulé, pas de mot géant « derrière » une photo.
- `BurgerStack` reste le visuel du Composer ; la photo s'ouvre par « En vrai ».
- Cible de la refonte : plus d'emoji comme visuel. Sans photo : `BurgerStack` en miniature ou picto SVG.

## Gestes signature

| Geste | Où |
|---|---|
| Titre d'affiche mordu par le produit (G2) + mot de fond (G1) | Accueil, fiche produit, « Prête » |
| Burger éclaté couche par couche (G3) | Composer |
| Feuille à grand rayon montant sur le héros (G5) | Composer, Suivi |
| Barre d'action pilule avec « ››› » (G4) | tous les CTA client, tickets cuisine |
| Cartes empilées (G7) | « Mon habituel », collections |
| Ruban incliné et pastille prix (G18), **fixes** | Accueil |
| Chips groupées par filets (G13) | Composer, Carte |
| Pilule de quantité à côté de la barre d'action (G6) | Composer, Panier |
| Pilule de navigation navy flottante (icônes seules, disque crème) + bouton Panier rouge détaché, posés sur un fondu du fond : le contenu défile dessous | écrans à navigation |
| Panneau navy encoché + carte « Total » (G9) | Panier, Paiement |
| Tuiles de catégorie à filet, bande coupée (G8) | Carte, Accueil |
| Lignes typographiques à filets, nom et prix en Anton (G19) | Carte |
| File de tickets à anneau de progression (G16) | Cuisine |
| KPI + barre du moment saturée + tableau (G15) | Gérant |

**Un seul débordement volontaire par écran client.** Aucun écran client au-delà de 390 px.

## Écrans de référence

- **Accueil :** affiche best-seller sur navy, « Un max de » (Caveat), ruban du rush, « Mon habituel » en pile, solde ★. Catégories et Tournée sous la ligne de flottaison.
- **Composer :** héros navy, burger éclaté à l'ouverture et resserré au défilement, feuille crème `client-lg`, puces « SANS », formule, boisson, barre `h-bar`.
- **Panier :** en-tête clair (titre, compteur), panneau navy encoché jusqu'en bas, lignes sans cartes, carte « Total » toujours visible, barre ››› et tuile « Tournée » côte à côte.
- **Cuisine « Le Passe » :** en-tête d'une ligne (horloge, charge des créneaux), 4 colonnes égales, ticket = bandeau d'état, `text-kds-call`, anneau de minutes, lignes, une action.

## Mouvement

- Couches du burger : ressort, décalage `--stagger-layer` 60 ms, total ≤ 500 ms, interruptible.
- Feuilles : `ease-drawer`, `--duration-sheet`. Entrées : `ease-enter`, `--duration-ui`. Sortie plus rapide que l'entrée.
- Pression : `scale(0.97)`, `--duration-press`.
- N'animer que `transform` et `opacity` ; 1 à 2 éléments par vue.
- Cuisine : pulsation sur « nouveau » et « J'arrive » seulement (`animate-alert`).
- `prefers-reduced-motion` : fondus, aucune chute ni translation.
- Aucun défilement infini (le bandeau de la maquette reste fixe).

## Décisions

| Date | Décision |
|---|---|
| 2026-12-04 | Direction A retenue face à B « Le Bon » |
| 2026-12-04 | Vaut accord sur : `BurgerStack` et SVG au lieu des emojis, mot de fond en aplat, « 1 titre + 1 famille de chiffres », bandeau fixe, burger éclaté puis resserré |
| 2026-12-04 | Photos originales intégrées (remplace « pas d'image dans le proto ») |
| 2026-12-04 | Aucun token existant renommé |
| 2026-12-04 | `ink-3` passe de `#918D89` à `#66625F` (validé) ; seule valeur existante modifiée |
| 2026-12-04 | Les deux burgers non identifiés restent sur les bannières de catégorie, attribués à aucun produit |
| 2026-12-08 | 4 onglets sans libellé visible ; le bouton Panier remplace la barre « articles · total » ; « Mon compte » passe par l'avatar de l'Accueil |

## À ne pas faire

Brutalisme (angles à 0) · palette hors charte · Google Fonts ou image distante · dégradés génériques · cartes toutes identiques · ombres floues partout · emoji comme icône · centrage systématique · photo collée sur un produit non identifié · texte moutarde sur crème · blanc sur vert ou orange.

## En attente

- Refonte des écrans selon « Écrans de référence » (`/design:ui`).
- Droit d'usage des photos à confirmer avec le restaurant.

## Contraste de toutes les paires

Généré par `node scripts/check-contrast.mjs --md`.

| Texte | Fond | Ratio | Usage (seuil) | Verdict |
|---|---|---|---|---|
| `cream` | `navy` | 15,03 | texte (4,50) | OK |
| `cream` | `navy-2` | 12,67 | texte (4,50) | OK |
| `cream` | `navy-3` | 9,48 | texte (4,50) | OK |
| `cream-muted` | `navy` | 9,01 | texte (4,50) | OK |
| `cream-muted` | `navy-2` | 7,59 | texte (4,50) | OK |
| `cream-muted` | `navy-3` | 5,68 | texte (4,50) | OK |
| `accent` | `navy` | 9,48 | texte (4,50) | OK |
| `accent` | `navy-2` | 7,99 | texte (4,50) | OK |
| `navy` | `bg` | 15,03 | texte (4,50) | OK |
| `navy` | `surface` | 17,03 | texte (4,50) | OK |
| `navy` | `accent` | 9,48 | texte (4,50) | OK |
| `navy` | `cream-2` | 13,53 | texte (4,50) | OK |
| `ink` | `bg` | 16,20 | texte (4,50) | OK |
| `ink` | `surface` | 18,35 | texte (4,50) | OK |
| `ink` | `surface-2` | 14,94 | texte (4,50) | OK |
| `ink` | `accent` | 10,22 | texte (4,50) | OK |
| `ink-2` | `bg` | 6,43 | texte (4,50) | OK |
| `ink-2` | `surface` | 7,28 | texte (4,50) | OK |
| `ink-2` | `surface-2` | 5,93 | texte (4,50) | OK |
| `ink-3` | `bg` | 5,33 | texte (4,50) | OK |
| `ink-3` | `surface` | 6,04 | texte (4,50) | OK |
| `ink-3` | `surface-2` | 4,92 | texte (4,50) | OK |
| `ink-3` | `cream-2` | 4,80 | texte (4,50) | OK |
| `surface` | `primary` | 4,58 | texte (4,50) | OK |
| `surface` | `primary-600` | 5,88 | texte (4,50) | OK |
| `surface` | `navy` | 17,03 | texte (4,50) | OK |
| `primary` | `surface` | 4,58 | texte (4,50) | OK |
| `primary-600` | `bg` | 5,20 | texte (4,50) | OK |
| `primary-600` | `primary-50` | 5,11 | texte (4,50) | OK |
| `primary` | `bg` | 4,05 | gros (3,00) | OK |
| `primary` | `navy` | 3,72 | gros (3,00) | OK |
| `primary` | `bg` | 4,05 | ui (3,00) | OK |
| `success-ink` | `bg` | 5,97 | texte (4,50) | OK |
| `success-ink` | `success-50` | 6,03 | texte (4,50) | OK |
| `warning-ink` | `bg` | 5,80 | texte (4,50) | OK |
| `warning-ink` | `warning-50` | 5,90 | texte (4,50) | OK |
| `danger-ink` | `bg` | 5,77 | texte (4,50) | OK |
| `danger-ink` | `danger-50` | 5,72 | texte (4,50) | OK |
| `info-ink` | `bg` | 5,77 | texte (4,50) | OK |
| `info-ink` | `info-50` | 5,74 | texte (4,50) | OK |
| `accent-ink` | `bg` | 6,11 | texte (4,50) | OK |
| `accent-ink` | `accent-50` | 6,24 | texte (4,50) | OK |
| `ink` | `success` | 5,93 | texte (4,50) | OK |
| `ink` | `warning` | 6,02 | texte (4,50) | OK |
| `navy` | `tier-rookie` | 6,77 | texte (4,50) | OK |
| `success` | `navy` | 5,51 | ui (3,00) | OK |
| `warning` | `navy` | 5,59 | ui (3,00) | OK |
| `accent` | `navy` | 9,48 | ui (3,00) | OK |
| `ink-3` | `navy` | 2,82 | texte courant, interdit | décor seulement |
| `primary` | `bg` | 4,05 | texte courant, interdit | gros texte seulement |
| `accent` | `bg` | 1,59 | texte courant, interdit | décor seulement |
| `success` | `surface` | 3,09 | texte courant, interdit | gros texte seulement |
| `warning` | `surface` | 3,05 | texte courant, interdit | gros texte seulement |
| `danger` | `surface` | 3,91 | texte courant, interdit | gros texte seulement |
| `info` | `surface` | 3,87 | texte courant, interdit | gros texte seulement |
| `surface` | `success` | 3,09 | texte courant, interdit | gros texte seulement |
| `surface` | `warning` | 3,05 | texte courant, interdit | gros texte seulement |
| `navy-2` | `navy` | 1,19 | texte courant, interdit | décor seulement |

48 paires autorisées, 0 échec(s).
