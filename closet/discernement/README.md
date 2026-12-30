# Chantier 01 — Discernement esthétique

Modules versionnés, indépendants de la conversation. À relire au début de chaque session de création de tenues.

| Module | Contenu | Statut |
|---|---|---|
| `00_AUDIT_SYSTEME_EXISTANT.md` | Diagnostic de la méthode actuelle, biais, ressources, obstacles | V1.1, orientation validée |
| `01_CONSTITUTION_ESTHETIQUE.md` | Cadre de jugement permanent | V1.3 (V1.2 validée provisoirement ; art. 1 révisé sur la cohérence) |
| `02_GRAMMAIRE_STYLISTIQUE.md` | Grammaire générative : A architecture de la silhouette, B composition, C matérialité | V0.3 : A et B validés provisoirement ; B7 révisé ; module C rédigé, à valider |
| `03_BIBLIOTHEQUE/` | Corpus pilote de 10 références **vues** (observation avant notice), exercices de transfert et planches | V0.1, à valider |
| `04_PROTOCOLE_CALIBRATION.md` | Tests et méthode d'évaluation | À faire (phase 1.4) |
| `05_JOURNAL_ERREURS_ET_CORRECTIONS.md` | Erreurs signalées ou découvertes, mécanismes ratés | Ouvert, 21 entrées |
| `06_INTEGRATION_MOTEUR_OUTFITS.md` | Architecture de la boucle de création | À faire, après validation des phases 1.1 à 1.4 |
| `07_REPRESENTATION_PHYSIQUE.md` | Données physiques des pièces : observé / inféré / inconnu, enrichissement progressif | V1.1, validé |
| `08_TAXONOMIE_INTENTIONS.md` | Taxonomie ouverte des intentions, plusieurs voies par intention, stéréotypes à éviter | V0.1, à valider |
| `physique/` | Données physiques déduites, par attribut : valeur, provenance, confiance, statut, alternatives, vérification ; questions prioritaires | V1 |
| `benchmark/` | 30 tenues historiques gelées + 12 demandes prospectives à l'aveugle (`prospectif_v1.md`) | V1 ; pilote de 3 demandes produit (`benchmark/pilote/`), en attente du jugement de Rita ; 9 demandes réservées |

Règles de travail :

- Trois catégories de connaissances (constitution, art. 0) : **principes généraux** dans ces modules ; **préférences de Rita** et **contraintes** dans `../STYLE-RULES.md`, sections étiquetées. Une préférence ne devient jamais un principe.
- **Le moteur en production n'est pas modifié** tant que la nouvelle logique n'a pas battu l'ancienne sur le benchmark.
- Une modification de module = un commit, avec un numéro de version dans l'en-tête.
- Aucune référence, collection ou citation n'est ajoutée sans source vérifiée.

## Plan d'exécution

### Étape A — Validation de la phase 0 et de la constitution V1 (maintenant)
Vous relisez l'audit et la constitution. Les corrections donnent une V1.1.

### Étape B — Phase 1.2, grammaire stylistique
1. Constituer une liste de sources ouvertes et vérifiables : collections et textes du Metropolitan Museum (Costume Institute), du V&A, de l'Europeana Fashion, du Palais Galliera, du Kyoto Costume Institute, du FIT Museum ; ouvrages de référence identifiables (titre, auteur, éditeur).
2. Rédiger les mécanismes par lots de 4 à 5, avec pour chacun : définition, fonctionnement, effet, applications, erreurs, exceptions, exemples sourcés, contre-exemples, interactions.
3. Commencer par les mécanismes que l'audit montre comme absents : **proportions et volumes, hiérarchie et point focal, matières et tombé**, avant la couleur.
4. Validation par lot.

### Étape C — Phase 1.3, bibliothèque pilote de 10 références
1. Choisir 10 références réparties sur des univers contradictoires (minimalisme, maximalisme, tailoring, streetwear, subculture, quotidien, pièce historique, tenue non occidentale, échec instructif, tenue générique).
2. Pour chacune : lien vérifié, provenance, analyse selon la structure demandée, niveau de confiance.
3. Si je ne peux pas accéder à une image, je le signale et je ne l'analyse pas.
4. Validation de la méthode avant d'aller jusqu'à 100.

### Étape D — Phase 1.4, calibration
1. Rédiger les 8 tests (objectif, données, protocole, critères, biais, conditions de réussite, limites, corrections).
2. Construire un premier jeu de tests **à l'aveugle** : vous classez des tenues de votre dressing sans voir mes notes, puis je classe les mêmes, et on compare.
3. Test d'autocritique sur un échantillon de mes 385 tenues, dont des tenues que vous avez gardées et d'autres supprimées si vous acceptez de les signaler.
4. Les écarts alimentent le journal des erreurs.

### Étape E — Intégration au moteur de tenues
1. Boucle en 9 étapes (intention → contraintes → références → variantes → sélection → critique → correction → justification → journal).
2. Outils concrets : planche visuelle automatique des vignettes d'une tenue, contrôle de fréquence des pièces et des formules, grille d'évaluation de la constitution.
3. Les fonctionnalités existantes listées dans l'audit (§7) sont conservées.

## Ce que ce chantier ne prétend pas faire
- Modifier le modèle ou lui donner une mémoire. La progression repose sur ces fichiers et sur la mesure de leur effet.
- Démontrer ma compétence par mes propres évaluations. La validation humaine reste nécessaire.
