# Plan Odoo — objectifs jour par jour (1er décembre 2026 → 6 février 2027)

> Version 2, réécrite le 1er décembre 2026. Elle remplace le plan du 20 octobre.
> C'est le plan du **bloc du matin (07:00 – 12:00)**. Le calendrier complet (matin, après-midi, candidatures) est dans `PLANNING_HORAIRES.md`.
> Les heures sont celles de ton téléphone (GMT).
> Chaque jour a un **objectif**, un **contenu**, un **livrable** et une question **« Je sais expliquer »**.

---

## 0. Ce qui a changé par rapport à la version 1

- **Python est fait** (Practical Python terminé). On commence directement par Odoo.
- **Odoo devient la priorité.** StockPet passe à l'après-midi jusqu'au 11 décembre seulement (J11 à J14 + clôture du backend), puis il est **mis en pause**. L'ancien plan faisait avancer les deux à plein régime : c'était trop.
- **Ton atout :** tu as travaillé comme magasinier sur Odoo. Tu connais déjà les réceptions, les transferts, les inventaires et les livraisons côté utilisateur. Le plan s'appuie dessus : quand tu codes, relie toujours le code à ce que tu voyais à l'écran en entrepôt.
- **Candidatures :** préparation du CV le 5 décembre, liste de cibles le 12, premiers envois **à partir du 14 décembre** (rythme léger), rythme soutenu **à partir du 4 janvier**.

**Version d'Odoo :** utilise la dernière version stable proposée par l'image Docker officielle et la documentation **de la même version** (sélecteur de version en haut de la doc). Note dans `docs/decisions.md` laquelle tu as choisie. Quand tu regardes les offres d'emploi, note aussi les versions demandées : beaucoup de clients tournent encore sur des versions plus anciennes.

---

## 1. Règles du bloc du matin

1. **07:00 – 10:00 : contenu nouveau.** Lis, tape, exécute, casse, répare.
2. **10:00 – 11:00 : vraie pause.** Marche, air frais, pas d'écran.
3. **11:00 – 12:00 : refaire de mémoire.** Fichier vide, sans regarder la documentation.
4. **Pas d'IA le matin**, sauf pour comprendre un message d'erreur après 20 minutes de recherche (l'IA explique le message, elle n'écrit pas le code).
5. **N'ouvre jamais la solution du tutoriel** avant d'avoir bloqué plus de 30 minutes.
6. **Dépôts Git :** `odoo-dev` (ton environnement Docker), `odoo-estate` (le module immobilier du tutoriel), puis `odoo-petshop` (ton module animalerie). Une branche par chapitre ou par fonctionnalité, comme dans StockPet.
7. **Chaque soir :** un commit, 5 lignes de journal, la question « Je sais expliquer » du jour.

