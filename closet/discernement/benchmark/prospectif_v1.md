# Benchmark prospectif V1 — nouvelles demandes, comparaison à l'aveugle

Version : V1 · Date : 30 décembre 2026 · Statut : protocole validé dans son principe par Rita. Les demandes sont à confirmer ou remplacer par elle.

Les 30 tenues de `benchmark_v1.json` restent la **référence historique**. L'évaluation se fait sur des **demandes nouvelles**, jamais traitées.

## Demandes proposées (12)

Écrites pour couvrir des points de départ différents. Rita peut les remplacer par de vraies demandes à venir, ce qui est préférable.

| # | Demande | Point de départ |
|---|---|---|
| P01 | Une tenue avec le pantalon large en velours bronze pour un déjeuner du dimanche | Pièce imposée |
| P02 | Une tenue pour un vernissage en hiver | Contexte |
| P03 | Une tenue qui donne une impression d'autorité, sans blazer | Intention |
| P04 | Une tenue autour du blazer blanc à poignets en plumes, de jour | Pièce précieuse |
| P05 | Une tenue de dîner au restaurant, après une journée de marche (chaussures confortables) | Contrainte |
| P06 | Une tenue camaïeu rouge, sans le pantalon rouge Zara | Couleur, sans la pièce évidente |
| P07 | Une tenue romantique qui ne soit pas « robe à fleurs » | Intention + anti-stéréotype |
| P08 | Une tenue avec la jupe longue froncée en organza ivoire en hiver | Pièce hors saison |
| P09 | Une tenue maximaliste qui reste maîtrisée | Régime de hiérarchie |
| P10 | Une tenue de travail en Arabie saoudite, par forte chaleur | Contexte culturel et climatique |
| P11 | Une tenue avec le hoodie oversize gris pour une soirée | Code détourné |
| P12 | Une tenue étrange mais portable | Intention |

## Conditions d'équité

Les deux méthodes reçoivent :
- la **même demande**, mot pour mot ;
- le **même vestiaire** : la base lue le même jour ;
- les **mêmes contraintes** : `STYLE-RULES.md` (contraintes et préférences) pour les deux ;
- les **mêmes informations personnelles** ;
- des **ressources comparables** : même nombre de variantes explorées en interne (par exemple 3), même accès aux vignettes. Méthode A = référence (audit §1 : pièce → compatibles → compléter). Méthode B = séquence de génération de `02` (intention → volume × hiérarchie → pièces → vérifications → critique).

Biais résiduel : c'est moi qui exécute les deux méthodes. Je peux, sans le vouloir, appliquer la méthode A avec moins de soin. Contre-mesure : produire **A d'abord**, l'enregistrer dans le dépôt avant de produire B, ne pas la retoucher ensuite.

## Présentation à Rita

1. Pour chaque demande : deux planches, **A et B dans un ordre tiré au hasard** (tirage enregistré dans le dépôt, caché jusqu'au jugement).
2. **Aucune note, aucun nom de tenue, aucune justification** avant son premier jugement visuel.
3. Réponses possibles :
   - préférence **forte** pour la gauche ou pour la droite ;
   - préférence **légère** pour la gauche ou pour la droite ;
   - **les deux** me plaisent ;
   - **aucune** des deux.
4. Puis, séparément, trois questions (note de 1 à 5, ou « je ne sais pas ») :
   - **Appréciation personnelle** : est-ce que je la porterais, est-ce qu'elle me plaît ?
   - **Pertinence contextuelle** : est-elle juste pour la demande et le contexte ?
   - **Qualité de composition** : indépendamment de mon goût, est-elle bien construite ?
5. Seulement ensuite : révélation de la méthode et des notes, et commentaire libre.

## Lecture des résultats

- Les résultats décrivent **le jugement de Rita**, pas une validation universelle du goût. La dimension « qualité de composition » est celle qui se rapproche le plus d'un jugement extérieur à ses goûts, sans l'être.
- Indicateurs : part des préférences pour B (fortes et légères séparées) ; part de « aucune » pour chaque méthode ; écarts entre les trois dimensions ; part des critiques internes qui ont changé une tenue (constitution, art. 9).
- 12 demandes donnent une tendance, pas une preuve. Un second juge, indépendant, renforcerait la mesure si Rita en trouve un.
