# Prompt 03 — Parcours de démo

Projet **Yankee Burger · l'app**. Les écrans sont faits. Lis `docs/DEMO-SCRIPT.md` et `src/store/demo-store.ts`.

**Objectif** : que le scénario de 20 étapes se joue de la première à la dernière sans blocage.

1. Termine le `DemoPanel` : bascule de rôle (Inès / Cuisine / Gérant), liste des 20 étapes cliquables (navigue vers la bonne route avec le bon rôle ; `/suivi/:id` utilise `lastOrderId`), « Un ami rejoint la Tournée » (`joinNextFriend`), « Avancer de 5 min », « Réinitialiser la démo », raccourci `D`.
2. Rejoue **chaque étape** de `DEMO-SCRIPT.md` dans le navigateur ; pour chacune, vérifie que le « résultat attendu » est visible (53,40 €, 58 → 111 ★, Rookie → Yankee, 12:30 complet, Y-52…). Corrige ce qui manque.
3. Vérifie les notifications croisées entre rôles (SPEC §8) et les toasts « Simulé dans la démo » (copier le lien de la Tournée, imprimer un ticket, exporter).
4. Vérifie que « Réinitialiser » remet **exactement** l'état de départ.

**Fini quand** : toutes les étapes passent, `typecheck` et `build` verts. Coche P1–P3, puis liste en 5 lignes ce qui reste fragile.
