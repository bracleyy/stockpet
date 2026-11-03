# Plan Python + Odoo — objectifs jour par jour (20 octobre 2026 → 9 janvier 2027)

> C'est le pendant de `PLAN_STOCKPET.md` pour le **bloc du matin (07:00 – 12:00)**.
> Les heures sont celles de ton téléphone (GMT). Le calendrier global est dans `PLANNING_HORAIRES.md`.
> Chaque jour a un **objectif**, un **contenu**, un **livrable** et une **question de contrôle**.

---

## 0. Est-ce le bon rythme ? Mon évaluation honnête

**Python (20 – 31 octobre) : rythme correct, plutôt confortable.**
- Practical Python représente environ 25 à 35 heures de travail (c'est mon estimation, pas un chiffre officiel).
- Tu as 8 matinées de 4 h, donc environ 32 h. Comme tu connais déjà JavaScript, tu peux même aller un peu plus vite.
- Le vrai risque n'est pas la vitesse. C'est de **lire sans taper**. Règle : tu tapes chaque exemple et tu fais chaque exercice.

**Tutoriel Odoo (2 – 20 novembre) : rythme serré mais réaliste.**
- 15 chapitres en 13 matinées, soit 1 à 2 chapitres par jour.
- Les chapitres les plus denses sont le **7** (relations), le **8** (champs calculés), le **11** (finitions) et le **12** (héritage). Ils ont chacun une matinée entière.
- Le risque principal est l'installation d'Odoo sous Windows (le 2 novembre). Si elle te coûte 2 jours, tout se décale. C'est pour ça qu'il y a une marge de 2 semaines à la fin.

**Module animalerie (3 – 18 décembre) : la partie la plus serrée.**
- Deux semaines pour concevoir, coder, tester et documenter un vrai module, c'est ambitieux.
- La marge de fin décembre (28 déc – 9 jan) sert à ça.

**Charge globale : lourde.**
- Environ 8 h de travail par jour, 6 jours sur 7, soit près de 50 h par semaine. C'est tenable 2 à 3 semaines. Après, la fatigue s'accumule.
- Test de contrôle le **samedi 7 novembre** : si tu as eu plus de 2 jours de mauvaise forme ou de mauvais sommeil, réduis StockPet d'une heure par jour. Ne réduis pas le matin.

**Comment savoir si tu es dans le bon rythme (chaque soir) :**
- Tu réponds aux questions **« Je sais expliquer »** du jour, sans notes. Si oui, tu es dans le rythme.
- Si tu échoues 2 jours de suite, ajoute une demi-journée : le jour suivant commence par refaire la notion qui bloque.
- Si tu finis tout avant 11:00 pendant toute une semaine, avance le jour suivant, mais **ne saute jamais** le bloc « refaire de mémoire ».

**Je ne peux pas te promettre un job en 2 ou 3 mois.** Ce planning te donne un profil solide pour postuler à partir du 2 novembre. La date d'embauche dépend du marché et des recruteurs, pas de toi seul.

---

## 1. Règles du bloc du matin

1. **07:00 – 10:00 : contenu nouveau.** Lis, tape, exécute, casse, répare.
2. **10:00 – 11:00 : vraie pause.** Marche, air frais, pas d'écran.
3. **11:00 – 12:00 : refaire de mémoire.** Sans regarder la documentation. Fichier vide.
4. **Pas d'IA le matin**, sauf pour comprendre un message d'erreur après 20 minutes de recherche (l'IA t'explique le message, elle n'écrit pas le code).
5. **N'ouvre jamais la solution du tutoriel Odoo** (le dépôt GitHub des tutoriels) avant d'avoir bloqué plus de 30 minutes.
6. **Deux dépôts Git séparés pour le matin :**
   - `python-practice` (tes exercices de Practical Python).
   - `odoo-estate` (le module immobilier du tutoriel), puis `odoo-petshop` (ton module animalerie).
7. **Chaque soir :** un commit, 5 lignes de journal, la question de contrôle.

Les sous-sections de Practical Python peuvent légèrement varier. Suis la table des matières du site.

---

## 2. Semaines 1 et 2 — Python (Practical Python)

> Source : https://dabeaz-course.github.io/practical-python/Notes/Contents.html

### A0 — Mar 20 oct (13:00 – 16:15, après l'installation)
- **Objectif :** avoir un environnement Python propre et écrire ton premier programme.
- **Contenu :** section 0 (Course Setup : télécharger les fichiers du cours) et sections 1.1 à 1.3 (premier programme, nombres, chaînes de base).
- **Livrable :** dossier `python-practice` créé, premier commit.
- **Je sais expliquer :** comment lancer un script Python, la différence entre `int`, `float` et `str`.

### A1 — Mer 21 oct
- **Objectif :** manipuler du texte, des listes et des fichiers.
- **Contenu :** sections 1.4 à 1.7 (chaînes, listes, fichiers, fonctions) + tous les exercices. 11:00 : refaire la lecture du fichier `portfolio.csv` de mémoire.
- **Livrable :** un script qui lit un fichier CSV et calcule un total.
- **Je sais expliquer :** comment ouvrir et fermer un fichier proprement (`with`), ce que fait `split()`.

### A2 — Jeu 22 oct
- **Objectif :** maîtriser les structures de données.
- **Contenu :** section 2.1 à 2.4 (types de données, conteneurs, formatage, séquences) + exercices. 11:00 : refaire un tri de dictionnaires sans aide.
- **Livrable :** programme qui stocke des données dans des tuples, listes et dictionnaires.
- **Je sais expliquer :** quand choisir une liste, un dictionnaire, un tuple ou un ensemble.

### A3 — Ven 23 oct (07:00 – 11:45)
- **Objectif :** écrire du Python « idiomatique ».
- **Contenu :** section 2.5 à 2.7 (collections, compréhensions de listes, modèle d'objets) + exercices.
- **Livrable :** le même programme qu'hier, réécrit avec des compréhensions.
- **Je sais expliquer :** ce qu'est une compréhension de liste, la différence entre copier une liste et copier la référence.

### A4 — Sam 24 oct (07:00 – 11:00, sans IA)
- **Objectif :** vérifier ce qui reste en mémoire.
- **Contenu :** réécris depuis un fichier vide 3 petits programmes de la semaine (lecture CSV, regroupement par clé, tri).
- **Livrable :** les 3 programmes + une note : ce qui a bloqué.
- **Je sais expliquer :** tout ce qui précède, sans notes. Si tu bloques, relis la section concernée lundi matin.

### A5 — Lun 26 oct
- **Objectif :** organiser un programme en fonctions et gérer les erreurs.
- **Contenu :** section 3.1 à 3.3 (scripts, fonctions avancées, vérification des erreurs).
- **Livrable :** un script structuré en fonctions, avec `try` / `except`.
- **Je sais expliquer :** pourquoi on lève une exception au lieu de renvoyer `None`.

### A6 — Mar 27 oct
- **Objectif :** découper le code en modules.
- **Contenu :** section 3.4 à 3.6 (modules, point d'entrée, discussion de conception), début de la section 4.1 (classes).
- **Livrable :** ton programme découpé en au moins 2 fichiers qui s'importent.
- **Je sais expliquer :** à quoi sert `if __name__ == "__main__"`.

### A7 — Mer 28 oct
- **Objectif :** comprendre les classes. C'est la base de **tout** Odoo.
- **Contenu :** section 4 (classes, héritage, méthodes spéciales, exceptions) + exercices.
- **Livrable :** une classe `Stock` avec héritage et `__repr__`.
- **Je sais expliquer :** `self`, `__init__`, `super()`, la différence entre une classe et une instance.

### A8 — Jeu 29 oct
- **Objectif :** comprendre comment Python fonctionne en interne, et les générateurs.
- **Contenu :** section 5 (dictionnaires et objets, encapsulation) + section 6 (itération, générateurs). Lis la section 6 plus vite.
- **Livrable :** un générateur qui lit un gros fichier ligne par ligne.
- **Je sais expliquer :** pourquoi `obj.__dict__` existe, la différence entre une liste et un générateur.

### A9 — Ven 30 oct (07:00 – 11:45)
- **Objectif :** les décorateurs (omniprésents dans Odoo : `@api.depends`, `@api.model`) et les tests.
- **Contenu :** section 7 (arguments variables, fonctions anonymes, décorateurs, méthodes statiques et de classe) + section 8 (tests, logs, débogage).
- **Livrable :** un décorateur écrit par toi, et un test `unittest` qui passe.
- **Je sais expliquer :** ce que fait `@decorateur` au-dessus d'une fonction, `*args` et `**kwargs`.

### A10 — Sam 31 oct (07:00 – 11:00, sans IA)
- **Objectif :** clore Python et passer un test complet.
- **Contenu :** section 9 (paquets, environnements virtuels `venv`, `pip`) + 6 exercices **Exercism** (piste Python) sans aide.
- **Livrable :** un `venv` fonctionnel + 6 exercices validés.
- **Je sais expliquer :** pourquoi on utilise un `venv`.
- **Contrôle de rythme :** si moins de 4 exercices sur 6 passent, passe le lundi 2 novembre matin en rattrapage et décale l'installation d'Odoo au mardi.

---

## 3. Semaines 3 à 5 — Tutoriel officiel Odoo (Server framework 101)

> Source : https://www.odoo.com/documentation/19.0/developer/tutorials/server_framework_101.html
> Tu construis un module de gestion immobilière, chapitre après chapitre. Les chapitres dépendent les uns des autres.

### A11 — Lun 2 nov
- **Objectif :** avoir Odoo 19 qui tourne chez toi.
- **Contenu :** suivre le **Setup guide** (adapter l'environnement, lancer le serveur avec `odoo-bin`, se connecter, activer le mode développeur, outils PostgreSQL). Sous Windows, on décidera ensemble entre WSL2 et Windows natif.
- **Livrable :** Odoo ouvert dans le navigateur avec une base de données vide.
- **Je sais expliquer :** les rôles de `odoo-bin`, de PostgreSQL et de `--addons-path`.

### A12 — Mar 3 nov
- **Objectif :** comprendre l'architecture d'Odoo et créer la structure du module.
- **Contenu :** **chap. 1** (architecture multi-tiers, modules) et **chap. 2** (une nouvelle application, structure du dossier de module, `__manifest__.py`).
- **Livrable :** le module `estate` installable (vide).
- **Je sais expliquer :** ce que contient un module Odoo, le rôle de `__manifest__.py`.

### A13 — Mer 4 nov
- **Objectif :** créer ton premier modèle et sécuriser l'accès.
- **Contenu :** **chap. 3** (ORM, types de champs) et **chap. 4** (fichiers CSV, droits d'accès).
- **Livrable :** le modèle `estate.property` avec ses champs et son fichier `ir.model.access.csv`.
- **Je sais expliquer :** ce qu'est l'ORM, pourquoi sans droits d'accès un modèle est invisible.

### A14 — Jeu 5 nov
- **Objectif :** voir ton modèle dans l'interface.
- **Contenu :** **chap. 5** (fichiers XML, actions, menus, valeurs par défaut) et **chap. 6** (vues liste, formulaire, recherche, domaines).
- **Livrable :** menus + vues liste, formulaire et recherche pour les biens.
- **Je sais expliquer :** la chaîne menu → action → vue, ce qu'est un domaine.

### A15 — Ven 6 nov (07:00 – 11:45)
- **Objectif :** relier des modèles entre eux.
- **Contenu :** **chap. 7** (Many2one, Many2many, One2many). C'est un chapitre dense : prends ta matinée.
- **Livrable :** modèles `estate.property.type`, `estate.property.tag`, `estate.property.offer` reliés.
- **Je sais expliquer :** la différence entre Many2one, One2many et Many2many, et quel côté porte la clé en base.

### A16 — Sam 7 nov (07:00 – 11:00, sans IA)
- **Objectif :** vérifier que tu sais refaire seul les chapitres 2 à 4.
- **Contenu :** refais un module vide avec un modèle, des champs, des droits, depuis zéro.
- **Livrable :** un mini-module refait sans aide.
- **Contrôle de rythme :** c'est le **test de fatigue** (voir §0).

### A17 — Lun 9 nov
- **Objectif :** automatiser des calculs dans le modèle.
- **Contenu :** **chap. 8** (champs calculés avec `@api.depends`, fonction inverse, onchange).
- **Livrable :** surface totale, meilleure offre, date limite calculées.
- **Je sais expliquer :** la différence entre un champ calculé et un `onchange`, pourquoi `@api.depends` est nécessaire.

### A18 — Mar 10 nov
- **Objectif :** ajouter des actions et des garde-fous.
- **Contenu :** **chap. 9** (boutons d'action, types d'actions) et **chap. 10** (contraintes SQL et Python).
- **Livrable :** boutons « Vendu » / « Annuler » et contraintes (prix positif, etc.).
- **Je sais expliquer :** quand utiliser une contrainte SQL plutôt que Python.

### A19 — Mer 11 nov
- **Objectif :** améliorer les vues.
- **Contenu :** **chap. 11** (vues inline, widgets, ordre des listes, boutons de statistiques).
- **Livrable :** vues soignées (badges, ordre, boutons de statistiques).
- **Je sais expliquer :** ce qu'est une vue inline, ce que fait un widget.

### A20 — Jeu 12 nov
- **Objectif :** étendre Odoo sans modifier son code. C'est **le cœur du métier**.
- **Contenu :** **chap. 12** (héritage Python, de modèles, de vues).
- **Livrable :** un module qui étend `res.users` et la vue utilisateur.
- **Je sais expliquer :** `_inherit` pour étendre un modèle, comment on étend une vue avec XPath.

### A21 — Ven 13 nov (07:00 – 11:45)
- **Objectif :** faire dialoguer ton module avec un autre.
- **Contenu :** **chap. 13** (exemple : création d'une facture depuis ton module, module de liaison avec la comptabilité).
- **Livrable :** à la vente d'un bien, une facture est créée.
- **Je sais expliquer :** comment un module en appelle un autre (dépendances dans le manifeste).

### A22 — Sam 14 nov (07:00 – 11:00, sans IA)
- **Objectif :** vérifier les chapitres 7 à 10.
- **Contenu :** refais depuis zéro des relations, un champ calculé, une action et une contrainte.
- **Livrable :** le mini-module refait.

### A23 — Lun 16 nov
- **Objectif :** terminer le tutoriel.
- **Contenu :** **chap. 14** (QWeb, vue kanban) et **chap. 15** (conventions de code, tests sur le runbot).
- **Livrable :** vue kanban pour les biens. Tutoriel terminé.
- **Je sais expliquer :** ce qu'est QWeb, deux règles de style de code Odoo.

### A24 — Mar 17 nov
- **Objectif :** savoir tester un module.
- **Contenu :** tutoriel **Safeguard your code with unit tests** (exécuter des tests, écrire un test).
- **Livrable :** 3 tests Python qui passent pour le module immobilier.
- **Je sais expliquer :** comment lancer les tests d'un module, ce que fait `TransactionCase`.

### A25 — Mer 18 nov (jour test, sans regarder)
- **Objectif :** mesurer ce qui est vraiment acquis.
- **Contenu :** refais le module immobilier depuis zéro en 4 h : modèles, vues, sécurité, une relation, un champ calculé.
- **Livrable :** le module refait, plus la liste de ce qui a bloqué.
- **Je sais expliquer :** tout le module. Ce que tu n'arrives pas à refaire = les points à retravailler cette semaine.

---

## 4. Semaines 5 et 6 — OWL, données, sécurité, lecture de code

### A26 — Jeu 19 nov
- **Objectif :** comprendre OWL, le framework JavaScript d'Odoo.
- **Contenu :** tutoriel **Discover the web framework, chap. 1 (Owl components)**, étapes 1 à 14 (compteur, carte, liste de tâches, slots).
- **Livrable :** module `awesome_owl` avec les 14 étapes.
- **Je sais expliquer :** ce qu'est un composant, les props, le cycle de vie.

### A27 — Ven 20 nov (07:00 – 11:45)
- **Objectif :** construire un tableau de bord dans l'interface d'Odoo.
- **Contenu :** **chap. 2 (Build a dashboard)**, étapes 1 à 6 (layout, services, appels serveur, cache, graphique).
- **Livrable :** module `awesome_dashboard` avec graphique.
- **Je sais expliquer :** ce qu'est un service OWL.

### A28 — Sam 21 nov (07:00 – 11:00, sans IA)
- **Objectif :** premier bilan global.
- **Contenu :** réponds à voix haute, en anglais, aux questions du bilan n°1 (dans `PLANNING_HORAIRES.md`, §7).
- **Livrable :** un enregistrement audio + une liste des trous.

### A29 — Lun 23 nov
- **Objectif :** finir le tableau de bord et apprendre à définir des données.
- **Contenu :** 07:00 – 08:30 : **chap. 2**, étapes 7 et 8 (mise à jour en temps réel, chargement différé). Les étapes 9 à 12 sont facultatives. 08:30 – 10:00 : tutoriel **Define module data** (données maîtres, données de démonstration, CSV, XML).
- **Livrable :** un jeu de données de démonstration chargé dans ton module.
- **Je sais expliquer :** la différence entre données maîtres et données de démonstration, ce qu'est un identifiant XML.

### A30 — Mar 24 nov
- **Objectif :** maîtriser la sécurité Odoo.
- **Contenu :** tutoriel **Restrict access to data** (groupes, droits d'accès, règles d'enregistrement). Puis 08:30 : **lecture du module OCA n°1**.
- **Livrable :** règles d'enregistrement ajoutées à ton module (chaque agent voit ses biens) + notes sur le module lu.
- **Je sais expliquer :** la différence entre droit d'accès et règle d'enregistrement.

> **Comment lire un module OCA :** choisis-en des petits (moins de 300 lignes de Python, avec des tests) dans des dépôts comme `OCA/product-attribute`, `OCA/sale-workflow`, `OCA/stock-logistics-workflow`. On les choisira ensemble. Pour chacun, lis : le manifeste, les modèles, les vues, la sécurité, les tests. Note 3 motifs récurrents.

### A31 — Mer 25 nov
- **Objectif :** lire du code professionnel.
- **Contenu :** **module OCA n°2** (modèles, vues, tests). Écris ensuite 10 lignes : ce que tu aurais fait différemment, et pourquoi.
- **Livrable :** fiche de lecture n°2.

### A32 — Jeu 26 nov
- **Objectif :** reconnaître les motifs récurrents.
- **Contenu :** **modules OCA n°3 et n°4**. Compare les 4 fiches de lecture.
- **Livrable :** une page « Les motifs que je retrouve dans OCA ».
- **Je sais expliquer :** comment un module OCA structure ses tests et son README.

### A33 — Ven 27 nov (07:00 – 11:45)
- **Objectif :** comprendre le flux de vente d'Odoo comme un fonctionnel.
- **Contenu :** dans une base de démonstration : devis → commande → livraison → facture → paiement. Note chaque modèle impliqué (`sale.order`, `stock.picking`, `account.move`).
- **Livrable :** schéma du flux avec les noms de modèles.
- **Je sais expliquer :** ce qui se passe dans Odoo entre « confirmer le devis » et « payer la facture ».

### A34 — Sam 28 nov (07:00 – 11:00, sans IA)
- **Objectif :** revue et bilan du mois.
- **Contenu :** refais l'extension d'un modèle existant (`_inherit`) et une vue héritée, depuis zéro.
- **Livrable :** fichier de bilan : acquis / fragile / à revoir.

---

## 5. Semaine 7 — Fonctionnel et conception du module animalerie

### A35 — Lun 30 nov
- **Objectif :** comprendre achats et stock.
- **Contenu :** dans la base de démonstration : commande d'achat → réception → mouvement de stock → valorisation. Repère `purchase.order`, `stock.move`, `stock.quant`.
- **Livrable :** schéma du flux achat/stock.
- **Je sais expliquer :** la différence entre `stock.move` et `stock.quant`.

### A36 — Mar 1 déc
- **Objectif :** comprendre les bases de la comptabilité.
- **Contenu :** factures client et fournisseur, paiements, journaux, plan comptable. Reste en lecture et en exploration.
- **Livrable :** une page de vocabulaire comptable avec les noms Odoo.
- **Je sais expliquer :** ce qu'est un journal et ce que fait un paiement lettré à une facture.

### A37 — Mer 2 déc
- **Objectif :** connaître l'écosystème autour du module.
- **Contenu :** boutique en ligne d'Odoo, connecteurs, fonctions IA et Studio d'Odoo 19 : ce qu'ils font, ce qu'ils ne font pas.
- **Livrable :** une page « Ce qu'Odoo fait déjà seul ».
- **Je sais expliquer :** pourquoi un client paie encore un développeur malgré Studio.

### A38 — Jeu 3 déc
- **Objectif :** concevoir ton module animalerie sur le papier.
- **Contenu :** reprends le cahier des charges de l'animalerie. Liste ce qu'Odoo fait déjà (produits, stock, achats, ventes) et ce que tu ajoutes (péremption, espèces, alertes, seuils). Décide quels modèles tu étends.
- **Livrable :** fichier `docs/odoo-petshop-design.md` : modèles, champs, dépendances, vues prévues.
- **Je sais expliquer :** pourquoi ton module **étend** `product.template` au lieu de recréer un modèle de produit.

### A39 — Ven 4 déc (07:00 – 11:45)
- **Objectif :** créer la structure du module.
- **Contenu :** dossier `odoo-petshop`, manifeste, modèles, droits d'accès, groupes de sécurité.
- **Livrable :** module installable avec ses modèles et ses droits.

### A40 — Sam 5 déc (07:00 – 11:00, sans IA)
- **Objectif :** vérifier que tu sais refaire la structure du module seul.
- **Livrable :** structure refaite à partir de zéro, sans regarder.

---

## 6. Semaines 8 à 10 — Module animalerie (`odoo-petshop`)

### A41 — Lun 7 déc
- **Objectif :** étendre les produits.
- **Contenu :** champs sur `product.template` : espèce, date de péremption, seuil d'alerte.
- **Livrable :** champs visibles dans le formulaire produit.

### A42 — Mar 8 déc
- **Objectif :** interface propre.
- **Contenu :** vues liste, formulaire, recherche et menus.
- **Livrable :** menu « Animalerie » avec 3 vues.

### A43 — Mer 9 déc
- **Objectif :** logique métier.
- **Contenu :** champs calculés (jours avant péremption, statut), contraintes, alerte de stock bas.
- **Livrable :** statut calculé + contrainte testée à la main.

### A44 — Jeu 10 déc
- **Objectif :** rapports.
- **Contenu :** tutoriel **Build PDF Reports** : un rapport PDF des produits qui expirent bientôt. Une vue de synthèse (graphique ou kanban).
- **Livrable :** rapport PDF + vue de synthèse.

### A45 — Ven 11 déc (07:00 – 11:45)
- **Objectif :** tests.
- **Contenu :** au moins 5 tests Python (calcul du statut, contraintes, droits).
- **Livrable :** les tests passent.

### A46 — Sam 12 déc (07:00 – 11:00, sans IA)
- **Objectif :** revue.
- **Contenu :** refais un champ calculé et un test depuis zéro.

### A47 — Lun 14 déc
- **Objectif :** intégration avec une boutique en ligne.
- **Contenu :** un contrôleur HTTP Odoo qui reçoit un webhook (Shopify ou WooCommerce) et crée une commande. Tu as déjà fait ce principe dans StockPet (J32 à J33).
- **Livrable :** un endpoint qui reçoit un message de test.

### A48 — Mar 15 déc
- **Objectif :** fiabiliser l'intégration.
- **Contenu :** vérification de signature, idempotence, tests.
- **Livrable :** tests de l'intégration.

### A49 — Mer 16 déc
- **Objectif :** assistant et cas limites.
- **Contenu :** un wizard (assistant) : par exemple « appliquer une remise sur les produits qui expirent ». Cas limites : stock à zéro, produit sans date.
- **Livrable :** wizard fonctionnel.

### A50 — Jeu 17 déc
- **Objectif :** documentation.
- **Contenu :** README (installation, usage, captures d'écran), manifeste complet.
- **Livrable :** README publié.

### A51 — Ven 18 déc (07:00 – 11:45)
- **Objectif :** démonstration en anglais.
- **Contenu :** vidéo de 3 à 5 minutes : le problème, le module, une démonstration.
- **Livrable :** vidéo + lien dans le README.

### A52 — Sam 19 déc (07:00 – 11:00)
- **Objectif :** simulation d'entretien.
- **Contenu :** entretien complet avec moi, en français puis en anglais.
- **Livrable :** liste des questions où tu as hésité.

### A53 — Lun 21 déc
- **Objectif :** respecter les standards OCA.
- **Contenu :** structure du dépôt, noms de modèles, README au format OCA, tests.

### A54 — Mar 22 déc
- **Objectif :** première contribution open source.
- **Contenu :** lire une issue d'un module OCA, proposer une correction ou une amélioration de documentation.
- **Livrable :** une pull request (même petite).

### A55 — Mer 23 déc
- **Objectif :** rester à jour.
- **Contenu :** Odoo 20 est sorti en septembre 2026. Lis les notes de version et repère ce qui change pour tes modules.
- **Livrable :** une page de différences 19 → 20.

### A56 — Jeu 24 déc
- **Objectif :** consolider Python pour les entretiens.
- **Contenu :** décorateurs, générateurs, gestion des exceptions, tests : réécris-les de mémoire.

### A57 — Ven 25 déc
- **Objectif :** entretien en anglais.
- **Contenu :** simulation en anglais, enregistrée et réécoutée.

### A58 — Sam 26 déc (sans IA)
- **Objectif :** bilan complet n°2.
- **Contenu :** réponds aux questions du §7 de `PLANNING_HORAIRES.md`.

---

## 7. Semaines 11 et 12 (28 décembre – 9 janvier) : marge

- **Matins :** rattraper ce qui est en retard. Sinon, approfondir : une seconde intégration, des rapports QWeb, OWL (étapes 9 à 12 du tableau de bord).
- **Objectif de fin :** un module `odoo-petshop` publié avec tests, README et vidéo, plus StockPet v2.0, plus ton CV à jour, plus des candidatures envoyées depuis le 2 novembre.
- **Dimanches : repos.**

---

## 8. Récapitulatif des livrables (pour ton portfolio)

- `python-practice` : tes exercices Python.
- `odoo-estate` : le module immobilier du tutoriel (avec tests).
- `awesome_owl` et `awesome_dashboard` : les tutoriels OWL.
- `odoo-petshop` : ton module animalerie (tests, README, vidéo en anglais).
- `stockpet` : ton application React/Node/PostgreSQL (API, interface, CI, déploiement).
- Une contribution (même petite) à un module OCA.
