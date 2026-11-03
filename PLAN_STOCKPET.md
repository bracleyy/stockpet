# StockPet — Demande du client + plan d'apprentissage jour par jour

> Projet fil rouge du **chantier B** (niveau dev général). Tu codes toi-même : ce document donne les consignes, le contenu des pages, les critères de validation et des indices. **Il ne contient pas le code à recopier.**
>
> Format : français, avec le vocabulaire technique en anglais entre parenthèses pour préparer tes entretiens.
> Rythme prévu : **3 à 4 heures par jour** sur ce projet. Si un jour te prend 2 sessions, c'est normal. Ne saute jamais un critère de validation pour « avancer plus vite ».

---

## Table des matières

1. La demande du client
2. Traduction : du langage du client aux besoins techniques
3. Périmètre (ce qu'on fait, ce qu'on ne fait pas)
4. Règles métier (business rules)
5. Stack technique imposée
6. Règles de travail (Git, IA, qualité)
7. Structure du dépôt
8. Plan jour par jour
   - Jour 0 : installation
   - Phase 0 : analyse et conception (J1 à J3)
   - Phase 1 : backend (J4 à J16)
   - Phase 2 : frontend (J17 à J27)
   - Phase 3 : production et intégration Shopify (J28 à J34)
   - Phase 4 : refonte (J35 à J38)
9. Suivi de progression
10. Vocabulaire anglais à connaître

---

## 1. La demande du client

> **Karim, propriétaire d'une animalerie de taille moyenne :**
>
> « Salam. Je t'explique ma situation. J'ai une animalerie, on vend de la nourriture, des accessoires, des cages, et aussi quelques animaux. Aujourd'hui je gère tout sur un cahier et un fichier Excel, et c'est le bazar.
>
> **Problème numéro un : je ne sais jamais ce qu'il me reste en stock.** Hier, un client voulait des croquettes pour chien, j'ai dit qu'on en avait, et en fait on n'en avait plus. J'ai perdu la vente et le client était fâché.
>
> **Deuxième problème : la nourriture périme.** J'ai déjà jeté des sacs parce que j'ai oublié la date. Je voudrais qu'on me prévienne avant.
>
> **Mes commandes chez les fournisseurs.** J'en ai quatre ou cinq. Je commande par téléphone, je note sur un papier, et quand la marchandise arrive, je ne sais plus ce que j'avais commandé exactement. Parfois il manque des produits et je m'en rends compte trop tard.
>
> **Les ventes.** Mes vendeurs notent ce qu'ils vendent, mais je ne sais pas quels produits marchent le mieux, ni combien je gagne vraiment à la fin du mois.
>
> **Je ne veux pas que tout le monde voie tout.** Mes vendeurs peuvent vendre, mais ils n'ont pas à toucher aux prix d'achat ni aux fournisseurs. Moi je veux tout voir.
>
> **J'ai aussi une petite boutique en ligne sur Shopify.** Quand quelqu'un commande en ligne, je dois recompter le stock à la main, sinon je vends deux fois le même produit.
>
> Je veux que ce soit **simple** : mes vendeurs ne sont pas des informaticiens. Et je veux le voir **sur mon téléphone** aussi, pas seulement sur l'ordinateur du magasin. Pour le budget, je ne veux pas payer cher. »

---

## 2. Traduction : du langage du client aux besoins techniques

Pour chaque phrase du client : le besoin réel, la solution technique, et la question à lui poser avant de coder.

**« Je ne sais jamais ce qu'il me reste en stock »**
- Besoin : un stock calculé automatiquement, jamais saisi à la main.
- Technique : table de mouvements de stock (`stock_movements`). Le stock d'un produit = la somme de ses mouvements.
- À demander : « Tu vends au poids, à l'unité, ou les deux ? »

**« La nourriture périme »**
- Besoin : une alerte avant la date de péremption.
- Technique : date de péremption sur le produit, tableau de bord « périme bientôt ».
- À demander : « Combien de jours avant veux-tu être prévenu ? Et si tu as deux sacs du même produit avec deux dates différentes ? » (gestion par lot : on **ne** la fait **pas** dans cette version, on la note comme évolution).

**« Je ne sais plus ce que j'avais commandé »**
- Besoin : suivre les commandes d'achat et leur réception.
- Technique : commande d'achat avec lignes, statuts, quantité commandée vs quantité reçue.
- À demander : « Si le fournisseur livre la moitié, tu gardes la commande ouverte pour le reste ? » (livraison partielle : oui, on la gère).

**« Quels produits marchent le mieux, combien je gagne »**
- Besoin : statistiques de ventes et de marge.
- Technique : prix copiés sur chaque ligne de vente, requêtes d'agrégation par période.
- À demander : « Si tu changes un prix, les anciennes ventes gardent l'ancien prix ? » (oui : le prix est **copié** sur la ligne au moment de la vente).

**« Je ne veux pas que tout le monde voie tout »**
- Besoin : droits d'accès par rôle.
- Technique : rôles (`admin`, `manager`, `seller`) vérifiés **côté serveur**.
- À demander : « Qui peut annuler une vente ? Qui peut modifier un prix ? »

**« Ma boutique Shopify, je recompte à la main »**
- Besoin : synchroniser les ventes en ligne avec le stock.
- Technique : webhooks Shopify, vérification de signature, idempotence.
- À demander : « Si le client annule sa commande en ligne, le stock est remis ? »

**« Simple, et sur mon téléphone »**
- Besoin : interface claire et utilisable sur mobile.
- Technique : design responsive, action de vente en peu de clics.
- À demander : « Qu'est-ce que tes vendeurs font 90 % du temps ? » (cette action doit être la plus simple de l'application).

**« Je ne veux pas payer cher »**
- Besoin : périmètre limité.
- Ce que tu fais : une version 1 claire, une liste de ce qui viendra plus tard.

---

## 3. Périmètre

**Dans la version 1**
- Connexion et trois rôles : `admin`, `manager`, `seller`.
- Produits (avec catégorie, prix d'achat, prix de vente, seuil d'alerte, date de péremption facultative).
- Catégories, fournisseurs, clients.
- Commandes d'achat + réception (partielle possible).
- Commandes de vente + confirmation / annulation.
- Mouvements de stock (historique non modifiable).
- Tableau de bord : stock faible, produits qui périment bientôt, chiffre d'affaires et marge du mois, top produits.
- Recherche, filtres, pagination.
- Interface utilisable sur mobile.
- Synchronisation avec Shopify (commandes en ligne → ventes + stock).

**Hors version 1 (à ne pas faire)**
- Paiement en ligne, comptabilité complète, impression de tickets, application mobile native, plusieurs magasins/entrepôts (sauf en Phase 4), gestion par lot, envoi d'e-mails.

---

## 4. Règles métier (business rules)

