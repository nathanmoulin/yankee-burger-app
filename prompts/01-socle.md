# Prompt 01 — Socle

Tu travailles dans le projet **Yankee Burger · l'app** (prototype 100 % mocké, Vite + React + TS + Tailwind v4 + zustand). Lis d'abord `CLAUDE.md`, `docs/SPEC.md`, `docs/DESIGN.md`, `src/store/demo-store.ts`, `src/index.css`, `src/data/*`.

**Objectif** : construire le socle partagé pour que les écrans puissent être faits ensuite en parallèle.

À faire, dans l'ordre :
1. `src/components/ui/` : Button (primary rouge + `shadow-cta`, navy, ghost, danger ; tailles sm/md/xl), Badge, Card, Avatar, Modal, Sheet, Tabs, Segmented, Switch, Stepper, EmptyState, ToastHost (branché sur le store), ProgressBar, Countdown — tokens du thème uniquement.
2. Composants métier de SPEC §4 : PhoneFrame, ClientTabBar, CartBar, StaffShell, **BurgerStack** (voir DESIGN.md « BurgerStack » : couches en div/SVG par `LayerKind`, chute animée avec `motion/react`, retrait avec glissement, reduced-motion), ProductCard, StarsCard, SlotPill, OrderTicket, OrderTimeline, GiantTitle.
3. Layout : rôle `client` dans `PhoneFrame` centré sur fond crème (desktop) et plein écran sous 480 px, avec ClientTabBar + CartBar ; rôles `cuisine` (fond navy) et `gerant` (clair) dans `StaffShell`.
4. `App.tsx` : **toutes** les routes de SPEC §2, chaque écran = page stub dans son dossier `src/features/<domaine>/` (première ligne `// PROTO-STUB : …` + liste du contenu attendu), garde par rôle (redirige vers `/`, `/cuisine` ou `/gerant`), page 404.
5. Store : les actions de SPEC §6 existent déjà ; vérifie-les et ajoute ce qui manque.
6. `ToastHost`, `DemoPanel` (squelette : bascule de rôle + « Réinitialiser la démo » + « Un ami rejoint la Tournée », touche `D`).

Règles : aucun appel réseau ; chaque bouton visible fait quelque chose ; `useShallow` pour les sélecteurs qui renvoient un nouveau tableau ; titres en `font-display uppercase`.
**Fini quand** : `npm run typecheck` et `npm run build` passent, `npm run dev` affiche le téléphone d'Inès et le shell cuisine/gérant avec navigation fonctionnelle. Coche S1–S6 dans `docs/BUILD-PLAN.md`, puis arrête-toi et résume en 5 lignes.