**Comment savoir si tu es dans le rythme :**
- Tu réponds à la question du jour sans notes, à voix haute : tu es dans le rythme.
- Tu échoues 2 jours de suite : le jour suivant commence par refaire la notion qui bloque (le planning se décale, ce n'est pas grave).
- Tu as plus de 3 jours de retard : on ajuste le planning ensemble. Ne saute jamais les samedis « refaire sans IA ».

---

## 2. Semaine 1 (1er – 5 décembre) — Installation et premiers chapitres

> Source : tutoriel officiel **Server framework 101** (documentation développeur d'Odoo, rubrique *Tutorials*).

### O1 — Mar 1er déc
- **Objectif :** avoir Odoo qui tourne chez toi, avec un dossier pour tes modules.
- **Contenu :** dans un nouveau dépôt `odoo-dev`, écris un `docker-compose.yml` avec deux services : PostgreSQL et Odoo (image officielle). Monte un dossier local `addons/` dans le conteneur Odoo pour tes modules, et un fichier de configuration `odoo.conf`. Crée une base, active le **mode développeur**, installe les applications Ventes et Inventaire avec les données de démonstration.
- **Livrable :** `docker compose up -d` démarre Odoo, accessible dans le navigateur. README de 10 lignes : comment démarrer, comment redémarrer Odoo après un changement de code, comment mettre à jour un module.
- **Je sais expliquer :** le rôle de PostgreSQL, du serveur Odoo et de l'`addons_path` ; pourquoi il faut redémarrer ou mettre à jour le module après un changement.
- **Piège :** les droits de fichiers sur le dossier monté. Si Odoo ne voit pas ton module, vérifie d'abord le chemin dans `odoo.conf` et le contenu du conteneur.

### O2 — Mer 2 déc
- **Objectif :** comprendre l'architecture d'Odoo et créer la structure d'un module.
- **Contenu :** **chap. 1** (architecture multi-tiers, modules) et **chap. 2** (nouvelle application, structure du dossier, `__manifest__.py`).
- **Livrable :** le module `estate` installable (vide), commit dans `odoo-estate`.
- **Je sais expliquer :** ce que contient un module, le rôle de `__manifest__.py` et de `__init__.py`.

### O3 — Jeu 3 déc
- **Objectif :** créer ton premier modèle et ouvrir son accès.
- **Contenu :** **chap. 3** (ORM, types de champs) et **chap. 4** (fichiers CSV, droits d'accès).
- **Livrable :** le modèle `estate.property` avec ses champs et `ir.model.access.csv`.
- **Je sais expliquer :** ce qu'est l'ORM et quelle table il crée dans PostgreSQL (va la voir avec `psql`, compare avec tes migrations StockPet) ; pourquoi un modèle sans droits d'accès est invisible.

### O4 — Ven 4 déc (07:00 – 11:45)
- **Objectif :** voir ton modèle dans l'interface.
- **Contenu :** **chap. 5** (fichiers XML, actions, menus, valeurs par défaut) et **chap. 6** (vues liste, formulaire, recherche, domaines).
- **Livrable :** menus + vues liste, formulaire et recherche des biens.
- **Je sais expliquer :** la chaîne menu → action → vue ; ce qu'est un domaine (`[('state', '=', 'new')]`).

### O5 — Sam 5 déc (07:00 – 11:00, sans IA)
- **Objectif :** vérifier que tu sais refaire seul les chapitres 2 à 6.
- **Contenu :** depuis un dossier vide : un module avec un modèle, 5 champs, les droits, un menu et deux vues.
- **Livrable :** le mini-module + une note : ce qui a bloqué.

---

## 3. Semaine 2 (7 – 12 décembre) — Le cœur du tutoriel

### O6 — Lun 7 déc
- **Objectif :** relier des modèles entre eux.
- **Contenu :** **chap. 7** (Many2one, One2many, Many2many). Chapitre dense : toute la matinée.
- **Livrable :** `estate.property.type`, `estate.property.tag`, `estate.property.offer` reliés.
- **Je sais expliquer :** la différence entre Many2one, One2many et Many2many, et quelle table porte la clé étrangère (regarde dans `psql`).

### O7 — Mar 8 déc
- **Objectif :** automatiser des calculs.
- **Contenu :** **chap. 8** (champs calculés avec `@api.depends`, fonction inverse, `onchange`).
- **Livrable :** surface totale, meilleure offre et date limite calculées.
- **Je sais expliquer :** la différence entre un champ calculé et un `onchange` ; pourquoi `@api.depends` est nécessaire ; ce que veut dire `store=True`.

### O8 — Mer 9 déc
- **Objectif :** ajouter des actions et des garde-fous.
- **Contenu :** **chap. 9** (boutons d'action) et **chap. 10** (contraintes SQL et Python).
- **Livrable :** boutons « Vendu » / « Annuler » et contraintes (prix positif, prix de vente ≥ 90 % du prix attendu).
- **Je sais expliquer :** quand choisir une contrainte SQL plutôt qu'une contrainte Python. Lien avec StockPet : tes `CHECK` en base.

### O9 — Jeu 10 déc
- **Objectif :** des vues propres.
- **Contenu :** **chap. 11** (vues inline, widgets, ordre des listes, boutons de statistiques, décorations).
- **Livrable :** vues soignées (badges de statut, ordre, bouton de statistiques).
- **Je sais expliquer :** ce qu'est une vue inline et ce que fait un widget.

### O10 — Ven 11 déc (07:00 – 11:45)
- **Objectif :** étendre Odoo sans modifier son code. **C'est le cœur du métier de développeur Odoo.**
- **Contenu :** **chap. 12** (héritage Python, `_inherit`, héritage de vues avec XPath).
- **Livrable :** extension de `res.users` (liste des biens d'un agent) et de sa vue.
- **Je sais expliquer :** `_inherit` pour étendre un modèle existant ; comment on insère un champ dans une vue existante avec XPath ; pourquoi on ne modifie jamais le code source d'Odoo.

### O11 — Sam 12 déc (07:00 – 11:00, sans IA)
- **Objectif :** vérifier les chapitres 7 à 12.
- **Contenu :** depuis zéro : deux modèles reliés, un champ calculé, un bouton, une contrainte, une extension avec `_inherit`.
- **Livrable :** le mini-module refait + la liste de ce qui a bloqué.

---

## 4. Semaine 3 (14 – 19 décembre) — Fin du tutoriel, tests, sécurité

À partir de cette semaine, **les après-midi passent au fonctionnel Odoo** (voir `PLANNING_HORAIRES.md`).

### O12 — Lun 14 déc
- **Objectif :** faire dialoguer ton module avec un autre.
- **Contenu :** **chap. 13** (module de liaison : créer une facture à la vente d'un bien).
- **Livrable :** module `estate_account` : la vente d'un bien crée une facture.
- **Je sais expliquer :** pourquoi on fait un module de liaison au lieu d'ajouter `account` dans les dépendances d'`estate` ; ce que fait `super()` dans une méthode surchargée.

### O13 — Mar 15 déc
- **Objectif :** terminer le tutoriel.
- **Contenu :** **chap. 14** (QWeb, vue kanban) et **chap. 15** (conventions de code).
- **Livrable :** vue kanban des biens. **Tutoriel terminé.**
- **Je sais expliquer :** ce qu'est QWeb ; deux règles de style de code Odoo.

### O14 — Mer 16 déc
- **Objectif :** savoir tester un module.
- **Contenu :** tutoriel **« Safeguard your code with unit tests »**.
- **Livrable :** au moins 3 tests qui passent (une contrainte, un champ calculé, une action).
- **Je sais expliquer :** comment lancer les tests d'un module ; ce que fait `TransactionCase` (et le lien avec les transactions de StockPet).

### O15 — Jeu 17 déc
- **Objectif :** données et sécurité.
- **Contenu :** tutoriels **« Define module data »** puis **« Restrict access to data »** (groupes, droits d'accès, règles d'enregistrement).
- **Livrable :** données de démonstration chargées + une règle d'enregistrement (chaque agent ne voit que ses biens).
- **Je sais expliquer :** données maîtres vs démonstration ; identifiant XML ; droit d'accès vs règle d'enregistrement. Lien avec StockPet : le `seller` qui ne voit pas les prix d'achat (R11).

### O16 — Ven 18 déc (07:00 – 11:45, sans regarder)
- **Objectif :** mesurer ce qui est vraiment acquis.
- **Contenu :** refais le module immobilier depuis zéro en 4 h : modèles, relations, vues, sécurité, un champ calculé, une contrainte, un test.
- **Livrable :** le module refait + la liste de ce que tu n'as pas su refaire (ce sont tes points à retravailler).

### O17 — Sam 19 déc (07:00 – 11:00, sans IA)
- **Objectif :** bilan n°1.
- **Contenu :** réponds à voix haute, en anglais, aux questions du bilan n°1 (`PLANNING_HORAIRES.md`, §8). Enregistre-toi.
- **Livrable :** l'enregistrement + la liste des trous.

---

## 5. Semaine 4 (21 – 26 décembre) — OWL, lecture de code, conception

### O18 — Lun 21 déc
- **Objectif :** comprendre OWL, le framework JavaScript d'Odoo.
- **Contenu :** tutoriel **« Discover the web framework », chap. 1 (Owl components)**. Tu connais React : compare à chaque étape (composant, props, état, cycle de vie).
- **Livrable :** module `awesome_owl` avec les étapes du chapitre.
- **Je sais expliquer :** ce qu'est un composant OWL, les props, et une différence avec React.

### O19 — Mar 22 déc
- **Objectif :** un tableau de bord dans Odoo.
- **Contenu :** **chap. 2 (Build a dashboard)**, étapes 1 à 6 (layout, services, appels serveur, cache, graphique).
- **Livrable :** module `awesome_dashboard` avec graphique.
- **Je sais expliquer :** ce qu'est un service OWL ; comment le front appelle le serveur.

### O20 — Mer 23 déc
- **Objectif :** lire du code professionnel.
- **Contenu :** **lecture de 2 petits modules OCA** (moins de 300 lignes de Python, avec des tests), par exemple dans `OCA/stock-logistics-workflow` ou `OCA/product-attribute`. Pour chacun : manifeste, modèles, vues, sécurité, tests, README.
- **Livrable :** 2 fiches de lecture + « 3 motifs que je retrouve ».
- **Je sais expliquer :** comment un module OCA organise ses tests et son README.

### O21 — Jeu 24 déc
- **Objectif :** savoir ce qu'Odoo fait déjà, avant de coder ton module.
- **Contenu :** dans ta base de démonstration, installe et explore le module standard de **dates de péremption** (`product_expiry`, il dépend de la gestion par lots), les règles de réapprovisionnement et les alertes de stock. Lis aussi son code : modèles étendus, champs ajoutés.
- **Livrable :** une page « Ce qu'Odoo fait déjà pour une animalerie » (natif / à ajouter).
- **Je sais expliquer :** pourquoi un client paie un développeur alors qu'Odoo fait déjà beaucoup.

### O22 — Ven 25 déc (07:00 – 11:45)
- **Objectif :** concevoir ton module animalerie sur papier.
- **Contenu :** reprends la demande de Karim (`PLAN_STOCKPET.md`, §1). Pour chaque besoin : natif Odoo, configuration, ou code à écrire. Décide quels modèles tu étends (`product.template`, `stock.lot`, …) et ce que tu ajoutes (espèce, alertes « périme bientôt » avec délai configurable, tableau de bord, intégration Shopify, assistant de remise).
- **Livrable :** `docs/odoo-petshop-design.md` dans le dépôt `odoo-petshop` : modèles, champs, dépendances, vues, sécurité, tests prévus.
- **Je sais expliquer :** pourquoi ton module **étend** les modèles existants au lieu de recréer des tables comme dans StockPet.

### O23 — Sam 26 déc (07:00 – 11:00, sans IA)
- **Objectif :** revue.
- **Contenu :** refais de mémoire une extension de modèle (`_inherit`), une vue héritée (XPath) et un composant OWL simple.

---

## 6. Semaines 5 et 6 (28 décembre – 9 janvier) — Module `odoo-petshop`

### O24 — Lun 28 déc
- **Objectif :** la structure du module.
- **Contenu :** dossier, manifeste (dépendances : `stock`, `sale`, `purchase`, `product_expiry` selon ta conception), groupes de sécurité, droits d'accès.
- **Livrable :** module installable, vide mais propre.

### O25 — Mar 29 déc
- **Objectif :** étendre les produits.
- **Contenu :** champs ajoutés (espèce, catégorie animale, délai d'alerte de péremption…) et vues héritées du formulaire produit.
- **Livrable :** les champs sont visibles et enregistrés.

### O26 — Mer 30 déc
- **Objectif :** la logique métier.
- **Contenu :** champs calculés (jours avant péremption, statut « OK / bientôt / périmé »), contraintes, menu « Animalerie » avec vues liste, recherche et filtres (« périme bientôt », « stock bas »).
- **Livrable :** statut calculé visible et filtrable.

### O27 — Jeu 31 déc
- **Objectif :** tests.
- **Contenu :** au moins 5 tests (calcul du statut, contraintes, droits d'un vendeur).
- **Livrable :** les tests passent.

### Ven 1er janvier : jour férié, repos.

### O28 — Sam 2 janv (07:00 – 11:00, sans IA)
- **Objectif :** revue : refais un champ calculé, une vue héritée et un test depuis zéro.

### O29 — Lun 4 janv
- **Objectif :** rapports.
- **Contenu :** tutoriel **« Build PDF Reports »** : rapport PDF des produits qui périment bientôt.
- **Livrable :** le rapport s'imprime depuis la liste.

### O30 — Mar 5 janv
- **Objectif :** un assistant (wizard).
- **Contenu :** modèle transitoire : « appliquer une remise aux produits qui périment dans N jours ». Cas limites : stock à zéro, produit sans date.
- **Livrable :** l'assistant fonctionne, avec un test.

### O31 — Mer 6 janv
- **Objectif :** intégration avec une boutique en ligne, partie 1.
- **Contenu :** un contrôleur HTTP Odoo qui reçoit un webhook Shopify (ou WooCommerce) : lecture du corps brut, **vérification de la signature HMAC** avant tout traitement.
- **Livrable :** une requête signée est acceptée, une requête mal signée est refusée.

### O32 — Jeu 7 janv
- **Objectif :** intégration, partie 2.
- **Contenu :** création de la commande de vente par SKU, **idempotence** (un webhook reçu deux fois ne crée qu'une commande), SKU inconnu enregistré comme erreur visible, tests.
- **Livrable :** tests de l'intégration.
- **Je sais expliquer :** l'idempotence et pourquoi la signature se calcule sur le corps brut.

### O33 — Ven 8 janv (07:00 – 11:45)
- **Objectif :** tableau de bord.
- **Contenu :** un tableau de bord OWL (ou une vue graphique/pivot) : produits qui périment, stock bas, top ventes.
- **Livrable :** tableau de bord accessible depuis le menu Animalerie.

### O34 — Sam 9 janv (07:00 – 11:00, sans IA)
- **Objectif :** revue de la semaine.

---

## 7. Semaine 7 (11 – 16 janvier) — Qualité et présentation

### Lun 11 janv : jour férié (Manifeste de l'Indépendance), à vérifier. Repos ou rattrapage léger.

### O35 — Mar 12 janv
- **Objectif :** normes OCA.
- **Contenu :** structure du dépôt, noms de modèles et de fichiers, README au format OCA, `pre-commit` si tu le souhaites.
- **Livrable :** module aux normes + README (installation, configuration, usage, captures).

### O36 — Mer 13 janv
- **Objectif :** démonstration en anglais.
- **Contenu :** vidéo de 3 à 5 minutes : le problème de l'animalerie, ce qu'Odoo fait déjà, ce que ton module ajoute, une démonstration.
- **Livrable :** vidéo + lien dans le README.

### O37 — Jeu 14 janv
- **Objectif :** première contribution open source.
- **Contenu :** une issue d'un module OCA : correction, test manquant ou amélioration de documentation.
- **Livrable :** une pull request, même petite.

### O38 — Ven 15 janv (07:00 – 11:45)
- **Objectif :** les versions d'Odoo.
- **Contenu :** les notes de version entre la version que demandent les offres et la tienne. Ce qui change pour un développeur (vues, OWL, API de l'ORM). Notions de migration d'un module d'une version à l'autre.
- **Livrable :** une page « Différences entre versions » pour tes entretiens.

### O39 — Sam 16 janv (07:00 – 11:00)
- **Objectif :** bilan n°2 + simulation d'entretien complète (français puis anglais).
- **Contenu :** questions du §8 de `PLANNING_HORAIRES.md`.
- **Livrable :** liste des questions où tu as hésité.

---

## 8. Semaines 8 à 10 (18 janvier – 6 février) — Marge et approfondissement

- **Matins :** d'abord rattraper le retard. Sinon, approfondir selon les offres que tu vois : intégrations API (XML-RPC / JSON-RPC), rapports QWeb avancés, OWL (étapes 9 à 12 du tableau de bord), comptabilité côté développeur, migration d'un module entre deux versions.
- **Après-midi :** candidatures, entretiens, tests techniques. Si tu as du temps : reprendre StockPet au J15 (voir `PLANNING_HORAIRES.md`).
- **Dimanches : repos.**

---

## 9. Récapitulatif des livrables (portfolio)

- `odoo-dev` : ton environnement Docker Odoo, documenté.
- `odoo-estate` : le module immobilier du tutoriel, avec tests.
- `awesome_owl` et `awesome_dashboard` : les tutoriels OWL.
- `odoo-petshop` : ton module animalerie (tests, intégration Shopify, rapport, assistant, README, vidéo en anglais).
- `stockpet` : ton API Node/TypeScript/PostgreSQL (backend `v0.1`).
- Une contribution à un module OCA.

**Phrase à savoir dire en entretien :**

> « I have two years of experience as a developer in an agency, and I used Odoo Inventory every day as a warehouse operator. I'm now specializing in Odoo development: I completed the official tutorials and built a pet shop module that extends products and stock, with computed fields, security rules, a PDF report, a wizard, a Shopify webhook integration with idempotency, and tests. »