Chaque règle ci-dessous doit être **protégée par au moins un test automatique**.

- **R1** Le stock d'un produit ne peut jamais être négatif.
- **R2** Le stock actuel est calculé à partir des mouvements, jamais modifié directement.
- **R3** Un mouvement de stock n'est jamais modifié ni supprimé (on crée un mouvement inverse pour corriger).
- **R4** Réception d'un achat → mouvement d'entrée (`+`).
- **R5** Confirmation d'une vente → mouvement de sortie (`-`).
- **R6** Annulation d'une vente confirmée → mouvement d'entrée qui compense.
- **R7** Statuts d'une vente : `draft` → `confirmed` → `done`, ou `cancelled`. Une vente `done` ne se modifie plus. Une vente `cancelled` ne revient pas en arrière.
- **R8** Statuts d'un achat : `draft` → `confirmed` → `partially_received` → `received`, ou `cancelled`.
- **R9** On ne peut pas recevoir plus que la quantité commandée.
- **R10** Le prix et le nom du produit sont **copiés** sur la ligne de vente/achat (snapshot) : changer le produit plus tard ne modifie pas l'historique.
- **R11** Un `seller` ne voit jamais les prix d'achat ni les fournisseurs. Un `seller` ne peut pas annuler une vente `done`.
- **R12** Les montants d'argent sont stockés en **centimes (entiers)** ou en `NUMERIC`, **jamais** en `float`.
- **R13** Une alerte « stock faible » apparaît quand stock ≤ seuil d'alerte du produit.
- **R14** Un produit « périme bientôt » quand sa date est dans les N jours à venir (N configurable, 30 par défaut).
- **R15** Un webhook Shopify reçu deux fois ne crée **qu'une seule** vente (idempotence).

---

## 5. Stack technique imposée

**Backend**
- Node.js (version LTS) + **TypeScript** (mode `strict`).
- **Express** (pas NestJS dans cette version).
- **PostgreSQL** (via Docker). Client `pg` et **SQL écrit à la main** (pas d'ORM dans cette version : tu dois comprendre ce que l'ORM générerait).
- Outil de **migrations** (par exemple `node-pg-migrate`) : chaque modification de la base est un fichier de migration versionné.
- **Zod** pour valider les entrées.
- **JWT** pour l'authentification, **argon2** ou **bcrypt** pour les mots de passe.
- **Vitest** (ou Jest) + **Supertest** pour les tests de l'API.
- `dotenv` pour les variables d'environnement.

**Frontend**
- **React + TypeScript** avec **Vite**.
- **React Router**, **TanStack Query** (appels API), **React Hook Form + Zod** (formulaires).
- **Tailwind CSS** (style).
- **Vitest + Testing Library** pour les tests de composants.

**Outils et infrastructure**
- Git + GitHub, commits conventionnels (voir §6).
- ESLint + Prettier.
- Docker + Docker Compose.
- GitHub Actions (intégration continue).
- Bruno ou Postman pour tester l'API à la main.
- Hébergeur au choix pour le déploiement (vérifie les offres gratuites au moment de choisir, elles changent).
- Shopify : boutique de développement (development store) pour tester les webhooks.

---

## 6. Règles de travail

**Git**
- Une branche par fonctionnalité (`feat/products-crud`), fusion dans `main` via Pull Request, **même quand tu travailles seul**.
- Commits conventionnels : `feat: ...`, `fix: ...`, `test: ...`, `docs: ...`, `refactor: ...`, `chore: ...`.
- Au moins **un commit par jour de travail**.

**IA**
- Tu écris toi-même le schéma de base, la structure des routes et les tests des règles métier.
- Essaie **20 minutes** avant de demander de l'aide, et demande un **indice**, pas la solution.
- L'IA peut : expliquer une erreur, poser des questions, relire ton code. Elle n'écrit pas le code à ta place.
- **Jours « sans IA »** : J8, J16, J27 et J34 (ce sont tes points de contrôle).
- Si l'IA te suggère du code, tu ne le gardes que si tu peux l'expliquer **ligne par ligne, à voix haute, en anglais**.

**Décisions d'architecture (ADR)**
- Dans `docs/decisions.md`, écris en 5 lignes chaque grande décision : le choix, les alternatives, la raison. Exemple : « Où stocker le token JWT ? ». Un recruteur adore ça.

**Qualité (Definition of Done)**
Une tâche est terminée seulement si :
- [ ] Les critères de validation du jour sont tous cochés.
- [ ] Les tests passent.
- [ ] Le linter ne signale rien.
- [ ] Rien de secret dans le code (mots de passe, clés).
- [ ] Le README ou la doc est à jour.
- [ ] Le commit est fait.

---

## 7. Structure du dépôt

```
stockpet/
├── api/                 # backend Node + TypeScript
├── web/                 # frontend React + TypeScript
├── docs/
│   ├── requirements.md  # besoins, user stories (J1)
│   ├── data-model.md    # schéma de la base (J2)
│   ├── decisions.md     # ADR
│   └── wireframes/      # maquettes (J2-J3)
├── docker-compose.yml
├── PLAN_STOCKPET.md     # ce fichier
└── README.md
```

---

# 8. Plan jour par jour

Chaque jour a : **Objectif · À faire · Contenu (pages ou fichiers) · Validation · Pièges · Livrable**.

---

## JOUR 0 — Installation de l'environnement

**Objectif :** avoir tous les outils fonctionnels. Sur ton PC, Git, Node, Python et Docker n'ont **pas** été détectés.

**À faire**
1. Installer **Git** pour Windows. Configurer ton nom et ton e-mail (`git config --global user.name` et `user.email`).
2. Créer un compte **GitHub** et configurer l'authentification (SSH ou jeton).
3. Installer **Node.js LTS** (avec npm).
4. Installer **Docker Desktop**. Il demande WSL 2 et la virtualisation activée dans le BIOS. Si ça bloque, c'est le premier endroit où chercher.
5. Installer **Python** (3.x récent) : il sert pour Odoo et pour le chantier A. Coche « Add to PATH ».
6. Installer **Bruno** (ou Postman) pour tester les API.
7. Dans le dossier `stockpet` : `git init`, premier commit avec `PLAN_STOCKPET.md`, création du dépôt GitHub, premier push.
8. Dans VS Code / Cursor : installer les extensions ESLint, Prettier, Docker.

**Validation**
- [ ] `git --version`, `node --version`, `npm --version`, `docker --version`, `python --version` affichent une version.
- [ ] `docker run hello-world` fonctionne.
- [ ] Le dépôt est sur GitHub avec un premier commit.

**Pièges :** oublier de redémarrer le terminal après l'installation ; Docker qui ne démarre pas à cause de la virtualisation désactivée.

**Livrable :** commit `chore: initial commit with project plan`.

---

# PHASE 0 — Analyse et conception (J1 à J3)

