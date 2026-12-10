# Guide de reprise pour Claude Code

Ce guide permet à une autre session de Claude Code de reprendre le projet sans l'historique des conversations. Lis-le en entier avant de toucher au code, puis [CLAUDE.md](CLAUDE.md), qui reste la référence pour les règles.

État au 10 décembre 2026 : dernier commit de code `689b4bd` (fondu sous la barre de navigation), site en ligne et à jour.

---

## 1. Le projet

Prototype de démonstration **100 % mocké** de l'app de commande de Yankee Burger (Nanterre Préfecture). Il n'a ni backend, ni réseau, ni clé. Il sert à présenter l'idée au gérant du restaurant, en 10 minutes et 20 étapes.

- **Côté client** (Inès Haddad, cliente fictive) : composer son burger, choisir un créneau de retrait garanti, « J'arrive », La Tournée (commande de groupe), Yankee Stars (fidélité), Mon compte.
- **Côté restaurant** : l'écran cuisine (rôle `cuisine`, appelé « Cuisine »), le pilotage du rush et le tableau de bord (rôle `gerant`, appelé « Gérant »).
- **Horloge figée** : mardi 8 décembre 2026, 12:20 (`DEMO_NOW`). Elle avance de quelques secondes à chaque action.
- **Site public** : https://teo-creativ.github.io/yankee-burger-app/
- **Repo** : `teo-creativ/yankee-burger-app`, **public**. Chaque push sur `main` redéploie le site.

## 2. Démarrer

```bash
npm install
npm run dev          # http://localhost:5173 (base "/")
npm run typecheck
npm run build        # tsc + vite build + copie de dist/index.html en dist/404.html
npm run preview -- --port 4173 --strictPort --open false   # http://localhost:4173/yankee-burger-app/
npm run replay -- <dossier captures> <adresse>            # rejeu automatique des 20 étapes
node scripts/check-contrast.mjs                           # contraste WCAG des paires de tokens
```

- Il faut Node 22.12 ou plus récent, et Chrome pour le rejeu (variable `CHROME_PATH` si Chrome n'est pas à l'emplacement Windows par défaut).
- Dans l'app, appuie sur `D` ou sur « ▶ Démo » : le panneau permet de changer de rôle, de suivre les 20 étapes, d'utiliser « Un ami rejoint » et « Avancer de 5 min », et de réinitialiser.
- Vite refuse un second serveur dev ou preview pour le même projet. Si un serveur tourne déjà sur 5173, utilise-le plutôt que d'en lancer un autre. Le serveur 5173 appartient à l'utilisateur : ne l'arrête pas.
- Sous Windows, arrêter `npm run preview` laisse parfois un processus `node … vite preview` orphelin. Pour le retrouver et l'arrêter :
  `Get-CimInstance Win32_Process -Filter "Name='node.exe'" | ? CommandLine -match 'vite.*preview' | % { Stop-Process -Id $_.ProcessId }`

## 3. Ordre de lecture

1. [CLAUDE.md](CLAUDE.md) : les règles, la définition de « fini » d'un écran, les pièges.
2. [design-system/yankee-burger/MASTER.md](design-system/yankee-burger/MASTER.md) : la direction visuelle A, « L'Affiche », et les tokens. C'est la source de vérité du design.
3. `docs/PRODUCT.md`, puis `docs/SPEC.md`, `docs/DESIGN.md`, `docs/DEMO-SCRIPT.md` et `docs/BUILD-PLAN.md`.
4. `docs/design/REFS-ANALYSE.md` et `docs/design/DIRECTIONS.md` : d'où viennent les gestes de design, à partir des images de `references/`.
5. `docs/design/captures-*/` : les planches avant/après de chaque lot de design, chacune avec son README.

`docs/`, `prompts/` et `references/` sont publiés sur le repo depuis le 10 décembre 2026, à la demande de l'utilisateur, pour permettre cette reprise.

## 4. Architecture

