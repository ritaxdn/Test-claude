# Benchmark V1 — 30 tenues de référence

Gelé le 30 décembre 2026, à partir de la base de l'appli. **Ne pas modifier.** C'est la référence pour comparer le système avant et après chaque modification du moteur.

- `benchmark_v1.json` : pour chaque tenue, la composition originale (identifiants des pièces), la note d'origine, la version en base, le statut porté ou non, le groupe et le jeu.
- `planches/Bxx.jpg` : planche des vignettes de chaque tenue. C'est un outil de composition à plat, **pas** une preuve du rendu porté (voir `07_REPRESENTATION_PHYSIQUE.md` §4).

## Composition

| Groupe | Tenues | Pourquoi |
|---|---|---|
| Portée, composée par Rita | B01–B06 | Les seules preuves de ce qu'elle porte réellement |
| Portée, auteur incertain | B07–B10 | Portée, mais je ne sais pas si Rita l'a modifiée avant |
| Gardée explicitement | B11–B14 | Retour positif direct (« garde la jupe marron, la pochette… ») |
| Rejetée (reconstituée) | B15 | Les tenues supprimées ne sont plus en base. Celle-ci est reconstituée à partir des pièces citées dans `STYLE-RULES.md`, ses chaussures et le reste sont inconnus |
| Erreur identifiée (autocritique) | B16–B18 | Kimono en soirée, tigre + fourrure, style réduit à un costume |
| Expérimentale, sans retour | B19–B21 | Shoot espace, osé, sexy |
| Conventionnelle, sans retour | B22–B24 | Formules sûres |
| Contexte spécifique | B25–B27 | Arabie saoudite, safari, pluie |
| Récente, sans retour | B28–B30 | Lots de décembre |

## Séparation apprentissage / évaluation

- **Apprentissage (18)** : je peux les analyser, les critiquer et en tirer des leçons pendant la construction de la grammaire.
- **Évaluation (12)** : B02, B04, B06, B08, B10, B12, B14, B17, B20, B23, B26, B29. **Je ne les analyse pas** avant le test final. Elles servent à mesurer si le nouveau système fait mieux sur des cas qu'il n'a pas étudiés.

Limite : j'ai déjà vu ces 12 tenues pour constituer le benchmark, et certaines sont citées dans l'audit (B17). La séparation limite le biais, elle ne le supprime pas. Un vrai jeu d'évaluation propre serait composé **par Rita**, à partir de demandes nouvelles (voir protocole ci-dessous).

## Lacunes du benchmark

- **Aucune tenue « rejetée » réelle** : les tenues supprimées ont disparu de la base, et aucune liste n'en a été gardée. Seule B15 est reconstituée.
- **Aucun retour noté** : les tenues « sans retour » ne sont ni bonnes ni mauvaises, elles ne sont pas jugées.
- B01 et B15 n'ont pas de chaussures en base : c'est une donnée manquante, pas une faute.

## Protocole de comparaison avant/après (à valider, détaillé en phase 1.4)

1. **Même demande, deux systèmes.** Pour 10 à 15 demandes réelles (par exemple « une tenue avec la jupe tigre pour un dîner »), je produis une tenue avec la logique actuelle (référence gelée : `STYLE-RULES.md` + méthode décrite dans l'audit) et une avec la nouvelle logique.
2. **À l'aveugle.** Les deux tenues sont présentées à Rita dans un ordre aléatoire, sans note ni indication de la méthode.
3. **Elle choisit**, et peut dire « aucune ». Je compte les préférences, pas la longueur des justifications.
4. **Rejouer les 12 tenues d'évaluation** : pour chaque tenue, je propose une version retravaillée par la nouvelle logique. Rita compare l'originale et la version retravaillée à l'aveugle.
5. **Indicateurs** : taux de préférence pour la nouvelle logique, taux de « aucune », part des critiques qui ont réellement changé une tenue (constitution, art. 9).
