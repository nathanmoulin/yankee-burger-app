# Yankee Burger · l'app — Design

> **Direction retenue : A « L'Affiche ».** La source de vérité est [design-system/yankee-burger/MASTER.md](../design-system/yankee-burger/MASTER.md) (gestes, typo, surfaces client / cuisine / gérant, mouvement, contrastes). En cas d'écart avec ce document, MASTER.md l'emporte.
> Contexte : [REFS-ANALYSE.md](design/REFS-ANALYSE.md) · [DIRECTIONS.md](design/DIRECTIONS.md). Les écrans ne sont pas encore refondus selon la direction A.

## Références → décisions
| Référence | On retient | Appliqué à | On ne reprend pas |
|---|---|---|---|
| `references/00-maquette-site-yankee.html` | **la marque** : navy `#0F1A3C`, rouge `#E3262E`, moutarde `#F4B740`, crème `#F7F0E4` ; titres Anton en capitales ; accent manuscrit Caveat (« Un max de ») ; logo burger SVG ; ton « Un max de goût » | partout (tokens, titres, logo) | rien de la marque ; **ses photos sont reprises en local** (`src/assets/photos/`) |
| `references/01-produit-typo-geante-sombre.png` | titre produit géant en capitales derrière le visuel ; bas de fiche sombre avec prix et CTA pilule | Composer, Accueil (best-seller du jour) | photo de personne, la marque de la réf |
| `references/02-carrousel-categories-slide-to-pay.png` | tuiles de catégories à contour ; barre de paiement basse avec chevrons « ››› » | Carte, barre de navigation | illustrations vectorielles de la réf |
| `references/03-tailles-pilules-quantite.png` | sélecteur vertical en pilules, quantité centrale | Composer (Seul/Menu, Simple/Double) | le bleu, le gobelet |
| `references/04-cartes-collections-empilees.png` | cartes colorées empilées et inclinées, liste « collection » avec visuel débordant | Accueil (best-sellers), Carte | les packagings de marques |
| `references/05-panier-total-paiement.png` | panier à grosses pastilles de prix, carte « Total » arrondie, bouton « Payer ››› » | Panier, Paiement | la palette bordeaux |
| `references/06-accueil-vague-recommandations.png` | en-tête à vague, rangée horizontale « Pour toi » | Accueil (« Mon habituel ») | **le logo et la marque d'une chaîne de café** (aucun élément repris) |
| `references/07-personnalisation-stickers-pret.png` | ingrédients en stickers reliés par des pointillés ; écran final « HOT AND READY » en grande typo | Composer (couches retirables), Suivi (écran « Prête ») | les gobelets et la marque de la réf |
| `references/08-titre-contour-options-chips.png` | titre en contour derrière le produit ; groupes d'options en chips | Composer (boisson, couches) | la photo |
| `references/09-burger-eclate-couches.png` | **burger éclaté couche par couche**, options à cocher dessous | **Composer : `BurgerStack`, le « wow » F1** | les photos ; les noms de produits de la réf |
| `references/10-tailles-suivi-livraison-carte.png` | carte avec trajet et livreur, bloc heure + adresse | Suivi (variante livraison, carte SVG stylisée) | une vraie carte (aucune tuile distante) |
| `references/11-dashboard-kpi-graphique.png` | sidebar claire, cartes KPI avec pastille de variation, barres avec la barre du moment en couleur pleine, tableau des commandes | Tableau de bord gérant | le dégradé rosé |
| `references/12-kds-file-commandes.png` | file de commandes en cartes avec anneau de progression, sidebar sombre | Écran cuisine (fond navy, tickets) | la grille de produits « Add to cart » |

## Direction
Diner américain contemporain, à la manière de la maquette du site : crème chaleureuse, navy profond, un rouge qui pousse à l'action, de la moutarde pour la récompense. Typo **Anton** très grande et condensée pour les titres et les numéros d'appel, DM Sans pour tout le reste. Côté client : généreux, tactile, animé. Côté cuisine : contraste fort sur navy, lisible à 2 mètres. Côté gérant : clair, dense, sobre.