| Chemin | Rôle |
|---|---|
| `src/App.tsx` | Routes : client (`/`, `/carte`, `/produit/:id`, `/panier`, `/creneau`, `/paiement`, `/suivi/:id`, `/stars`, `/tournee`, `/compte`), cuisine (`/cuisine`, `/cuisine/comptoir`), gérant (`/gerant`, `/gerant/rush`, `/gerant/carte`), 404 |
| `src/store/demo-store.ts` | **Store unique** `useDemo` (zustand 5, persisté sous la clé `yankee-burger-app-demo-v2`). Toutes les actions de la démo y vivent ; `resetDemo()` remet l'état de départ exact. |
| `src/data/` | Données mockées : menu, clients, fidélité, commandes, stats, historique, photos, `meta.ts` (`DEMO_NOW`, `ROLE_LABELS`, `DEMO_NOTICE`), `demo-steps.ts` (les 20 étapes du panneau) |
| `src/lib/` | `utils.ts` (`cn`, `fmtTime`, `fmtEuro`…), `order.ts` (`itemCount`, `itemsLabel`…), `routes.ts` |
| `src/components/ui/` | Composants de base : Button, Badge, Card, Modal, Sheet, Tabs, Segmented, Switch, Stepper, EmptyState, ToastHost, ProgressBar, Countdown |
| `src/components/` | Composants métier partagés : PhoneFrame, ClientLayout, **ClientScreen**, **ClientTabBar**, StaffShell, DemoPanel, BurgerStack, ProductCard, StarsCard, SlotPill, OrderTicket, OrderTimeline, RoleGuard, NotificationBell |
| `src/features/<domaine>/` | Les écrans : `menu`, `checkout`, `loyalty`, `group`, `account`, `kitchen`, `admin` |
| `src/index.css` | Tokens Tailwind v4 dans `@theme`, plus les classes `.under-nav` et `.nav-fade` |
| `assets/design-tokens.json` | Copie documentaire des tokens. À tenir à jour quand tu modifies `@theme`. |
| `scripts/replay-demo.mjs` | Rejeu des 20 étapes dans Chrome headless (CDP). Gère le préfixe de base du site publié. |
| `.github/workflows/deploy.yml` | Build et déploiement GitHub Pages (Node 22) |

### Mécanique de l'écran client

- Sur desktop, le rôle `client` s'affiche dans `PhoneFrame`, large de 390 px. Aucun écran client ne doit dépasser cette largeur.
- `ClientLayout` affiche la barre `ClientTabBar` sur les écrans principaux. La barre est une pilule navy flottante de 4 icônes (Accueil, Carte, Tournée, Stars), avec un disque crème qui glisse (`layoutId="nav-disc"`) et un bouton Panier rouge détaché. On ouvre « Mon compte » par l'avatar de l'Accueil.
- Le `<main>` reçoit la classe `under-nav` et le contexte `UnderNav`. Pour chaque écran, `ClientScreen` ajoute alors :
  - un fondu `.nav-fade` en `pointer-events: none`, qui va de transparent à opaque depuis 48 px au-dessus de la pilule jusqu'au bord bas, safe-area comprise ;
  - un espace réservé en bas, de la hauteur de la barre + le pied d'écran mesuré + 24 px, plus un `scroll-padding-bottom` ;
  - un pied d'écran éventuel (bouton de Tournée, de Suivi), qui flotte au-dessus de la pilule avec un fondu plus fort (`.nav-fade-footer`).
- Pour un fondu navy sur un écran sombre, redéfinis `--nav-fade-color`. Aucun écran avec la barre n'en a besoin aujourd'hui.
- Composer, Paiement et Panier n'ont ni barre ni fondu.

## 5. Règles à respecter

Le détail est dans [CLAUDE.md](CLAUDE.md). En résumé :

