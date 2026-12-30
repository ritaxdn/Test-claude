# Série 2 — 3 demandes, protocole corrigé

Date : 30/12/2026. Demandes tirées des 9 réservées : **P02** (vernissage en hiver, contexte), **P07** (romantique sans « robe à fleurs », anti-stéréotype), **P11** (hoodie gris pour une soirée, code détourné). Elles sont renommées S1, S2, S3.

Les 6 autres (P03, P04, P06, P08, P09, P10) restent réservées.

Biais possible : P11 utilise le hoodie gris, déjà présent dans la tenue D3-A que Rita a rejetée.

## Corrections validées par Rita et leur mise en œuvre

| Correction | Mise en œuvre |
|---|---|
| Positions gauche/droite équilibrées | Tirage par demande. Contrainte : chaque méthode est à gauche au moins une fois. Résultat scellé dans `assignation_scellee.json` (sha256) |
| Contextes isolés | Deux agents neufs. Chacun lit seulement son dossier |
| Budgets comparables et mesurés | Même plafond : 20 appels d'outils et 12 vignettes. Les volumes réels sont rapportés ci-dessous. Asymétrie qui ne peut pas être supprimée : B lit environ 518 Ko de fichiers, A environ 120 Ko |
| Vérification des contraintes | `../verif_contraintes.py`, exécuté sur les 6 tenues **avant** la présentation. Statuts : conforme / non conforme / incertain. Le confort réel est toujours « incertain » |
| Traçabilité | `journal.jsonl` écrit pendant l'exécution : candidates, remplacements, défauts, choix |
| Façons de porter | Montrées dans un second temps, après le premier jugement |
| Jugement humain à l'aveugle | Rita juge avant la révélation |
| Rejets forts | Enregistrés à part, quelle que soit la préférence relative |

## Versions gelées (sha256, 16 premiers caractères)

- **A** : STYLE-RULES historique `25fb3e3bb0c8221c`, dressing `a0ad0bcc5d691631`, tenues existantes `bedc3f1ceb6c9317`. Consigne : `consigne_A.txt`.
- **B** :
  - STYLE-RULES `ceac3ace5968494b` (avec la correction E022 sur les bottes) ;
  - constitution V1.3 `781c8ea2b8a788c6` ;
  - grammaire V0.3 `50846a60ce03b2c6` ;
  - taxonomie `8e2641797eb3f2b3` ;
  - pieces_phys `9eba9fc339272600` ;
  - dressing et tenues existantes identiques à A.
  - Consigne : `consigne_B.txt`.
  - Le module 09 (discernement négatif) n'est **pas** inclus.

## Grille de jugement (par tenue, à l'aveugle)

1. Préférence entre les deux : forte ou légère pour la gauche ou la droite, les deux, aucune.
2. Pour **chaque** tenue, le niveau atteint (le plus haut qui s'applique) :
   - **0, rejet** : mauvaise, je ne la porterais pas (préciser « rejet fort » si c'est le cas) ;
   - **1, portable** : suffisamment réussie pour être portée ;
   - **2, envie** : j'aurais réellement envie de la porter ;
   - **3, remarquable**.
3. Notes de 1 à 5, facultatives : goût, pertinence, construction.
4. Seulement ensuite : façons de porter, puis révélation.

Une méthode peut gagner la comparaison avec une tenue de niveau 0. Les deux mesures sont rapportées séparément.

## Registre

- 30/12/2026 : versions gelées, tirage scellé, agents lancés.
- 30/12/2026, exécution terminée. Budgets mesurés :
  - A : 8 appels d'outils, environ 136 000 tokens, 100 s ;
  - B : 12 appels d'outils, environ 174 000 tokens, 204 s.
  - Les deux méthodes ont vu 12 vignettes, assemblées en une seule image.
- Écarts de traçabilité, signalés par les agents eux-mêmes :
  - **A** a commencé son journal à son 5e appel. Ses premières candidates et son premier remplacement y ont été inscrits après avoir été décidés, mais avant l'examen des vignettes.
  - **B** a écrit son journal en deux lots : d'abord les candidates, puis les défauts et remplacements après l'examen des vignettes.
  - Aucun des deux n'a donc écrit chaque événement au moment exact où il s'est produit. Pour la prochaine série, imposer une écriture par événement.
- Écarts d'isolement : B a enregistré sa planche hors de son dossier. Il a aussi relu une copie tronquée d'un de ses propres fichiers, conservée hors du dossier. Aucun fichier extérieur n'a été lu.
- Vérification des contraintes (`verif_contraintes.py`), sur les 6 tenues : aucune non-conformité. Les demandes ne contiennent pas de contrainte de talon. Pour toutes les tenues, le confort reste « incertain ».
- Planches anonymes : `serie2_S1.jpg` à `serie2_S3.jpg`. Résultats, journaux et budgets scellés dans `resultats_scelles.json`.
