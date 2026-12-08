# Yankee Burger · l'app — prototype de démonstration

Un max de goût. Zéro file. Prototype **cliquable et entièrement mocké** de l'app de commande en direct de Yankee Burger (Nanterre) : composer son burger, créneau de retrait garanti, « J'arrive », commande de groupe (La Tournée), fidélité Yankee Stars, et portail du restaurant (écran cuisine, pilotage du rush, tableau de bord).

**Aucune donnée réelle, aucun serveur, aucun réseau.** Les clients, commandes, chiffres d'affaires, taux de commission et statistiques sont **fictifs**. La carte et les prix viennent de la maquette du site.

Photos issues de la maquette du site, droit d'usage à confirmer avec le restaurant.

## Lancer
```bash
npm install
npm run dev        # http://localhost:5173
```
Node 20.19+ ou 22.12+ requis.

## Construire avec Claude Code
```bash
claude
```
- Avec le plugin `proto` : `/proto:next` puis `/proto:build auto`.
- Sans plugin : coller dans l'ordre `prompts/01-socle.md`, `02-ecrans.md`, `03-parcours.md`, `04-finitions.md`.

## Jouer la démo
1. Ouvrir http://localhost:5173, fenêtre 1440 px, zoom 100 %.
2. Appuyer sur **D** (ou « ▶ Démo ») : changer de rôle (Inès, Cuisine, Gérant), suivre les étapes, **Réinitialiser**.
3. Script détaillé : `docs/DEMO-SCRIPT.md` (20 étapes, ≈ 10 min).

Rejeu automatique des 20 étapes : avec `npm run dev` lancé, exécuter `npm run replay` dans un second terminal (Node 22+ et Chrome installés).
Options : `npm run replay -- <dossier des captures> <adresse du serveur>` ; autre emplacement de Chrome : variable `CHROME_PATH`.

## Plan B
`npm run build && npm run preview`. Si l'état est incohérent : « ▶ Démo » → Réinitialiser la démo.

## Documentation
`docs/` : IDEA, FEATURES, FEEDBACK-LOG, PRODUCT, DESIGN, SPEC, DEMO-SCRIPT, BUILD-PLAN. `references/` : maquette du site et 12 références d'interface (inspiration de structure uniquement, aucune marque reprise).
