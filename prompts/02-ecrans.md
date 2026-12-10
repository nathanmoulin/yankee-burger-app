# Prompt 02 — Écrans par lots

Projet **Yankee Burger · l'app**. Le socle est fait (S1–S6 cochés dans `docs/BUILD-PLAN.md`). Lis `CLAUDE.md`, `docs/SPEC.md`, `docs/DESIGN.md`, `docs/DEMO-SCRIPT.md`.

**Objectif** : remplacer tous les `PROTO-STUB` par de vrais écrans, **lot par lot** (SPEC §3).

Pour chaque lot, **en parallèle si tu disposes de sous-agents** (un par lot) :
- Modifie **uniquement** les dossiers du lot. Si une action de store ou un composant partagé manque, décris-le dans ton rapport au lieu de le modifier.
- Contenu réaliste (données de `src/data/*`), états limites visibles (12:30 complet, Chicken Club en rupture, Y-44 en retard, Y-45 prête non retirée, panier vide…), boutons actifs (navigation, modale, changement d'état ou toast « Simulé dans la démo »).
- Les étapes de `docs/DEMO-SCRIPT.md` qui touchent tes écrans doivent marcher telles qu'écrites.
- Retire la ligne `// PROTO-STUB` de chaque écran terminé.

Lots :
- **L-A** `src/features/menu/` — Accueil, Carte, Composer (le « wow » : `BurgerStack`), Panier
- **L-B** `src/features/checkout/` — Retrait ou livraison, Paiement, Suivi (« J'arrive », écran « Hot and ready », carte SVG pour la livraison)
- **L-C** `src/features/loyalty/`, `src/features/group/`, `src/features/account/` — Yankee Stars (animation des étoiles via `celebration`), La Tournée, Mon compte
- **L-D** `src/features/kitchen/`, `src/features/admin/` — Écran cuisine (4 colonnes, tickets), Comptoir, Tableau de bord, Pilotage du rush, Carte & ruptures

Après les lots : applique les actions de store demandées, corrige le typecheck, puis `npm run typecheck && npm run build`. Coche les `L-*` dans le plan et résume en 5 lignes.