*Les bons développeurs ne commencent pas par coder : ils comprennent le besoin, conçoivent les données, puis valident avec le client. C'est le plus gros écart entre un débutant et un professionnel.*

---

## JOUR 1 — Besoins et user stories

**Objectif :** transformer la demande de Karim en liste de besoins précis.

**À faire**
1. Relis la demande du client (§1) et la traduction (§2).
2. Dans `docs/requirements.md`, écris **au moins 25 user stories** au format : « En tant que [rôle], je veux [action] afin de [bénéfice] ».
3. Regroupe-les par thème : authentification, produits, achats, ventes, stock, tableau de bord, Shopify.
4. Pour chaque story, ajoute 2 ou 3 **critères d'acceptation** (acceptance criteria) : « Étant donné… quand… alors… ».
5. Écris une liste de **questions ouvertes** à poser au client, avec ta réponse par défaut.
6. Classe les stories : **Indispensable / Important / Plus tard** (méthode MoSCoW simplifiée).

**Contenu du fichier**
- Rôles et ce que chacun peut faire.
- Stories + critères d'acceptation.
- Règles métier (copie §4 et complète).
- Questions ouvertes.

**Validation**
- [ ] Chaque phrase du client se retrouve dans au moins une story.
- [ ] Chaque règle R1 à R15 apparaît dans les critères d'acceptation.
- [ ] Tu peux expliquer à voix haute, en anglais, ce que fait l'application en 1 minute.

**Pièges :** écrire des stories techniques (« créer une table ») au lieu de besoins métier.

**Livrable :** commit `docs: add requirements and user stories`.

---

## JOUR 2 — Modèle de données

**Objectif :** concevoir la base de données **sur papier**, avant de toucher au code.

**À faire**
1. Liste les **entités** : users, categories, products, suppliers, customers, purchase_orders, purchase_order_lines, sales_orders, sales_order_lines, stock_movements, (et une table pour les événements Shopify déjà traités).
2. Pour chaque entité, décide : **clé primaire**, **colonnes et types**, **clés étrangères**, **contraintes** (NOT NULL, UNIQUE, CHECK), **index**.
3. Dessine le schéma (papier, Excalidraw, ou dbdiagram.io) et sauvegarde l'image dans `docs/wireframes/`.
4. Écris dans `docs/data-model.md` les raisons de chaque choix important.
5. Décide et documente (ADR) : clé primaire entière ou UUID ? Prix en centimes ou `NUMERIC` ? Suppression logique (soft delete) ou réelle ?

**Ton schéma doit pouvoir représenter**
- Un produit avec : nom, SKU unique, catégorie, prix d'achat, prix de vente, seuil d'alerte, date de péremption (optionnelle), actif/inactif.
- Un mouvement de stock avec : produit, quantité (positive ou négative), type (`purchase_receipt`, `sale`, `sale_cancel`, `adjustment`, `shopify_sale`…), référence vers la commande, date, utilisateur.
- Une ligne de vente avec : produit, quantité, **nom et prix copiés** (R10).
- Un achat avec : fournisseur, statut, lignes avec quantité commandée et quantité reçue.

**Validation**
- [ ] Chaque règle métier est soutenue par une contrainte ou une table (par exemple `CHECK (quantity > 0)` sur les lignes).
- [ ] Le stock se calcule uniquement à partir de `stock_movements`.
- [ ] Tu as écrit **3 requêtes SQL théoriques** : stock d'un produit, produits sous le seuil, chiffre d'affaires du mois.
- [ ] Tu peux expliquer ton schéma à voix haute en anglais.

**Pièges :** copier le stock dans une colonne `products.stock` (cela casse R2) ; oublier les index sur les clés étrangères.

**Livrable :** commit `docs: add data model and decisions`.

---

## JOUR 3 — Maquettes de l'interface (HTML/CSS statique)

**Objectif :** dessiner et faire valider les écrans **avant** le backend. C'est ici que tu crées « une interface avec HTML/CSS ».

**À faire**
1. Dans `docs/wireframes/`, croquis sur papier (photo acceptée) des **6 écrans** ci-dessous.
2. Crée ensuite des maquettes **HTML + CSS statiques** (sans JavaScript, sans données réelles) pour **3 pages** : connexion, liste des produits, écran de vente. Ces maquettes servent à valider l'idée ; elles seront **jetées** quand tu passeras à React.
3. Rends-les **mobile-first** : conçois d'abord l'écran du téléphone (360 px de large), puis l'écran d'ordinateur.
4. Utilise du HTML sémantique (`header`, `main`, `nav`, `table`, `form`, `label`), CSS Grid/Flexbox, aucune bibliothèque.

**Contenu de chaque écran**

*Page de connexion*
- Logo ou nom de l'application.
- Champ e-mail, champ mot de passe (avec bouton afficher/masquer), bouton « Se connecter ».
- Zone pour afficher un message d'erreur.

*Barre de navigation (toutes les pages)*
- Liens : Tableau de bord, Produits, Achats, Ventes, Fournisseurs, Clients.
- Nom de l'utilisateur et son rôle, bouton « Déconnexion ».
- Sur mobile : menu qui se replie.
- Les liens non autorisés au `seller` n'apparaissent pas.

*Liste des produits*
- Titre, bouton « Nouveau produit ».
- Barre de recherche, filtre par catégorie, filtre « stock faible ».
- Tableau : nom, SKU, catégorie, stock, prix de vente, date de péremption, actions (modifier).
- Badge rouge « stock faible », badge orange « périme bientôt ».
- Pagination en bas.
- Sur mobile : le tableau devient une liste de cartes.