1. Tout est simulé : pas de `fetch`, d'API, d'image distante, de Google Fonts ni de clé. Les polices sont locales via `@fontsource`.
2. Chaque bouton visible fait quelque chose : il navigue, ouvre une modale, change l'état ou affiche le toast « Simulé dans la démo ».
3. Le store est unique. Un sélecteur qui renvoie un nouveau tableau ou objet passe par `useShallow`.
4. Seuls les tokens sont permis : pas de couleur en dur, pas de taille arbitraire. S'il manque une valeur, ajoute un token dans `@theme` et dans `assets/design-tokens.json`.
5. `font-display` (Anton) est toujours en capitales.
6. Les dates sont en ISO avec fuseau, autour de `DEMO_NOW`, et formatées par `src/lib/utils.ts`.
7. Les textes sont en français, avec des noms et chiffres fictifs et cohérents : Tournée = **53,40 €**, Inès **58 → 111 ★**, palier Rookie → Yankee.
8. Les cibles tactiles font au moins 44 px. Pas d'emoji hors de la charte, une seule famille d'icônes (lucide-react).
9. `motion` s'importe depuis `"motion/react"`. Respecte `prefers-reduced-motion`.
10. Si la forme de l'état persisté change, change aussi le `name` du `persist`, sinon l'app affiche une page blanche après la mise à jour.
11. Pas de tests unitaires. On vérifie avec `typecheck`, `build`, le rejeu 20/20 et des captures.

## 6. Décisions prises (ne pas les défaire sans demander)

| Décision | Raison |
|---|---|
| Direction design **A « L'Affiche »** (4 déc. 2026) | Choisie par l'utilisateur parmi deux planches (`docs/design/directions/`) |
| **Aucun prénom pour le personnel** : les rôles s'appellent « Cuisine » et « Gérant » (dans les phrases : « l'équipe », « le gérant ») | Demande explicite de l'utilisateur. N'invente jamais de prénom pour le personnel. Seule Inès, la cliente, garde le sien. |
| Navigation client en pilule flottante + bouton Panier détaché ; l'ancien `CartBar` est supprimé | Demande de l'utilisateur (commit `9bc2539`) |
| Fondu crème sous la barre, au lieu d'un aplat opaque ; le contenu défile dessous | Demande de l'utilisateur (commit `689b4bd`) |
| Mention `DEMO_NOTICE` « Prototype de démonstration · données fictives » dans la barre d'état du téléphone et l'en-tête du personnel, plus `noindex` dans `index.html` | Le site est public |
| Base `/yankee-burger-app/` en build et en preview, `/` en dev ; `BrowserRouter basename={import.meta.env.BASE_URL}` ; `dist/404.html` est une copie de `index.html` | GitHub Pages, liens profonds |
| `RoleGuard` retire `BASE_URL` du chemin avant de tester le rôle | Sinon le garde casse sous le préfixe |

## 7. Comment vérifier un changement

1. `npm run typecheck` et `npm run build`, tous deux verts.
2. Rejeu sur le build de production :
   `npm run preview -- --port 4173 --strictPort --open false`, puis
   `npm run replay -- <dossier> http://localhost:4173/yankee-burger-app`. Attendu : 20/20, 0 erreur console, aucune requête hors localhost.
3. Captures à 390 px (client) et 1440 px (personnel) : Chrome headless par CDP, `Emulation.setDeviceMetricsOverride` en `mobile: true` avec `deviceScaleFactor: 2`. Regarde les images, et mesure plutôt que d'estimer à l'œil (positions avec `getBoundingClientRect`, `elementFromPoint` pour les clics).
4. Range les planches dans `docs/design/captures-<lot>/` avec un README qui dit ce qu'elles montrent.
5. Après un push, lance `gh run watch`, puis vérifie le site en ligne avec les mêmes mesures.

## 8. Git et publication : règles fermes

