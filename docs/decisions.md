# StockPet — Architecture Decision Records (ADR)

## ADR-001 — Clés primaires UUID

- **Choix :** `UUID` (généré côté DB `gen_random_uuid()` ou côté app).
- **Alternatives :** `SERIAL` / `BIGSERIAL`.
- **Pourquoi :** IDs non séquentiels (moins d'énumération), fusion facile avec Shopify / multi-env, pas de collision entre environnements. Léger overhead OK pour V1.

## ADR-002 — Argent en centimes (INTEGER)

- **Choix :** tous les montants en `INTEGER` centimes (ex. 19,90 MAD → `1990`).
- **Alternatives :** `NUMERIC(12,2)` ; `float` (interdit).
- **Pourquoi :** R12 — opérations exactes, pas de surprises IEEE ; conversion affichage = `/ 100`. Devise V1 = MAD.

## ADR-003 — Soft delete / désactivation

- **Choix :** `is_active` sur users, products, categories, suppliers. Pas de DELETE physique des entités métier liées à l'historique.
- **Alternatives :** `deleted_at` ; hard delete avec CASCADE.
- **Pourquoi :** conserver l'historique des ventes/achats (R10) et pouvoir réactiver un produit.

## ADR-004 — Stock uniquement via mouvements

- **Choix :** aucune colonne `products.stock` ; lecture = `SUM(stock_movements.quantity)` (vue optionnelle).
- **Alternatives :** colonne dénormalisée mise à jour en transaction.
- **Pourquoi :** R2/R3 — une seule source de vérité, audit naturel, corrections = mouvements inverses.

## ADR-005 — JWT en mémoire + (option) cookie httpOnly plus tard

- **Choix V1 :** JWT renvoyé au login, stocké côté front en **mémoire** (variable JS) ou `sessionStorage` ; envoyé via header `Authorization: Bearer …`.
- **Alternatives :**
  - **cookie `httpOnly` + Secure** : moins exposé au JS (meilleur vs XSS), plus de config CORS/CSRF.
  - **`localStorage`** : simple mais lisible par tout script XSS → **à éviter** pour un token d'auth.
  - **refresh tokens** : UX type YouTube (renouvellement silencieux) — hors scope J10.
- **Risques V1 :** token accessible au JS si XSS ; perte à la fermeture d'onglet si mémoire pure ; pas de révocation serveur facile avant expiration.
- **Pourquoi :** simple pour démarrer l'API et les tests ; cookie httpOnly / refresh = amélioration avant prod publique.


## ADR-006 — SQL à la main + migrations (pas d'ORM)

- **Choix :** `pg` + migrations versionnées (`node-pg-migrate` ou équivalent).
- **Alternatives :** Prisma / Drizzle.
- **Pourquoi :** stack imposée — comprendre le SQL généré ; schéma = source de vérité dans les fichiers de migration.

## ADR-007 — Snapshot coût sur ligne de vente

- **Choix :** `sales_order_lines.unit_cost_cents` copié depuis `products.purchase_price_cents` à la confirmation.
- **Alternatives :** recalculer la marge depuis le produit actuel.
- **Pourquoi :** marge historique stable même si le prix d'achat change ensuite (cohérent avec R10).
