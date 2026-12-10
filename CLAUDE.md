# Yankee Burger · l'app — contexte pour Claude Code

Yankee Burger : Un max de goût. Zéro file. Prototype de démonstration **100 % mocké** (aucun backend, aucun réseau), à présenter en localhost au patron du restaurant (Nanterre Préfecture). App mobile de commande en direct : composer son burger, créneau de retrait garanti, « J'arrive », La Tournée (commande de groupe), Yankee Stars, plus le portail du restaurant : écran cuisine, pilotage du rush, tableau de bord. Rôles : `client` (Inès Haddad), `cuisine` (Cuisine), `gerant` (Gérant). Démo : 10 min, 20 étapes (`docs/DEMO-SCRIPT.md`). Horloge figée : mardi 8 décembre 2026, 12:20.

## Commandes
- `npm run dev` : serveur local (http://localhost:5173)
- `npm run typecheck` · `npm run build` · `npm run preview`
- Plugin `proto` (si installé) : `/proto:next`, `/proto:build`, `/proto:journey`, `/proto:polish`

## À lire d'abord
`REPRISE.md` (guide de reprise : état, décisions, vérifications, règles git) → `docs/PRODUCT.md` → `docs/SPEC.md` → `docs/DESIGN.md` → `docs/DEMO-SCRIPT.md` → `docs/BUILD-PLAN.md`

## Structure
`src/data/` données mockées (menu, customers, loyalty, orders, stats, meta) · `src/store/demo-store.ts` état unique persisté, **actions déjà écrites** · `src/components/ui/` composants partagés · `src/components/` composants métier (PhoneFrame, BurgerStack…) · `src/features/<domaine>/` écrans.

## Règles
1. **Tout est simulé.** Pas de `fetch`, pas d'API, pas d'image distante, pas de Google Fonts, pas de clé.
2. **Chaque bouton visible fait quelque chose** (navigation, modale, changement d'état ou toast « Simulé dans la démo »).
3. **Un seul store** (`useDemo`) ; les actions de la démo y vivent ; `resetDemo()` remet le départ exact.
4. **Sélecteur zustand qui renvoie un nouveau tableau/objet → `useShallow`.**
5. **Tokens Tailwind uniquement** (`@theme` dans `src/index.css`) : `bg-navy`, `text-primary`, `bg-accent`, `font-display` (Anton, toujours `uppercase`)… pas de couleurs en dur.
6. **Dates** en ISO avec fuseau, autour de `DEMO_NOW` ; formatées via `src/lib/utils.ts` (`fmtTime`, `fmtEuro`…).
7. **Écran provisoire** : première ligne `// PROTO-STUB : …` ; la retirer quand l'écran est fini.
8. Un sous-agent ne modifie que **son** dossier `src/features/<domaine>/`.
9. Pas de tests unitaires : vérifier avec `typecheck` + `build` + audit + rejeu du scénario.
10. Textes en français, noms et chiffres fictifs et cohérents (Tournée = 53,40 €, Inès 58 → 111 ★).
11. Le rôle `client` s'affiche dans `PhoneFrame` (390 px) sur desktop : aucun écran client ne dépasse cette largeur.

## Définition de fini d'un écran
Contenu réaliste · états limites montrés · boutons actifs · responsive 375/1440 · tokens respectés · typecheck vert.

## Pièges
zustand v5 + `useShallow` ; Tailwind v4 (tokens dans `@theme`, pas de `tailwind.config.js`) ; `motion` s'importe depuis `"motion/react"` ; `structuredClone` dans `initialState` ; changer le `name` du `persist` si la forme de l'état change (sinon page blanche après mise à jour) ; pas de `rm -rf` (Windows).
