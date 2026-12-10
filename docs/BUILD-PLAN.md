# Yankee Burger · l'app — Plan de construction

Format : `- [ ] **ID** description`. Une case n'est cochée qu'après vérification (typecheck + build + audit).

## Socle
- [x] **S1** Composants UI partagés (`src/components/ui/`) : Button, Badge, Card, Avatar, Modal, Sheet, Tabs, Segmented, Switch, Stepper, EmptyState, ToastHost, ProgressBar, Countdown
- [x] **S2** Composants métier transverses (`src/components/`) : PhoneFrame, ClientTabBar, CartBar, StaffShell, **BurgerStack**, ProductCard, StarsCard, SlotPill, OrderTicket, OrderTimeline
- [x] **S3** Layout : client dans `PhoneFrame` (desktop) / plein écran (mobile) ; cuisine et gérant dans `StaffShell` ; cloche de notifications par rôle
- [x] **S4** Routeur complet (SPEC §2) + stubs `PROTO-STUB` + garde par rôle + 404
- [x] **S5** Store : actions de SPEC §6 (déjà écrites dans `demo-store.ts` : vérifier et compléter si besoin)
- [x] **S6** Toasts + DemoPanel (squelette : rôles, reset, « Un ami rejoint »)

## Écrans (lots parallèles)
- [x] **L-A** Commande client — `src/features/menu/` — Accueil, Carte, Composer, Panier
- [x] **L-B** Retrait et suivi — `src/features/checkout/` — Retrait ou livraison, Paiement, Suivi
- [x] **L-C** Fidélité, Tournée, compte — `src/features/loyalty/`, `src/features/group/`, `src/features/account/` — Yankee Stars, La Tournée, Mon compte
- [x] **L-D** Restaurant — `src/features/kitchen/`, `src/features/admin/` — Écran cuisine, Comptoir, Tableau de bord, Pilotage du rush, Carte & ruptures

## Parcours
- [x] **P1** DemoPanel complet (rôles, 20 étapes cliquables, « Un ami rejoint », « Avancer de 5 min », reset, touche `D`)
- [x] **P2** Rejeu de toutes les étapes de `DEMO-SCRIPT.md` sans blocage
- [x] **P3** Notifications croisées entre rôles + toasts « Simulé dans la démo » (copier le lien, imprimer, exporter)

## Finitions
- [ ] **F1** Audit : 0 BLOCK, FIX traités
- [ ] **F2** Responsive 375 / 768 / 1440 + reduced-motion (BurgerStack sans chute)
- [ ] **F3** README du projet et plan B
- [ ] **F4** Contrôle final : typecheck, build, audit, rejeu complet

## Révisions (après retours)
- Aucune pour l'instant : les lots `R*` seront ajoutés par `/proto:kit update` après la présentation au patron.
