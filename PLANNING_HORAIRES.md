# Planning jour par jour — du mardi 1er décembre 2026 au samedi 6 février 2027

> Version 3, réécrite le 1er décembre 2026. **Odoo devient la priorité.** Python est terminé. StockPet passe à l'après-midi jusqu'au 11 décembre, puis il est mis en pause.
> **Toutes les heures sont celles de ton téléphone (GMT).** L'heure légale marocaine est normalement GMT+1 : **pour les entretiens et les rendez-vous, vérifie toujours l'heure locale.**
> Le contenu de chaque matinée (O1 à O39) est dans `PLAN_PYTHON_ODOO.md`. Les jours StockPet (J11 à J14) sont dans `PLAN_STOCKPET.md`.

---

## 1. Où tu en es au 1er décembre

| Chantier | État | Suite |
|---|---|---|
| Python (Practical Python) | Terminé | Révision ponctuelle avant les entretiens |
| Odoo | Pas commencé (expérience d'utilisateur Inventaire en entrepôt) | Installation aujourd'hui, tutoriel en décembre |
| StockPet | J10 terminé (authentification, 20 nov) | J11 à J14, puis clôture du backend le 11 déc |
| Candidatures | CV à préparer | CV le 5 déc, cibles le 12 déc, envois à partir du 14 déc |

---

## 2. Les horaires de prière (heure de ton téléphone)

| Date | Fajr | Dhuhr | Asr | Maghrib | Isha |
|---|---|---|---|---|---|
| 1 déc | 05:44 | 12:24 | 15:04 | 17:27 | 18:45 |
| 15 déc | 05:53 | 12:31 | 15:06 | 17:29 | 18:48 |
| 31 déc | 06:01 | 12:38 | 15:14 | 17:37 | 18:56 |

Ces horaires changent de quelques minutes chaque jour, et le tableau s'arrête au 31 décembre. Pour janvier et pour la précision, utilise l'application de ton téléphone.

---

## 3. La journée type (du lundi au vendredi)

- **05:00 – 06:00** Réveil, douche, petit-déjeuner, **Fajr**, calme.
- **06:00 – 07:00** Marche, relecture de tes notes de la veille. Pas de téléphone.
- **07:00 – 10:00** **Bloc 1a : Odoo, contenu nouveau** (3 h, sans IA). Pause de 10 minutes toutes les 50 minutes.
- **10:00 – 11:00** **Pause d'1 h** : deuxième petit-déjeuner, marche, air frais.
- **11:00 – 12:00** **Bloc 1b : refaire de mémoire** ce que tu as vu à 7h, sans regarder.
- **12:00 – 13:00** Déjeuner, **Dhuhr**.
- **13:00 – 16:15** **Bloc 2 : après-midi** (pause pour **Asr**). Son contenu change selon la période :
  - **1er – 11 déc :** StockPet J11 à J14 + clôture du backend.
  - **14 – 26 déc :** Odoo **fonctionnel** dans une base de démonstration (ventes, achats, stock, compta) + candidatures.
  - **À partir du 28 déc :** suite du module `odoo-petshop` (finir ce que le matin n'a pas fini, README) + candidatures et entretiens.
- **16:30 – 17:15** **Anglais** (voir §5). Fini avant **Maghrib**.
- **Maghrib, dîner, Isha :** libre.
- **19:30 – 20:15** **Candidatures** (voir §6), puis journal de 5 lignes et commit Git.
- **Avant 21:30 :** au lit.

**Vendredi (Joumou'a)**
- Odoo de 07:00 à 11:45.
- Joumou'a de 12:00 à 13:30, avec déjeuner.
- Bloc 2 de 13:30 à 16:15. Anglais comme d'habitude.

**Samedi**
- **07:00 – 11:00** **Revue de la semaine, sans IA** : refaire de zéro ce que tu as vu. C'est ton test.
- **Après-midi :** libre, sauf les créneaux CV et candidatures indiqués dans le calendrier.

**Dimanche : repos complet.** Pas de code, pas de cours.

**Si tu es fatigué :** réduis le Bloc 2 d'une heure. Ne réduis jamais le Bloc 1, le sommeil ni les prières.

---

## 4. Règles de coupe (si tu prends du retard)

**Odoo passe toujours avant StockPet.**

Si StockPet n'est pas clos le 11 décembre : arrête-le quand même au point où tu en es. Fais la clôture (README + tag) avec ce qui est fini, et note le reste comme « prochaines étapes ».

Si tu as plus de 3 jours de retard sur le plan Odoo, coupe dans cet ordre :
1. Le tableau de bord OWL du module (O33) : remplace-le par une vue graphique ou pivot.
2. La contribution OCA (O37).
3. L'intégration Shopify (O31 et O32).
4. Ne coupe **jamais** : le tutoriel (O1 à O17), les tests, la sécurité, les samedis sans IA, les candidatures, l'anglais, les prières, le sommeil.

---

## 5. L'anglais : rotation de la semaine (16:30 – 17:15)

- **Lundi :** lire la documentation d'Odoo en anglais + noter 10 mots.
- **Mardi :** parler seul 15 min : décrire à voix haute ce que tu as codé aujourd'hui. Enregistre-toi.
- **Mercredi :** écouter un tutoriel technique Odoo en anglais, sans sous-titres si possible.
- **Jeudi :** écrire un résumé de ta journée en anglais (messages de commit, README).
- **Vendredi :** simulation d'entretien à voix haute : « Tell me about yourself », « Explain an Odoo model », « What is `_inherit`? ».
- **Samedi :** relire tes enregistrements, noter ce qui accroche.

À partir du 4 janvier, le créneau du vendredi devient une simulation d'entretien complète.

---

## 6. Les candidatures

**Ton positionnement** (à dire honnêtement) : « Développeur, 2 ans en CDI en agence. J'ai utilisé Odoo Inventaire au quotidien comme magasinier. Je me spécialise maintenant en développement Odoo : tutoriels officiels terminés, module en cours sur GitHub. »

- **Sam 5 déc (13:00 – 15:00) :** CV et LinkedIn. Mets en avant les 2 ans d'agence, l'expérience Odoo en entrepôt, et StockPet. Inscription à l'ANAPEC si ce n'est pas fait.
- **Sam 12 déc (13:00 – 15:00) :** liste de **20 entreprises cibles** dans un tableau de suivi (entreprise, ville, contact, version d'Odoo utilisée si tu la trouves, date, réponse). Vérifie toi-même les offres et leurs dates.
- **14 décembre – 2 janvier : rythme léger.** Lundi, mercredi et vendredi, 19:30 – 20:15 : une candidature ciblée par soir (3 par semaine). Message personnalisé, lien GitHub.
- **À partir du lundi 4 janvier : rythme soutenu.** Chaque soir de semaine, 2 ou 3 candidatures + relances.
- **Cibles, par ordre de priorité :**
  1. Partenaires Odoo à Casablanca et Rabat (postes de développeur junior, **stages pré-embauche** payés).
  2. Postes « consultant technico-fonctionnel junior » : ton expérience d'entrepôt compte beaucoup.
  3. Entreprises qui utilisent Odoo en interne.
  4. Quelques postes junior React/Node, en filet de sécurité.
- Relance une candidature sans réponse après 7 à 10 jours.

---

## 7. Le calendrier jour par jour

**Légende :** `AM` = Bloc 1 (07:00 – 12:00), détail dans `PLAN_PYTHON_ODOO.md` · `PM` = Bloc 2 (13:00 – 16:15) · `J#` = jour StockPet · `Soir` = candidatures.
**Jours sans IA :** tous les samedis matin, et le vendredi 18 décembre matin (refaire le module sans regarder).

### Semaine 1 (1er – 5 décembre) : installation et premiers chapitres

- **Mar 1er déc** — AM : **O1** installer Odoo avec Docker. PM : **J11 (1/2)** Rôles et autorisations.
- **Mer 2 déc** — AM : **O2** chap. 1 et 2. PM : **J11 (2/2)** Rôles (fin et matrice de tests).
- **Jeu 3 déc** — AM : **O3** chap. 3 et 4. PM : **J12 (1/2)** Mouvements de stock.
- **Ven 4 déc** — AM : **O4** chap. 5 et 6. PM : **J12 (2/2)** Mouvements de stock (verrou, test de concurrence).
- **Sam 5 déc** — 07:00 – 11:00 : **O5** revue sans IA. 13:00 – 15:00 : **CV et LinkedIn**.
- **Dim 6 déc** : repos.

### Semaine 2 (7 – 12 décembre) : le cœur du tutoriel, fin de StockPet

- **Lun 7 déc** — AM : **O6** chap. 7 (relations). PM : **J13 (1/2)** Commandes d'achat.
- **Mar 8 déc** — AM : **O7** chap. 8 (champs calculés). PM : **J13 (2/2)** Commandes d'achat (réception partielle).
- **Mer 9 déc** — AM : **O8** chap. 9 et 10 (actions, contraintes). PM : **J14 (1/2)** Commandes de vente.
- **Jeu 10 déc** — AM : **O9** chap. 11 (vues). PM : **J14 (2/2)** Commandes de vente (fin).
- **Ven 11 déc** — AM : **O10** chap. 12 (héritage). PM : **clôture de StockPet** : README de l'API (installation, tests, règles métier couvertes, prochaines étapes J15 à J38), tag `v0.1-backend`, fusion des branches. **StockPet est en pause.**
- **Sam 12 déc** — 07:00 – 11:00 : **O11** revue sans IA. 13:00 – 15:00 : **liste des 20 cibles**.
- **Dim 13 déc** : repos.

### Semaine 3 (14 – 19 décembre) : fin du tutoriel + fonctionnel

Après-midi : base de démonstration Odoo (Ventes, Achats, Inventaire, Facturation). Pour chaque flux, note les modèles impliqués (mode développeur, « Voir les métadonnées ») et fais un schéma.
Soir : **premières candidatures** (lundi, mercredi, vendredi).

- **Lun 14 déc** — AM : **O12** chap. 13 (facture). PM : **flux Ventes** : devis → commande → livraison → facture → paiement (`sale.order`, `stock.picking`, `account.move`). Soir : candidature.
- **Mar 15 déc** — AM : **O13** chap. 14 et 15. **Tutoriel terminé.** PM : **flux Achats** : demande de prix → commande → réception → facture fournisseur (`purchase.order`).
- **Mer 16 déc** — AM : **O14** tests unitaires. PM : **flux Stock**, ton terrain : emplacements, transferts, inventaire, règles de réapprovisionnement. Compare `stock.move` et `stock.quant` avec ta table `stock_movements` de StockPet. Soir : candidature.
- **Jeu 17 déc** — AM : **O15** données et sécurité. PM : **bases de la compta** : factures client et fournisseur, paiements, journaux, lettrage.
- **Ven 18 déc** — AM : **O16** refaire le module immobilier sans regarder. PM : prépare ton **pitch** de 1 minute (français et anglais) + 5 réponses types d'entretien. Soir : candidature.
- **Sam 19 déc** — 07:00 – 11:00 : **O17** bilan n°1 (voir §8).
- **Dim 20 déc** : repos.

### Semaine 4 (21 – 26 décembre) : OWL, OCA, conception

- **Lun 21 déc** — AM : **O18** OWL chap. 1. PM : **Odoo e-commerce et Studio** : ce qu'ils font sans développeur. Soir : candidature.
- **Mar 22 déc** — AM : **O19** OWL chap. 2. PM : **lots et numéros de série** dans la base de démonstration (préparation de O21).
- **Mer 23 déc** — AM : **O20** lecture de 2 modules OCA. PM : relances + candidatures personnalisées. Soir : candidature.
- **Jeu 24 déc** — AM : **O21** ce qu'Odoo fait déjà (péremption, réapprovisionnement). PM : liste des besoins de Karim → natif / configuration / code.
- **Ven 25 déc** — AM : **O22** conception de `odoo-petshop`. PM : relecture du document de conception, questions ouvertes. Soir : candidature.
- **Sam 26 déc** — 07:00 – 11:00 : **O23** revue sans IA.
- **Dim 27 déc** : repos.

### Semaine 5 (28 décembre – 2 janvier) : module `odoo-petshop`, partie 1

Après-midi : finir ce que le matin n'a pas fini, puis README du module au fur et à mesure.

- **Lun 28 déc** — AM : **O24** structure du module. Soir : candidature.
- **Mar 29 déc** — AM : **O25** extension des produits.
- **Mer 30 déc** — AM : **O26** logique métier. Soir : candidature.
- **Jeu 31 déc** — AM : **O27** tests.
- **Ven 1er janv** : **jour férié**, repos.
- **Sam 2 janv** — 07:00 – 11:00 : **O28** revue sans IA. 13:00 – 15:00 : mise à jour du CV et du LinkedIn avec le module en cours.
- **Dim 3 janv** : repos.

### Semaine 6 (4 – 9 janvier) : module, partie 2 — candidatures à plein régime

Soir : **2 ou 3 candidatures chaque soir de semaine** + relances.

- **Lun 4 janv** — AM : **O29** rapport PDF. PM : suite du module, README.
- **Mar 5 janv** — AM : **O30** assistant (wizard). PM : suite du module.
- **Mer 6 janv** — AM : **O31** webhook Shopify, partie 1. PM : suite, captures d'écran pour le README.
- **Jeu 7 janv** — AM : **O32** webhook, partie 2 (idempotence, tests). PM : suite du module.
- **Ven 8 janv** — AM : **O33** tableau de bord. PM : simulation d'entretien technique (expliquer ton module).
- **Sam 9 janv** — 07:00 – 11:00 : **O34** revue sans IA.
- **Dim 10 janv** : repos.

### Semaine 7 (11 – 16 janvier) : qualité et présentation

- **Lun 11 janv** — **jour férié** (Manifeste de l'Indépendance, à vérifier) : repos ou rattrapage léger.
- **Mar 12 janv** — AM : **O35** normes OCA et README. PM : candidatures et relances.
- **Mer 13 janv** — AM : **O36** vidéo de démonstration en anglais. PM : publier la vidéo, l'ajouter au README et au LinkedIn.
- **Jeu 14 janv** — AM : **O37** contribution OCA. PM : candidatures.
- **Ven 15 janv** — AM : **O38** différences entre versions d'Odoo. PM : simulation d'entretien en anglais.
- **Sam 16 janv** — 07:00 – 11:00 : **O39** bilan n°2 + simulation d'entretien complète.
- **Dim 17 janv** : repos.

### Semaines 8 à 10 (18 janvier – 6 février) : marge, entretiens, approfondissement

- **Matins (07:00 – 12:00) :** rattraper le retard ; sinon approfondir selon les offres (intégrations XML-RPC / JSON-RPC, QWeb, OWL avancé, migration de module entre versions).
- **Après-midi (13:00 – 16:15) :** entretiens, tests techniques, candidatures. Si tu as du temps : reprendre StockPet au **J15** (tableau de bord SQL) puis le frontend.
- **Fin d'après-midi :** anglais et simulations d'entretien.
- **Dimanche : repos, toujours.**

---

## 8. Points de contrôle (sans notes, à voix haute, en anglais)

**Samedi 19 décembre (bilan n°1)**
- Explique ce qu'est un modèle Odoo, un champ calculé et une vue, et la chaîne menu → action → vue.
- Explique la différence entre `_inherit` et `_inherits`, et comment on étend une vue existante.
- Explique la différence entre un droit d'accès et une règle d'enregistrement.
- Explique ce qu'est une transaction dans StockPet et pourquoi on verrouille un produit.

**Samedi 16 janvier (bilan n°2)**
- Présente-toi en 1 minute : agence, entrepôt Odoo, spécialisation.
- Décris ce que ton module animalerie ajoute à Odoo et ce qu'il réutilise.
- Décris le flux vente → livraison → facture avec les noms des modèles Odoo.
- Explique comment ton intégration Shopify gère un webhook reçu deux fois.
- Explique comment tu as protégé le stock contre les ventes simultanées dans StockPet.

**Si tu bloques sur un point plus de 2 jours, dis-le-moi.** On ajuste le planning plutôt que de continuer à ramer.

---

## 9. Ce qui est fixe, ce qui peut bouger

- **Fixe :** les prières, le sommeil, le repos du dimanche, le journal quotidien, les samedis sans IA, Odoo le matin, les candidatures à partir du 14 décembre.
- **Peut bouger :** l'ordre exact des chapitres, les jours fériés, le contenu des après-midi, la date de clôture de StockPet (au plus tard le 11 décembre).
- **Chaque dimanche soir :** coche ce qui est fait, décale ce qui ne l'est pas, et note ce que tu as appris.