## Tokens (miroir de `src/index.css`)
- Couleurs : primaire rouge `#E3262E` (50 `#FCEBEC` / 100 `#FAD8D9` / 600 `#C32128`), accent moutarde `#F4B740` (50 / 600), fond crème `#F7F0E4`, crème-2 `#EFE4D1`, encre `#14141A`, **navy** `#0F1A3C` / navy-2 `#18265A` / navy-3 `#2A3A74`, paliers `tier-rookie` `#9AA3BD` · `tier-yankee` `#F4B740` · `tier-legend` `#E3262E`, états success / warning / danger / info.
- Ingrédients (réservés à `BurgerStack`) : `bread`, `patty`, `crispy`, `veggie`, `bacon`, `salad`, `tomato`, `onion`, `pickle`, `mushroom`, `sauce`.
- Typo : `font-sans` DM Sans (corps), **`font-display` Anton** (titres, prix, n° d'appel, toujours `uppercase`), `font-script` Caveat (un accent par écran au maximum). Corps 12/14/16/20/28 ; display `text-display-xs` 40 · `-sm` 64 · `-md` 96 · `-lg` 128 · `-bg` 216 ; cuisine `text-kds-call` 82 · `-line` 22 · `-mod` 21.
- Texte sur navy : `cream`, `cream-muted`. Texte d'état sur fond clair : `success-ink`, `warning-ink`, `danger-ink`, `info-ink`, `accent-ink`.
- Par surface : rayons `rounded-client-*` / `rounded-kds-*` / `rounded-admin-*`, ombres `shadow-client-*` / `shadow-kds-*` / `shadow-admin*` (détail dans MASTER.md).
- Contrastes : `node scripts/check-contrast.mjs`.
- Rayons : carte 22 px · panneau 28 px · téléphone 44 px · pilules `rounded-full`. Ombres : `soft`, `lift` (navy diffuse), `cta` (rouge sous les boutons primaires).
- Espacement : multiples de 4 px.

## Composants
`Button` (primary rouge avec `shadow-cta` / navy / ghost / danger ; tailles sm, md, xl pleine largeur) · `Badge` (statuts de commande + tags produit) · `Card` · `Avatar` (initiales) · `Modal` · `Sheet` (feuille basse) · `Tabs` · `Segmented` · `Switch` · `Stepper` · `EmptyState` · `Toast` · `ProgressBar` · `Countdown` · métier : `PhoneFrame`, `ClientTabBar`, `CartBar`, `StaffShell`, **`BurgerStack`**, `ProductCard`, `StarsCard`, `SlotPill`, `OrderTicket`, `OrderTimeline`, `DemoPanel`.

### BurgerStack (la signature)
Chaque `LayerKind` a une forme et une couleur tirée des tokens (pain = moutarde foncée en dôme, steak = brun navy chaud arrondi, cheddar = moutarde en nappe débordante, salade = vert en vague, tomate = rouge en tranche, oignons = anneaux crème, sauce = filet). Les couches sont des `div` arrondies ou des SVG simples, **sans image**. Éclaté à l'ouverture, resserré au défilement. Entrée : les couches tombent de haut en bas (spring, 60 ms de décalage). Retrait : la couche glisse sur le côté et la pile se resserre. `prefers-reduced-motion` : pas de chute, apparition directe.

## Règles d'usage
- Un seul bouton primaire rouge par zone ; les CTA du client sont en bas de l'écran, pleine largeur.
- Statuts = `Badge` cohérents : Programmée (info), À lancer (warning), En préparation (navy), Prête (success), Retard (danger).
- Cartes : fond `surface`, bordure `line`, ombre `soft` ; sur fond navy : `navy-2` sans bordure.
- Titres Anton toujours en capitales ; par écran, 1 titre et 1 famille de chiffres Anton. Mot de fond géant en aplat ton sur ton.
- Visuels : photo du restaurant quand le produit en a une (`ProductVisual`, `src/data/photos.ts`) ; sinon emoji sur disque navy, **transitoire** (à remplacer par `BurgerStack` miniature et pictos SVG). Avatars en initiales ; icônes lucide-react.
- Le rôle client vit dans le cadre de téléphone ; ne jamais dépasser 390 px de large dedans.

## Interdits
Lorem ipsum · photo attachée à un produit que la maquette ne nomme pas · images distantes (y compris Google Fonts : les polices viennent de `@fontsource`) · couleurs en dur · plus de 3 couleurs vives par écran · ombres lourdes · logo ou nom de marque des références.