*Écran de vente (la page la plus importante, 90 % de l'usage)*
- Champ de recherche de produit (par nom ou SKU).
- Liste des produits ajoutés : nom, quantité (+ et −), prix unitaire, total de ligne, bouton retirer.
- Choix du client (facultatif).
- Total général bien visible.
- Boutons « Confirmer la vente » et « Annuler ».
- Message si le stock est insuffisant.

*Tableau de bord*
- 4 cartes : produits sous le seuil, produits qui périment bientôt, chiffre d'affaires du mois, marge du mois.
- Liste des 5 produits les plus vendus.
- Liste des alertes à traiter.

*Commande d'achat*
- Choix du fournisseur, lignes (produit, quantité, prix), statut visible.
- Bouton « Recevoir la marchandise » qui demande les quantités reçues (réception partielle).

**Validation**
- [ ] Les 3 maquettes HTML s'affichent correctement à 360 px et à 1280 px.
- [ ] Le texte est lisible (contraste suffisant) et les boutons sont assez grands pour un doigt.
- [ ] Tu as montré les croquis à quelqu'un (ou imaginé les réponses de Karim) et noté **3 changements**.
- [ ] Le HTML est valide (validateur W3C) et utilise des balises sémantiques.

**Pièges :** passer 3 heures sur les couleurs ; dessiner pour l'ordinateur d'abord ; mettre trop d'informations sur l'écran de vente.

**Livrable :** commit `docs: add wireframes and static HTML mockups`.

---

# PHASE 1 — Backend (J4 à J16)

---

## JOUR 4 — Projet API et outillage

**Objectif :** un projet Node + TypeScript propre, avec le linter et le formatage.

**À faire**
1. Dossier `api/` : `npm init`, installation de TypeScript, Express, Zod, `dotenv`, `pg`, Vitest, Supertest, ESLint, Prettier.
2. `tsconfig.json` en mode **`strict`**.
3. Structure : `src/` avec `routes/`, `services/` (logique métier), `db/` (accès base), `middleware/`, `config/`, `tests/`. Règle : **les routes ne contiennent pas de logique métier**, elles appellent les services.
4. Une première route `GET /health` qui répond `{ status: "ok" }`, et son test.
5. Scripts npm : `dev`, `build`, `start`, `test`, `lint`, `format`.
6. Fichier `.env.example` (sans secrets) et `.gitignore` (qui ignore `.env` et `node_modules`).

**Validation**
- [ ] `npm run dev` démarre le serveur.
- [ ] `npm test` passe (au moins 1 test).
- [ ] `npm run lint` ne signale rien.
- [ ] `.env` n'est pas dans Git.

**Pièges :** mettre toute la logique dans un seul fichier ; oublier de typer les entrées.

**Livrable :** commit `chore(api): setup project, linter and health route`.

---

## JOUR 5 — Docker Compose + PostgreSQL + migrations

**Objectif :** une base PostgreSQL reproductible avec une commande, et un système de migrations.

**À faire**
1. `docker-compose.yml` à la racine : un service PostgreSQL (image officielle), avec un volume pour garder les données, et des variables d'environnement.
2. Deux bases : une pour le développement, une pour les tests (ou un schéma séparé).
3. Configurer l'outil de migrations. Créer une première migration vide, la lancer, la défaire.
4. Module `db/` : un pool de connexions `pg`, lu depuis les variables d'environnement.
5. Un test qui vérifie la connexion à la base.

**Validation**
- [ ] `docker compose up -d` démarre la base.
- [ ] Tu peux te connecter avec `psql` ou un client graphique.
- [ ] Une migration s'applique **et** se défait proprement (up / down).
- [ ] Le test de connexion passe.

**Pièges :** perdre les données en oubliant le volume ; mettre le mot de passe de la base dans Git.

**Livrable :** commit `chore: add docker compose, postgres and migrations setup`.

---

## JOUR 6 — Migrations : première moitié du schéma

**Objectif :** créer les tables de base **à partir de ton schéma du J2**.

**À faire**
1. Migrations pour : `users`, `categories`, `suppliers`, `customers`, `products`.
2. Ajoute les contraintes (`NOT NULL`, `UNIQUE` sur SKU et e-mail, `CHECK` sur prix ≥ 0, énumérations ou `CHECK` pour les rôles).
3. Ajoute les index nécessaires (clés étrangères, recherche par nom/SKU).
4. Chaque migration a son `down`.
5. Script de **données de démonstration** (seed) : 3 utilisateurs (un par rôle), 5 catégories, 30 produits, 4 fournisseurs.

**Validation**
- [ ] Tu peux détruire et recréer toute la base avec 2 commandes (migrations + seed).
- [ ] Insérer un produit avec un prix négatif est **refusé par la base**.
- [ ] Insérer deux produits avec le même SKU est refusé.

**Pièges :** compter sur le code pour garantir l'intégrité, alors que la base doit aussi la garantir.

**Livrable :** commit `feat(db): add users, categories, suppliers, customers, products`.

---

## JOUR 7 — Migrations : achats, ventes, mouvements de stock

**À faire**
1. Migrations pour : `purchase_orders`, `purchase_order_lines`, `sales_orders`, `sales_order_lines`, `stock_movements`, `processed_webhooks`.
2. Contraintes : quantités > 0, statuts limités aux valeurs de R7 et R8, `quantity_received ≤ quantity_ordered` (R9).
3. Sur `stock_movements`, **aucune colonne modifiable** par l'application : on n'écrit que des lignes nouvelles (R3). Option avancée : un déclencheur (trigger) ou des droits qui interdisent `UPDATE` et `DELETE`.
4. Écris et teste en SQL (dans `psql`) les 3 requêtes de ton J2 : stock d'un produit, produits sous le seuil, chiffre d'affaires du mois.
5. Utilise `EXPLAIN` sur la requête de stock et note ce que tu constates.

**Validation**
- [ ] Les 3 requêtes SQL renvoient des résultats corrects sur ton seed.
- [ ] Une ligne de vente avec quantité 0 est refusée.
- [ ] Tu sais expliquer à quoi sert chaque index.

**Livrable :** commit `feat(db): add orders and stock movements tables`.

---

## JOUR 8 — Produits : CRUD + validation + tests **(jour sans IA)**

**Objectif :** ta première fonctionnalité complète, de la route à la base, **avec les tests écrits d'abord** (TDD).

**À faire**
1. Écris d'abord les tests (Supertest) pour : créer, lire, lister, modifier, désactiver un produit.
2. Schémas **Zod** pour valider les entrées. Les réponses d'erreur ont un **format unique** (`{ error: { code, message, details } }`).
3. Implémente : `POST /products`, `GET /products`, `GET /products/:id`, `PATCH /products/:id`, `DELETE /products/:id` (suppression logique).
4. Les requêtes SQL sont **paramétrées** (jamais de concaténation de chaînes).
5. Codes HTTP corrects : 201, 200, 400, 404, 409 (SKU en double).

**Validation**
- [ ] Les tests couvrent le cas normal **et** les cas d'erreur (champ manquant, prix négatif, SKU dupliqué, produit inexistant).
- [ ] Une tentative d'injection SQL (`'; DROP TABLE products;--`) dans la recherche n'a aucun effet.
- [ ] **Tu as fait cette journée sans aucune IA.** Note dans ton journal ce qui t'a bloqué.

**Pièges :** renvoyer une erreur 500 pour une erreur de validation ; oublier l'index sur le SKU.

**Livrable :** commit `feat(api): products CRUD with validation and tests`.

---

## JOUR 9 — Catégories, fournisseurs, clients + pagination et filtres

**À faire**
1. CRUD pour `categories`, `suppliers`, `customers`, avec tests.
2. Pagination (`page`, `pageSize`) avec un maximum, renvoyant aussi le **total**.
3. Recherche par nom et filtres sur `GET /products` (catégorie, actif, stock faible).
4. Tri (`sort=name`, `sort=-price`) avec une **liste blanche** des colonnes autorisées (jamais directement dans le SQL).

**Validation**
- [ ] `pageSize=100000` est ramené au maximum.
- [ ] Un tri sur une colonne non autorisée renvoie une erreur 400.
- [ ] Supprimer une catégorie qui a des produits est refusé avec un message clair.

**Livrable :** commit `feat(api): suppliers, customers, categories, pagination and filters`.

---

## JOUR 10 — Authentification

**À faire**
1. `POST /auth/login` : vérifie l'e-mail et le mot de passe (hash **argon2** ou **bcrypt**), renvoie un **JWT** avec expiration courte.
2. Middleware `authenticate` qui lit et vérifie le token.
3. `GET /auth/me`.
4. Décision (ADR) : où le front stockera le token ? (mémoire, cookie `httpOnly`, localStorage) avec les risques de chacun.
5. Limite de tentatives sur la route de connexion (**rate limiting**).
6. Tests : bon mot de passe, mauvais mot de passe, token expiré, token falsifié, absence de token.

**Validation**
- [ ] Un mot de passe n'apparaît **nulle part** en clair (base, logs, réponses).
- [ ] Les messages d'erreur ne révèlent pas si l'e-mail existe.
- [ ] Toutes les routes (sauf `/health` et `/auth/login`) renvoient 401 sans token.
- [ ] Le secret JWT vient d'une variable d'environnement.

**Pièges :** mettre le JWT_SECRET dans le code ; durée de vie du token trop longue.

**Livrable :** commit `feat(api): authentication with JWT and rate limiting`.

---

## JOUR 11 — Rôles et autorisations

**À faire**
1. Middleware `authorize(...roles)`.
2. Applique les règles : `seller` ne voit pas les prix d'achat ni les fournisseurs (R11), seul `admin` gère les utilisateurs, `manager` gère achats et produits.
3. Pour `seller`, la réponse de `GET /products` **ne contient pas** `purchase_price` (le champ est retiré côté serveur, pas seulement caché dans l'interface).
4. Routes de gestion des utilisateurs (admin seulement).
5. Tests : une matrice « rôle × route » (qui peut faire quoi).

**Validation**
- [ ] Un `seller` qui appelle une route de fournisseur reçoit 403.
- [ ] La réponse JSON d'un `seller` ne contient jamais `purchase_price`.
- [ ] La matrice de tests couvre **toutes** les routes.

**Pièges :** vérifier les droits seulement dans l'interface.

**Livrable :** commit `feat(api): role-based access control with tests`.

---

## JOUR 12 — Mouvements de stock et calcul du stock

**Objectif :** le cœur de l'application (R1, R2, R3).

**À faire**
1. Service `stock` : `getStock(productId)`, `addMovement(...)`.
2. `GET /products/:id/stock` et ajout du stock dans la liste des produits (une seule requête SQL, pas une requête par produit : évite le problème **N+1**).
3. `POST /stock/adjustments` (manager/admin) pour corriger un stock avec un motif obligatoire.
4. Empêcher le stock négatif (R1) : **dans une transaction**, verrouille la ligne du produit (`SELECT ... FOR UPDATE`), calcule le stock, puis insère le mouvement.
5. Tests : entrée, sortie, sortie trop grande (refusée), deux sorties simultanées (une seule doit réussir si le stock ne suffit que pour une).

**Validation**
- [ ] Le test de concurrence (2 requêtes en parallèle) passe de façon stable.
- [ ] Il n'existe aucune route qui modifie ou supprime un mouvement.
- [ ] La liste des produits fait un nombre constant de requêtes SQL, quelle que soit la taille de la page.

**Pièges :** vérifier le stock hors transaction (« check then act »), qui laisse passer la concurrence.

**Livrable :** commit `feat(api): stock movements and stock calculation`.

---

## JOUR 13 — Commandes d'achat et réception

**À faire**
1. Routes : créer un achat (brouillon), ajouter/modifier des lignes (tant que `draft`), confirmer, recevoir (total ou partiel), annuler.
2. La réception crée les mouvements d'entrée (R4) **dans la même transaction** que la mise à jour des quantités reçues.
3. Machine à états (R8) : une fonction centrale qui dit quelles transitions sont permises. Toute autre transition est refusée.
4. Copie du nom et du prix sur la ligne (R10).
5. Tests : réception partielle puis totale, réception excessive (R9), annulation d'un achat déjà reçu (refusée), transitions interdites.

**Validation**
- [ ] Si la création d'un mouvement échoue, la quantité reçue n'est **pas** mise à jour (transaction).
- [ ] Les transitions de statut sont testées une par une.
- [ ] Un achat `received` ne se modifie plus.

**Livrable :** commit `feat(api): purchase orders and receptions`.

---

## JOUR 14 — Commandes de vente

**À faire**
1. Routes : créer une vente (brouillon), lignes, confirmer, terminer, annuler.
2. À la confirmation (R5) : dans **une transaction**, vérifie le stock de **toutes** les lignes (verrouillage des produits dans un ordre fixe pour éviter les blocages mutuels), crée les mouvements de sortie, passe le statut à `confirmed`.
3. À l'annulation d'une vente confirmée (R6) : mouvements inverses.
4. Total calculé côté serveur à partir des lignes (le client n'envoie **jamais** le total).
5. Tests : vente OK, stock insuffisant sur une des lignes (aucune ligne n'est servie), annulation, double confirmation (idempotente ou refusée), prix copié (R10).

**Validation**
- [ ] Une vente de 3 produits dont un est en rupture n'enlève du stock à **aucun** des trois.
- [ ] Changer le prix d'un produit ne change pas les ventes passées.
- [ ] Les montants sont en centimes / `NUMERIC`, jamais en `float` (R12).

**Pièges :** deux lignes pour le même produit dans une vente ; arrondis.

**Livrable :** commit `feat(api): sales orders with stock rules`.

---

## JOUR 15 — Tableau de bord et performance SQL

**À faire**
1. Routes : produits sous le seuil (R13), produits qui périment bientôt (R14, paramètre `days`), chiffre d'affaires et marge du mois, top 5 produits, ventes par jour sur 30 jours.
2. Requêtes d'agrégation (`GROUP BY`, `SUM`, `JOIN`) écrites à la main.
3. Analyse avec `EXPLAIN ANALYZE`. Ajoute les index utiles et mesure l'amélioration sur un **seed de 50 000 mouvements**.
4. Tests sur des jeux de données connus (tu calcules le résultat attendu à la main).

**Validation**
- [ ] Chaque chiffre du tableau de bord est vérifié par un test avec un résultat attendu calculé à la main.
- [ ] Tu as noté avant/après d'au moins un index.
- [ ] Les routes sont réservées aux rôles prévus.

**Livrable :** commit `feat(api): dashboard queries and indexes`.

---

## JOUR 16 — Robustesse, documentation et point de contrôle **(jour sans IA)**

**À faire**
1. Gestionnaire d'erreurs central (jamais de trace d'erreur renvoyée au client en production).
2. Journalisation (logging) structurée, sans données sensibles.
3. En-têtes de sécurité (`helmet`), CORS limité à l'URL du frontend.
4. Documentation de l'API (OpenAPI ou collection Bruno complète).
5. README de l'API : installation, variables d'environnement, lancer les tests, lancer la base.
6. **Point de contrôle :** sans IA, ajoute une nouvelle règle métier simple (par exemple « une vente ne peut pas dépasser 100 lignes ») avec ses tests.

**Validation**
- [ ] Un collègue peut cloner le dépôt, suivre le README, et lancer l'API en moins de 10 minutes.
- [ ] La couverture de tests des règles R1 à R14 est complète.
- [ ] Tu as ajouté la règle de contrôle sans aide.

**Livrable :** commit `docs(api): complete docs and hardening` + tag `v0.1-backend`.

---

# PHASE 2 — Frontend (J17 à J27)

---

## JOUR 17 — Projet React, routage, structure

**À faire**
1. Dossier `web/` avec Vite + React + TypeScript (mode strict), Tailwind, React Router, TanStack Query.
2. Structure : `src/pages`, `src/components`, `src/api`, `src/hooks`, `src/lib`, `src/types`.
3. Layout commun (barre de navigation + zone de contenu), routes pour chaque page (vides pour l'instant), page 404.
4. Variable d'environnement pour l'URL de l'API.
5. ESLint et Prettier, comme côté API.

**Validation**
- [ ] `npm run dev` affiche la barre de navigation et change de page sans rechargement.
- [ ] Aucune URL d'API en dur dans le code.

**Livrable :** commit `chore(web): setup React, router and layout`.

---

## JOUR 18 — Composants de base et design responsive

**À faire**
1. Construis tes composants réutilisables : `Button`, `Input`, `Select`, `Badge`, `Card`, `Table`, `Modal`, `Spinner`, `Alert`.
2. Utilise ce que tu as validé sur tes maquettes du J3 : cibles tactiles assez grandes, contrastes, **mobile-first**.
3. Une page « catalogue de composants » (style guide) pour les voir tous.
4. Accessibilité de base : `label` associé à chaque champ, navigation au clavier, `aria-label` sur les boutons-icônes.

**Validation**
- [ ] Tous les composants sont utilisables au clavier.
- [ ] Le style guide s'affiche bien à 360 px et à 1280 px.
- [ ] Tu as écrit au moins 3 tests de composants (Testing Library).

**Livrable :** commit `feat(web): base UI components`.

---

## JOUR 19 — Connexion et appels API

**À faire**
1. Client API central (`src/api/client`) : ajoute le token, gère les erreurs, renvoie des erreurs typées.
2. Page de connexion (contenu du J3), avec formulaire validé (React Hook Form + Zod).
3. Contexte d'authentification : utilisateur courant, connexion, déconnexion.
4. Routes protégées : redirection vers la connexion si pas de session ; déconnexion automatique si l'API répond 401.
5. Suis ta décision J10 sur le stockage du token.

**Validation**
- [ ] Un message d'erreur clair s'affiche pour un mauvais mot de passe.
- [ ] Rafraîchir la page garde la session (selon ton choix) ou redirige proprement.
- [ ] Les pages protégées ne s'affichent jamais, même une fraction de seconde, sans session.

**Livrable :** commit `feat(web): login and protected routes`.

---

## JOUR 20 — Liste des produits

**À faire**
1. Page produits (contenu du J3) avec TanStack Query : tableau, recherche (avec **debounce**), filtres, pagination, tri.
2. Les filtres sont dans l'**URL** (paramètres de recherche), pour pouvoir partager ou recharger.
3. Badges « stock faible » et « périme bientôt ».
4. États : chargement, liste vide, erreur avec bouton « Réessayer ».
5. Mobile : cartes à la place du tableau.

**Validation**
- [ ] Taper vite dans la recherche ne lance pas une requête par lettre.
- [ ] Rafraîchir la page garde les filtres.
- [ ] Le `seller` ne voit pas la colonne prix d'achat (et l'API ne l'envoie de toute façon pas).

**Livrable :** commit `feat(web): products list`.

---

## JOUR 21 — Formulaire produit

**À faire**
1. Pages créer/modifier un produit avec React Hook Form + Zod (les mêmes règles que l'API).
2. Les erreurs renvoyées par l'API (par exemple SKU déjà utilisé) s'affichent **sous le bon champ**.
3. Désactiver le bouton pendant l'envoi (évite le double clic).
4. Après succès : message de confirmation et mise à jour de la liste (invalidation du cache).
5. Confirmation avant une action destructive (désactiver un produit).

**Validation**
- [ ] Impossible d'envoyer deux fois en double-cliquant.
- [ ] Un SKU en double affiche l'erreur sous le champ SKU.
- [ ] Les montants s'affichent en dirhams avec le bon format, et sont envoyés à l'API en centimes.

**Livrable :** commit `feat(web): product form`.

---

## JOUR 22 — Fournisseurs, catégories, clients

**À faire**
1. Trois pages de gestion (liste + formulaire), en **réutilisant** tes composants et tes hooks. Si tu copies-colles beaucoup, fais un composant générique.
2. Les fournisseurs ne sont visibles que pour `manager` et `admin`.

**Validation**
- [ ] Au maximum 20 % de code dupliqué entre les trois pages.
- [ ] Un `seller` qui tape l'URL d'une page interdite est redirigé.

**Livrable :** commit `feat(web): suppliers, categories, customers`.

---

## JOUR 23 — Commandes d'achat

**À faire**
1. Liste des achats avec filtres par statut.
2. Création : choix du fournisseur, ajout de lignes (recherche de produit), total calculé à l'affichage (mais **recalculé par l'API**).
3. Page de détail avec le statut et les actions possibles selon le statut (confirmer, recevoir, annuler).
4. Écran de réception : saisir les quantités reçues ligne par ligne, avec blocage de la saisie au-dessus de la quantité commandée.

**Validation**
- [ ] Les boutons d'action n'apparaissent que si la transition est possible.
- [ ] Une réception partielle puis totale marche de bout en bout.
- [ ] Le stock du produit est à jour dans la liste des produits après une réception.

**Livrable :** commit `feat(web): purchase orders UI`.

---

## JOUR 24 — Écran de vente (mobile d'abord)

**Objectif :** la page la plus importante. Karim l'utilise tout le temps, sur téléphone.

**À faire**
1. Page de vente (contenu du J3), pensée **pour un doigt** : gros boutons +/−, recherche toujours visible, total collé en bas de l'écran.
2. Recherche de produit rapide (par nom ou SKU), avec le stock affiché.
3. Empêcher d'ajouter plus que le stock disponible, avec un message clair.
4. Confirmation de vente → appel API → écran de succès avec un bouton « Nouvelle vente ».
5. Si l'API refuse (stock insuffisant à cause d'une autre vente simultanée), l'erreur indique **quel produit** pose problème.

**Validation**
- [ ] Une vente de 3 produits se fait en moins de 30 secondes sur téléphone.
- [ ] Le panier ne se perd pas si on rafraîchit la page (stockage local au choix).
- [ ] Aucun calcul d'argent en `float` côté interface.

**Livrable :** commit `feat(web): sales screen`.

---

## JOUR 25 — Tableau de bord

**À faire**
1. Page d'accueil avec les 4 cartes et les listes (contenu du J3).
2. Un graphique simple des ventes sur 30 jours (bibliothèque légère de ton choix).
3. Chaque alerte est un lien vers la liste filtrée correspondante.
4. États de chargement (squelettes) et d'erreur par bloc, pour qu'une erreur sur un bloc ne casse pas toute la page.

**Validation**
- [ ] Les chiffres affichés correspondent à ceux de tes tests API.
- [ ] La page reste lisible sur téléphone.
- [ ] Le `seller` ne voit pas la marge.

**Livrable :** commit `feat(web): dashboard`.

---

## JOUR 26 — Robustesse de l'interface

**À faire**
1. Gestion globale des erreurs (error boundary), messages utilisateur clairs, aucun message technique.
2. Notifications (toasts) cohérentes pour succès/erreur.
3. Accessibilité : parcours complet de l'application au clavier uniquement ; vérification des contrastes ; audit **Lighthouse** et correction des principaux points.
4. Test sur un vrai téléphone (via le réseau local) ou l'émulation mobile du navigateur.
5. Performance : chargement différé des pages (lazy loading), taille du bundle.

**Validation**
- [ ] Score Lighthouse accessibilité ≥ 90.
- [ ] Aucune erreur dans la console du navigateur.
- [ ] L'application est utilisable sans souris.

**Livrable :** commit `feat(web): error handling, a11y and performance`.

---

## JOUR 27 — Tests frontend et point de contrôle **(jour sans IA)**

**À faire**
1. Tests de composants et de pages importantes : connexion, liste produits, écran de vente (avec l'API simulée).
2. Un test de bout en bout (Playwright, facultatif mais recommandé) : se connecter → faire une vente → vérifier le stock.
3. **Point de contrôle :** sans IA, ajoute un filtre « catégorie » sur la liste des achats avec ses tests.

**Validation**
- [ ] Les tests passent et couvrent les parcours critiques.
- [ ] Tu as ajouté le filtre sans aide.

**Livrable :** commit `test(web): add component and e2e tests` + tag `v0.2-frontend`.

---

# PHASE 3 — Production et intégration Shopify (J28 à J34)

---

## JOUR 28 — Dockerfiles

**À faire**
1. Un `Dockerfile` pour l'API et un pour le web, en **multi-étapes** (build puis image finale légère).
2. Image finale qui tourne avec un utilisateur **non root**.
3. Fichier `.dockerignore`.
4. Le frontend compilé est servi par un serveur web léger.

**Validation**
- [ ] `docker build` fonctionne pour les deux images.
- [ ] L'image finale ne contient ni les dépendances de développement ni le code source des tests.
- [ ] Taille des images notée.

**Livrable :** commit `chore: add Dockerfiles`.

---

## JOUR 29 — Compose complet

**À faire**
1. `docker-compose.yml` avec 3 services : base, API, web. Vérifie l'état de santé (`healthcheck`) de la base avant de démarrer l'API.
2. Migrations lancées automatiquement ou par une commande documentée.
3. Toutes les variables d'environnement documentées dans `.env.example`.
4. README racine : démarrer toute l'application avec **une commande**.

**Validation**
- [ ] Sur un dossier propre, `docker compose up` démarre l'application complète.
- [ ] Redémarrer ne perd pas les données.
- [ ] Aucun secret dans les fichiers versionnés.

**Livrable :** commit `chore: full docker compose stack`.

---

## JOUR 30 — Intégration continue (GitHub Actions)

**À faire**
1. Workflow qui, à chaque push et chaque Pull Request : installe, lance le linter, les tests (avec une base PostgreSQL de test), et compile l'API et le web.
2. Cache des dépendances pour accélérer.
3. Protection de la branche `main` : fusion seulement si le workflow est vert.
4. Badge d'état dans le README.

**Validation**
- [ ] Une PR avec un test cassé est **bloquée**.
- [ ] Le workflow passe en moins de quelques minutes.

**Livrable :** commit `ci: add GitHub Actions workflow`.

---

## JOUR 31 — Déploiement

**À faire**
1. Choisis un hébergeur (vérifie les conditions actuelles des offres gratuites ou bon marché) et note ton choix dans `docs/decisions.md`.
2. Déploie la base, l'API et le web, avec les variables d'environnement configurées sur l'hébergeur.
3. HTTPS actif, CORS configuré avec l'URL réelle du frontend.
4. Sauvegarde de la base : une procédure documentée et testée (restauration comprise).
5. Une route `/health` surveillée.

**Validation**
- [ ] L'application est accessible par une URL publique, en HTTPS.
- [ ] Tu as **restauré** une sauvegarde avec succès (pas seulement créé).
- [ ] Aucun secret n'est visible dans le dépôt ni dans l'interface.

**Livrable :** commit `docs: deployment guide` + application en ligne.

---

## JOUR 32 — Shopify, partie 1 : recevoir un webhook

**À faire**
1. Crée une **boutique de développement** Shopify (via le programme Partner, vérifie les conditions actuelles) avec quelques produits dont les **SKU correspondent** à ceux de ta base.
2. Lis la documentation Shopify sur les webhooks (sujets `orders/create` et `orders/cancelled`).
3. Route `POST /webhooks/shopify` qui lit le **corps brut** de la requête.
4. **Vérifie la signature** (HMAC, en-tête fourni par Shopify) avec le secret de l'application, avant tout traitement. Refuse (401) si elle est invalide.
5. Pour tester en local, expose ton API avec un tunnel (ngrok ou équivalent), ou teste directement sur ton déploiement.

**Validation**
- [ ] Une requête avec une mauvaise signature est refusée.
- [ ] Une vraie commande de test Shopify arrive dans tes logs.
- [ ] Le secret Shopify est une variable d'environnement.

**Pièges :** parser le JSON avant de calculer la signature (la signature se calcule sur le corps brut) ; comparer les signatures avec `==` au lieu d'une comparaison à temps constant.

**Livrable :** commit `feat(api): shopify webhook receiver with signature check`.

---

## JOUR 33 — Shopify, partie 2 : créer la vente, idempotence

**À faire**
1. À la réception de `orders/create` : associe chaque ligne à un produit par **SKU**, crée une vente et les mouvements de sortie, dans **une transaction**.
2. **Idempotence (R15)** : enregistre l'identifiant unique de chaque webhook reçu (table `processed_webhooks`). Un doublon renvoie 200 sans rien refaire.
3. Gère les cas : SKU inconnu (enregistre un échec visible pour Karim, ne perds pas la commande), stock insuffisant (la commande en ligne existe déjà : crée la vente mais signale la rupture), commande annulée (`orders/cancelled` → mouvements inverses, R6).
4. Réponds vite à Shopify (le traitement lourd ne doit pas dépasser le délai de réponse attendu : vérifie la limite dans la doc).
5. Tests avec des **payloads réels** (copiés des journaux).

**Validation**
- [ ] Envoyer deux fois le même webhook ne crée qu'**une seule** vente.
- [ ] Un SKU inconnu ne fait pas planter l'API et laisse une trace consultable.
- [ ] Annuler la commande en ligne remet le stock.

**Livrable :** commit `feat(api): shopify order sync with idempotency`.

---

## JOUR 34 — Finition et point de contrôle **(jour sans IA)**

**À faire**
1. Page d'administration simple : liste des webhooks traités et des échecs.
2. README final : à quoi sert le projet, captures d'écran, architecture (un schéma), comment lancer, comment tester, décisions principales.
3. **Vidéo de démonstration en anglais (3 à 5 minutes)** : le problème de Karim, l'application, le flux Shopify → stock, l'architecture. Mets-la sur ton profil.
4. **Point de contrôle sans IA :** décris à voix haute, en anglais, le parcours d'une vente de la requête HTTP jusqu'à la base, et explique les protections (transaction, verrou, validation, droits).

**Validation**
- [ ] Quelqu'un qui ne te connaît pas comprend le projet en lisant le README.
- [ ] La vidéo est claire et sans trop d'hésitations.
- [ ] Tu as répondu au point de contrôle sans notes.

**Livrable :** tag `v1.0`.

---

# PHASE 4 — Refonte (J35 à J38)

*Le vrai métier : un besoin change et il faut adapter le code sans tout casser.*

**Nouveau besoin de Karim :**
> « Finalement j'ouvre un deuxième magasin à Marrakech. Je veux voir le stock de chaque magasin, transférer de la marchandise de l'un à l'autre, et que les vendeurs de chaque magasin ne voient que le leur. »

## JOUR 35 — Analyse d'impact
1. Liste tout ce qui doit changer : base, API, règles métier, droits, interface, Shopify.
2. Écris les nouvelles user stories et règles (par exemple : un transfert = une sortie dans un magasin + une entrée dans l'autre, dans une transaction).
3. Documente les décisions (ADR).

**Validation :** un document d'analyse qui liste au moins 10 impacts.

## JOUR 36 — Migration de la base
1. Ajoute la notion de magasin (`stores`). Écris une migration **sans perdre les données existantes** : tout le stock actuel est rattaché au magasin d'origine.
2. Teste la migration sur un seed volumineux, avec retour arrière.

**Validation :** les anciens tests passent toujours (ou sont modifiés pour de bonnes raisons que tu expliques).

## JOUR 37 — API et règles
1. Stock par magasin, transferts entre magasins, droits par magasin.
2. Adapte le webhook Shopify (de quel magasin sort la commande en ligne ?).
3. Tests pour toutes les nouvelles règles.

**Validation :** un `seller` du magasin A ne peut ni voir ni vendre le stock du magasin B.

## JOUR 38 — Interface et rétrospective
1. Sélecteur de magasin, écran de transfert, tableau de bord par magasin.
2. **Rétrospective** dans `docs/retrospective.md` : ce qui a cassé, ce que tu aurais conçu autrement, ce que tu as appris. Ajoute-la à ton README.

**Validation :** la rétrospective est honnête et précise. Tag `v2.0`.

---

# 9. Suivi de progression

À copier dans un fichier à part et cocher chaque jour.

- [ ] J0 Installation
- [ ] J1 Besoins · [ ] J2 Modèle de données · [ ] J3 Maquettes HTML/CSS
- [ ] J4 Projet API · [ ] J5 Docker + PostgreSQL · [ ] J6 Migrations 1 · [ ] J7 Migrations 2
- [ ] J8 Produits (sans IA) · [ ] J9 Catégories/fournisseurs/clients · [ ] J10 Authentification
- [ ] J11 Rôles · [ ] J12 Mouvements de stock · [ ] J13 Achats · [ ] J14 Ventes
- [ ] J15 Tableau de bord · [ ] J16 Robustesse (sans IA)
- [ ] J17 Projet React · [ ] J18 Composants · [ ] J19 Connexion · [ ] J20 Liste produits
- [ ] J21 Formulaire produit · [ ] J22 Autres pages · [ ] J23 Achats UI · [ ] J24 Écran de vente
- [ ] J25 Tableau de bord UI · [ ] J26 Robustesse UI · [ ] J27 Tests front (sans IA)
- [ ] J28 Dockerfiles · [ ] J29 Compose · [ ] J30 CI · [ ] J31 Déploiement
- [ ] J32 Shopify 1 · [ ] J33 Shopify 2 · [ ] J34 Finition (sans IA)
- [ ] J35 Analyse refonte · [ ] J36 Migration · [ ] J37 API refonte · [ ] J38 Interface + rétrospective

**Journal quotidien (5 lignes)**
- Ce que j'ai fait.
- Ce qui m'a bloqué, et combien de temps.
- Ce que j'ai compris.
- Ce que je ne comprends pas encore.
- Plan pour demain.

---

# 10. Vocabulaire anglais à connaître

- besoin = *requirement* · récit utilisateur = *user story* · critères d'acceptation = *acceptance criteria*
- règle métier = *business rule* · périmètre = *scope*
- base de données = *database* · migration = *migration* · clé étrangère = *foreign key* · contrainte = *constraint* · index = *index*
- transaction = *transaction* · verrou = *lock* · concurrence = *concurrency* · idempotence = *idempotency*
- point d'entrée de l'API = *endpoint* · validation = *validation* · pagination = *pagination*
- authentification = *authentication* · autorisation = *authorization* · jeton = *token* · rôle = *role*
- test unitaire = *unit test* · test d'intégration = *integration test* · test de bout en bout = *end-to-end (e2e) test*
- déploiement = *deployment* · intégration continue = *continuous integration (CI)* · conteneur = *container*
- demande de fusion = *pull request (PR)* · branche = *branch* · fusion = *merge*
- refonte = *refactoring* · dette technique = *technical debt* · rétrospective = *retrospective*

**Phrase à savoir dire en entretien :**
> « I built an inventory and order management system for a pet shop. It has a PostgreSQL database with business rules around stock, a tested REST API, a React interface, a Shopify webhook integration with idempotency, and it's deployed with Docker and continuous integration. »