- **Jamais de `git push --force`.**
- `main` repart d'un commit propre (`1c50e71`). L'ancien historique est dans la branche locale `archive-locale`, chez l'utilisateur : **ne la pousse jamais**. Elle contient d'anciens prénoms du personnel.
- `docs/`, `prompts/` et `references/` sont versionnés sur `main` depuis le 10 décembre 2026 (décision de l'utilisateur). `references/` contient des visuels d'autres auteurs, qui servent d'inspiration seulement : n'en reprends ni marque ni image dans l'app.
- Le repo est public : pas de donnée personnelle, de secret ni de chemin local dans les fichiers commités.
- Vérifie qu'aucun secret ni fichier local n'est commité. `.gitignore` couvre `node_modules`, `dist`, `.env*` et `*.log`.
- Un commit par sujet, avec un message en français. Les messages se terminent par la ligne `Co-Authored-By` que donne l'environnement.
- Ne pousse que si l'utilisateur l'a demandé pour la tâche en cours.

## 9. Façon de travailler avec l'utilisateur

- Réponds en français, de façon concise, avec des chiffres plutôt que des adjectifs.
- **Demande avant de modifier le store ou un composant partagé** (`src/components/`, `src/store/`), sauf accord donné dans la demande. Si tu dois en toucher un, dis lequel dans le compte rendu.
- Les demandes arrivent souvent sous forme de commandes de plugins : `/design:ui …`, `/proto:*`, `/maestro:*`. Les demandes design suivent le skill `design:ui` : charger MASTER.md, construire, vérifier visuellement.
- À la fin d'une étape, l'utilisateur demande souvent une **synthèse Maestro** (skill `maestro:synthese`) : un bloc de 30 lignes au plus, à coller dans Claude chat avec `/maestro:suite`.
- Signale honnêtement ce qui n'a pas été vérifié, par exemple les essais sur un vrai iPhone.

## 10. Pièges déjà rencontrés

- zustand v5 : un sélecteur qui crée un objet sans `useShallow` provoque une boucle de rendu.
- Tailwind v4 : il n'y a pas de `tailwind.config.js`, tout est dans `@theme`. Les variables `--spacing-*` donnent les utilitaires (`h-nav`, `px-nav-x`, `pt-nav-t`…).
- `structuredClone` dans `initialState`, pour que le reset ne partage pas de références.
- `env(safe-area-inset-*)` ne vaut quelque chose qu'avec `viewport-fit=cover`, ce qui est déjà le cas dans `index.html`.
- En fin de défilement, contrôle la marge sous le dernier élément de chaque écran avec barre. Elle est aujourd'hui de 28 à 80 px.
- Pas de `rm -rf` sous Windows. Utilise `Remove-Item -Recurse -Force` en PowerShell.

## 11. État et suite

**Terminé** : socle, les 4 lots d'écrans, le parcours de démo (20/20), les refontes Stars, Mon compte, Composer, Paiement et 404, la publication sur GitHub Pages, la barre de navigation, le retrait des prénoms et le fondu sous la barre.

**Restant dans `docs/BUILD-PLAN.md`** (cases non cochées) :
- F1 : audit, 0 BLOCK.
- F2 : responsive 375 / 768 / 1440, plus reduced-motion.
- F3 : README et plan B.
- F4 : contrôle final.

Une partie de ce travail a été faite au fil des lots, mais les cases n'ont pas été recochées après un audit complet.

**Points ouverts** (à proposer, pas à faire sans accord) :
- Essai du site en ligne sur un vrai iPhone : safe-area, fondu, disque de la barre.
- Sur Tournée, la ligne « Ton panier … sera ta part » est voilée par le fondu tant qu'on n'a pas défilé.
- Les anciens prénoms du personnel restent dans l'historique public (commit `1c50e71`). Les retirer demanderait un force push, à décider par l'utilisateur.
- README.md et CLAUDE.md mentionnent encore des dossiers non publiés.
- Les filtres de « Carte & ruptures » côté gérant utilisent encore des emojis.
- Le droit d'usage des photos de la maquette du site n'est pas confirmé.
- Il n'y a ni `CONSTRAINTS.md` ni plan Maestro. `/maestro:next` suggère `/agent-skills:constraints`.
