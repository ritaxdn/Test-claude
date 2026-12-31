# Moteur expérimental personnalisé, V0 (chantier 02, phase 2.4)

Ce moteur est **séparé de la production**. `closet/index.html` n'est ni lu ni modifié. Seule la sortie finale (3 tenues) est ajoutée à « Mes tenues », marquée `[Exp C2]`, pour que Rita puisse les porter et les noter.

C'est moi qui l'exécute, en session, avec les outils de `outils/`. Il n'y a pas d'agents séparés : le chantier 1 a montré qu'ils coûtent cher et ne rapportent pas en désirabilité.

## 0. Entrées
- La demande : occasion, moment (jour, soir), lieu, météo, durée de marche, voyage, pièce imposée.
- `profil_pondere.json` : préférences pondérées sur 4 axes séparés.
  - **beau** : elle le trouve beau ;
  - **porterait** : elle dit qu'elle le porterait ;
  - **porte** : elle le porte réellement ;
  - **devenir** : ce qu'elle aimerait devenir stylistiquement.
- `references/references.json` : 69 épingles indexées, avec leurs mécanismes et ses réponses B, P ou BP.
- Le dressing et les tenues existantes, synchronisés à chaque demande par `sync_dressing.py`.

## 1. Cadrage
- Registre : jour, soirée, voyage ou contenu.
- Contraintes dures, notées à part (STYLE-RULES et `verif_contraintes.py`).
- Une contrainte incertaine est **signalée**, jamais déclarée conforme.

## 2. Références (direction artistique)
1. `refs.py "mots-clés" --registre ...` sélectionne 4 à 6 épingles et en fait une planche, que **je regarde**.
2. J'en tire 2 ou 3 **mécanismes transposables**, par exemple « un accent saturé répété 3 fois » ou « une chemise ample sur une jupe ajustée ».
   - Ce sont des mécanismes, pas des adjectifs, et je ne recopie pas la tenue.
   - Chaque mécanisme est noté dans `journal/generation.jsonl` (événement `mecanisme`).
3. Une référence notée **B** (belle, mais elle ne la porterait pas) n'alimente que le Pari créatif, ou un mécanisme isolé. Jamais une tenue de jour par défaut.

## 3. Trois directions, trois candidates chacune

| Direction | Axes du profil mobilisés | Ce qu'elle produit |
|---|---|---|
| **Familière** | porte, porterait (conf ≥ 2) | Proche de ce qu'elle porte et aime, sans recopier une tenue existante (moins de 3 pièces principales en commun) |
| **Variation** | porterait, beau, plus un mécanisme de référence qu'elle n'a pas encore exploité | Une association nouvelle, ancrée dans son goût |
| **Pari créatif** | beau, devenir, plus **un seul levier** inattendu : coupe, couleur, proportion ou façon de porter | Une audace, pas forcément chargée. Elle doit rester portable dans l'occasion, sinon elle est annoncée comme « registre contenu » |

Les 3 candidates d'une même direction diffèrent par au moins 2 pièces principales **et** par l'idée.

**Pas de remplissage.** Chaque pièce autre que le haut, le bas et les chaussures doit avoir un **rôle écrit** (« le cobalt reprend l'escarpin »). Sans rôle, je la retire. Une veste, un sac, une ceinture ou un bijou ne s'ajoutent jamais par défaut.

**Répétition.** Elle n'est pénalisée que si elle traduit un manque d'exploration : la même pièce clé dans 2 des 3 finales, ou dans les 3 dernières demandes, sans raison.

## 4. Sélection et autocritique
Pour chaque direction :
1. `planche.py` fait la planche des 3 candidates, que je regarde.
2. `verif_contraintes.py` vérifie chaque candidate. Une candidate `non_conforme` est écartée.
3. Grille de 0 à 3, notée dans le journal :

| Critère | Ce qu'il mesure |
|---|---|
| A. Adéquation | avec le profil pondéré, sur l'axe propre à la direction |
| B. Cohérence | silhouette, proportions, matières (acquis du chantier 1, module C) |
| C. Façon de porter | elle est précise et elle change la tenue |
| D. Intention | elle tient en une phrase claire |
| E. Désirabilité estimée | « Rita l'adorerait-elle ? », plutôt que « l'accepterait-elle ? » |

4. **Défaut principal** : une phrase par candidate (`defaut` : corrige, garde ou abandonne).
5. Je choisis la meilleure et je l'affine : retirer, remplacer ou préciser la façon de porter.
6. **Seuil de relance** : la retenue doit avoir au moins 2 en A, B et E, et un total d'au moins 10 sur 15. Sinon je relance **une seule fois** 3 nouvelles candidates.
   - Budget maximum : 6 candidates par direction, soit 18 par demande.
   - Si rien ne passe après la relance, je présente la meilleure avec la mention « en dessous du seuil », ou je dis franchement qu'aucune ne convainc.

## 5. Présentation (seulement les 3 finales)
Pour chacune :
- la planche visuelle ;
- la façon précise de porter les pièces ;
- l'intention en une phrase ;
- les incertitudes physiques (talon, longueur, matière, confort).

Pas de longue justification. Elle peut tout rejeter : dans ce cas je régénère, avec le même budget.

## 6. Apprentissage
- `retours.py ajout` enregistre chaque retour : choisie, rejetée, modifiée, portée, adorée, pourrait porter, sans intérêt. Son **verbatim** est gardé tel quel, et ses modifications sont notées `avant>apres`.
- **Un seul retour ne change pas le profil.** Il faut au moins 2 signaux concordants pour créer un trait ou faire monter sa confiance. Un signal isolé reste une « observation » dans le journal.
- Je ne déduis jamais la cause d'un rejet.
- Métrique principale : **le nombre de tenues adorées et portées**, pas le taux d'acceptation. `retours.py bilan` les suit par direction. Si le Pari ne produit jamais d'adorée, ou si la Familière n'est jamais portée, je révise la direction concernée.
- Le profil est versionné : V0.1, puis V0.2, etc. Chaque version indique les signaux qui l'ont fait changer.

### Deux jugements distincts (ajouté le 31/12 après D01)
L'**appréciation esthétique hors contexte** (« si je devais choisir indépendamment de l'occasion ») est distincte de l'**envie de porter la tenue dans ce contexte précis** (« la vibe que je recherche ce soir »). Ils sont enregistrés séparément :
- `pas_envie_contexte` ;
- `beau_hors_contexte` ;
- `prefere_hors_contexte`.

Un « beau hors contexte » ne compte pas comme une acceptation. Un « pas envie ce soir » ne compte pas comme un rejet esthétique.

### Cadrage de la vibe (ajouté le 31/12)
Avant de générer, je formule la vibe de l'occasion **avec Rita** :
- l'énergie et l'attitude ;
- les références à atteindre et celles à éviter ;
- la silhouette ;
- le niveau de peau, de brillance, de chaleur et de confort.

Les adjectifs seuls (« glamour, sexy, sophistiqué ») ne suffisent pas à choisir entre des directions très différentes.

## 7. Ce que je ne fais pas
- Pas de benchmark artificiel : seulement ses vraies occasions.
- Je ne modifie pas le moteur de production.
- Je ne recrée pas une tenue supprimée, ni un quasi-doublon (3 pièces principales ou plus en commun).
