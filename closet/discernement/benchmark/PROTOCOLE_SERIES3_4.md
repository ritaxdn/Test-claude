# Séries 3 et 4 — fin du benchmark, Rita évaluatrice principale

Date : 30/12/2026.
- **Série 3** : P03 (autorité sans blazer), P04 (blazer blanc à plumes, de jour), P09 (maximaliste maîtrisée).
- **Série 4** : P06 (camaïeu rouge sans le pantalon rouge Zara), P08 (jupe en organza ivoire en hiver), P10 (tenue de travail en Arabie saoudite, par forte chaleur).

## Gel
- Méthodes A et B **identiques à la série 2** : mêmes fichiers, empreintes sha256 vérifiées identiques le 30/12/2026.
- Consignes identiques mot pour mot, sauf le texte des demandes et le chemin du dossier.
- Aucune modification tirée des résultats des séries 1 et 2. Les hypothèses sont tenues à part (`HYPOTHESES_EXPERIMENTALES.md`).

## Conditions
- Contextes isolés : deux agents neufs par série.
- Positions : un tirage unique pour les deux séries. A est à gauche 3 fois sur 6, et au moins une fois dans chaque série. Résultat scellé dans `serie3/` et `serie4/assignation_scellee.json`.
- Dressing figé ; même plafond de ressources (20 appels d'outils, 12 vignettes) ; ressources réelles mesurées.
- Contraintes vérifiées par `verif_contraintes.py` avant présentation. Si une tenue échoue, elle est quand même présentée, et l'échec est noté pour le bilan.
- Journaux des candidates et des modifications conservés.
- Façons de porter présentées seulement après le premier jugement.
- **Rien n'est communiqué à Rita avant son jugement** : ni l'origine, ni les notes, ni l'avis de ChatGPT.

## Grille de jugement de Rita (par planche)

1. **Préférence** (barème initial) : forte ou légère pour la gauche ou la droite, les deux, ou **aucune** (les deux rejetées).
2. **Pour chaque tenue** :
   - niveau de 0 à 3 (0 rejet, préciser si fort ; 1 portable ; 2 envie ; 3 remarquable) ;
   - notes facultatives de 1 à 5 : goût, pertinence, construction ;
   - **désirabilité**, question indépendante :
     - a. je la trouve mauvaise ;
     - b. acceptable, mais elle ne m'intéresse pas ;
     - c. je pourrais la porter ;
     - d. j'ai réellement envie de la porter ;
     - e. j'adore et je veux reproduire cette tenue.
3. Commentaire libre, enregistré **mot pour mot**, sans cause ajoutée.
4. Ensuite seulement : façons de porter, avis de ChatGPT, révélation.

## Registre
- 30/12/2026, série 3 générée. Ressources mesurées : A 14 appels, environ 133 000 tokens, 6 vignettes ; B 10 appels, environ 167 000 tokens, 12 vignettes (vues en une seule planche). Vérification des contraintes : 6 tenues conformes, aucune contrainte de talon dans ces demandes. Planches `serie3/serie3_S*.jpg` (titres L3-1 à L3-3) ; résultats, journaux et budgets scellés.
- Observation de forme, sans lien avec l'origine : les deux tenues de L3-2 partagent 3 pièces principales (blazer à plumes, haut drapé écru, jean crème). Elles ne diffèrent que par les chaussures, le sac et les accessoires. Les deux méthodes ont convergé indépendamment.
- 30/12/2026, jugement de Rita sur la série 3 enregistré (`serie3/evaluation_rita.md`), lecture à confirmer.
- 30/12/2026, série 4 générée. Ressources : A 16 appels, environ 135 000 tokens, 12 vignettes ; B 13 appels, environ 160 000 tokens, 12 vignettes. Vérification : 6 tenues conformes aux contraintes vérifiables. Contraintes de contexte **non vérifiables** par le script : la chaleur de la tenue (L4-2, hiver) et la couverture et l'adaptation à la chaleur (L4-3). Elles restent « incertaines ».
- Incident d'isolement : le dossier de vignettes est partagé par les deux agents (lien vers `pilote/vignettes`). Un agent y a écrit par erreur une planche de travail, puis l'a déplacée aussitôt. Contrôle a posteriori : le dossier ne contient que les 238 vignettes d'origine. Risque de fuite faible, mais pas nul pendant quelques secondes. Correction pour la suite : copier les vignettes dans chaque dossier, sans lien.
- Observation de forme : en L4-3, les deux tenues partagent la chemise oxford, le pantalon à rayures tennis, le cabas et la montre. Deuxième convergence indépendante, après L3-2.
- 30/12/2026 : benchmark clos à la demande de Rita, tirages ouverts (empreintes vérifiées). L'évaluation ChatGPT du lot 4 existe mais n'a pas été transmise : elle n'est pas comptée. Le lot 3 n'est pas évalué par une IA, à la demande de Rita. Bilan : `../BILAN_CHANTIER_01.md`.
