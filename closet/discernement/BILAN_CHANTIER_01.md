# Bilan final — Chantier 01 (discernement esthétique)

Date : 30/12/2026. Benchmark clos : 12 demandes, 24 tenues (4 séries de 3). Le moteur en production n'a pas été modifié.

**Hiérarchie des évaluations, demandée par Rita** : son jugement personnel est **prioritaire**. ChatGPT reste un signal secondaire, présenté à part, jamais fusionné avec le sien.

## 1. Révélation des séries 3 et 4

Les deux tirages ont été vérifiés : l'empreinte sha256 correspond.

| Planche | Gauche | Droite | Préférence de Rita | Désirabilité de Rita |
|---|---|---|---|---|
| L3-1 autorité, sans blazer | **A** : manteau gris, t-shirt gris, pantalon rouge Zara, bottes noires, sac Versace, Rolex, bague | **B** : manteau gris, mohair gris, jean brut, bottes noires, sans accessoire | **gauche = A** | A : indéterminée (pantalon jamais essayé) · B : **b** (tenue déjà portée) |
| L3-2 blazer à plumes, de jour | **A** : plumes, haut drapé écru, jean crème, sandales perlées, panier, perles, joncs | **B** : les trois mêmes pièces principales, bottines python, sans accessoire | droite = **B** | A : **b** · B : **b** (aucune ne serait portée) |
| L3-3 maximaliste, maîtrisée | **B** : kimono cognac, haut en suédine, velours bronze, bottines python, sac fourrure, manchette, collier ambre, cabochons | **A** : chemise chocolat aux épaules dénudées, jupe à godets imprimée, sandales dorées, pochette dorée, manchette, joncs, boucles feuilles, collier ambre | **droite = A** | B : **c** · A : **d** |
| L4-1 camaïeu rouge | **B** : cardigan rouge seul, pantalon framboise, Chuck bandana, sac Chloé rouge, manchette corail | **A** : cardigan rouge, t-shirt bordeaux, pantalon framboise, bottes noires, sac Chloé, joncs | aucune | toutes deux rejetées |
| L4-2 organza en hiver | **A** : manteau en fausse fourrure taupe, t-shirt chocolat, jupe organza, bottines python, sac nacré, perles | **B** : manteau bouclé, débardeur poilu sur body en dentelle, jupe organza, bottes à franges | aucune | toutes deux rejetées |
| L4-3 travail, Arabie saoudite | **B** : oxford, pantalon à rayures tennis, babies zébrées, cabas, Cartier | **A** : oxford, pantalon à rayures tennis, sandales dorées, cabas, Cartier, lunettes | aucune | toutes deux rejetées |

## 2. Performances théoriques (ce que les méthodes font, sans jugement de goût)

| | A | B |
|---|---|---|
| Façon de porter fournie | non | oui (12/12) |
| Inconnues signalées (longueur, tombé, opacité, chaleur) | rarement | systématiquement |
| Erreur de données reprise comme fait | — | 1 (bottes « plates », en D1 : donnée fausse que j'avais introduite, E022) |
| Contraintes vérifiables (talons, leggings, doublons) | 0 échec | 1 échec (D1, même cause) |
| Contraintes de contexte non vérifiables (chaleur, couverture) | incertaines | incertaines, mais signalées |
| Erreurs physiques **avérées** | aucune connue | aucune connue au-delà de D1. Risques signalés et **non vérifiés** : veste en cape qui glisse, longueur du hoodie sur la nuisette, emmanchures |

**Modifications tracées pendant l'autocritique** (journaux des séries 2 à 4 ; le pilote n'avait pas de journal) :

| Série | A : candidates / remplacements / défauts | B : candidates / remplacements / défauts |
|---|---|---|
| 2 | 6 / 1 / 4 | 6 / 7 / 13 |
| 3 | 9 / 4 / 8 | 8 / 2 / 8 |
| 4 | 9 / 3 / 9 | 9 / 4 / 13 |

**Coût** (appels d'outils / tokens) :

| Série | A | B |
|---|---|---|
| Pilote | 13 / non mesuré | 24 / non mesuré |
| 2 | 8 / environ 136 000 | 12 / environ 174 000 |
| 3 | 14 / environ 133 000 | 10 / environ 167 000 |
| 4 | 16 / environ 135 000 | 13 / environ 160 000 |

B coûte environ 25 % de tokens en plus, surtout à cause de la lecture de la méthode.

## 3. Préférences comparatives

**Rita, à l'aveugle (séries 3 et 4)** :
- **A est préférée 2 fois, B une fois, et 3 fois aucune des deux.**
- La seule préférence pour B (L3-2) porte sur deux tenues qu'elle ne porterait pas.

**Rita, hors aveugle** : un rejet fort de D3-A (pilote).

**ChatGPT, à l'aveugle (pilote et série 2)** : B est préféré 5 fois sur 6.
- Son évaluation du lot 4 existe, mais ne m'a pas été transmise. Elle n'est pas comptée.
- Il n'a pas évalué le lot 3, à la demande de Rita.

**Constat principal** : les deux évaluateurs n'ont jugé **aucune demande en commun**, donc on ne peut pas les comparer directement. Mais la tendance « B meilleur », visible chez ChatGPT, **ne se retrouve pas** dans le jugement de Rita. B a gagné les comparaisons de ChatGPT, pas celles de Rita.

## 4. Désirabilité réelle (Rita, 12 tenues jugées à l'aveugle)

| | A | B |
|---|---|---|
| **d** (envie de la porter) | 1 (L3-3) | 0 |
| **c** (pourrait la porter) | 0 | 1 (L3-3) |
| **b** (acceptable, ne l'intéresse pas) | 1 | 2 |
| Indéterminée | 1 | 0 |
| Rejetée (lot 4, force non précisée) | 3 | 3 |

- **Taux de rejet** : 6 tenues sur 12, soit 50 % (3 pour chaque méthode). Lot 4 : 6 sur 6.
- **Taux de désirabilité (c ou plus)** : 2 tenues sur 12, soit 17 %. **Une seule tenue sur 12 donne envie (d), et aucune n'est adorée (e).**
- Les deux méthodes sont **à égalité** sur ce qui compte le plus : elles produisent rarement une tenue que Rita veut porter.

## 5. Limites communes aux deux méthodes (faits observés, pas des causes de rejet)

Je **ne connais pas** les raisons des rejets du lot 4 : Rita ne les a pas données. Les points suivants sont des constats sur les sorties, pas des explications.

1. **Répertoire étroit et convergent.**
   - Les 24 tenues n'utilisent que 75 pièces sur 238.
   - Les mêmes pièces reviennent : bottes western noires (5 fois), velours bronze, bottines python, slingbacks, manteau gris, cabochons camel (4 fois chacun).
   - Les deux méthodes ont choisi **les mêmes pièces principales** en L3-2 (3 sur 3) et en L4-3 (oxford, rayures, cabas, montre).
2. **Une seule proposition par demande** : impossible de proposer plusieurs directions ou de tout rejeter.
3. **Aucun apprentissage de Rita au-delà de STYLE-RULES.** Ni ses tenues portées (champ `wears`), ni ses favorites, ni ses choix passés ne guident la sélection.
4. **La nouveauté est mesurée sur les tenues enregistrées seulement.** L3-1 B avait déjà été portée en vrai.
5. **Les demandes étaient écrites par moi**, pas tirées de ses vrais besoins. Les lots 3 et 4 (Arabie saoudite, organza en hiver, camaïeu imposé) étaient les plus artificiels. Je ne sais pas si cela a joué.
6. **Jugement sur vignettes à plat** : ni silhouette portée, ni façon de porter visible au premier regard.
7. **Évaluateur IA mal aligné** : ChatGPT a préféré B, Rita non. Un évaluateur automatique ne peut pas remplacer son jugement.

## 6. Hypothèses

| Hypothèse | État | Pourquoi |
|---|---|---|
| H1 : A juxtapose, B détourne | **indéterminée** sur le mécanisme, **fragilisée** sur la valeur | Le mécanisme reste plausible. Mais Rita ne préfère pas B, et sa tenue préférée (L3-3 A) est une accumulation, pas un détournement |
| H2 : plasticité fonctionnelle | **indéterminée** | Seule ChatGPT a vu les tenues concernées (série 2) |
| H3 : l'exécution compte plus que le principe | **indéterminée** | Aucun jugement de Rita sur S3-B |
| Méthode B supérieure en général | **non confirmée** | Supérieure pour ChatGPT ; pas pour Rita |
| La théorie (constitution, grammaire) améliore la désirabilité | **non démontrée** | Les taux de désirabilité de A et B sont égaux |

**Ce que le chantier a réellement apporté** :
- des **garde-fous** : vérification des contraintes, données sourcées, statuts inconnu / inféré ;
- une **traçabilité** : journaux, tirages scellés ;
- un **protocole d'évaluation** qui a permis de voir que le moteur produit rarement des tenues désirables.

Il n'a pas encore apporté de tenues que Rita a envie de porter.

---

## 7. Stratégie d'amélioration du moteur (proposition, rien n'est implémenté)

**Objectif mesurable** : faire passer la part des tenues jugées **c, d ou e** de 17 % à plus de 50 %, et voir apparaître des **e**, sur ses vraies demandes.

### Étape 1 : apprendre de ce qu'elle porte réellement (sans nouvelle théorie)
- Extraire du dressing ce qui est **observé** :
  - tenues portées (`worn`, `wears` des pièces) ;
  - favorites ;
  - tenues qu'elle a dictées elle-même ;
  - tenues gardées et supprimées ;
  - ses verdicts du benchmark : L3-3 A en **d**, L3-1 B déjà portée, rejets du lot 4.
- En tirer un **profil de désirabilité** descriptif : pièces et associations récurrentes dans ce qu'elle porte vraiment.
- Ce profil indique un **point de départ** probable ; il n'interdit rien.
- Je ne l'interprète pas en causes : je décris des fréquences.

### Étape 2 : plusieurs directions créatives par demande (méthode C allégée)
Pour une demande, produire **3 tenues réellement différentes**, chacune avec une étiquette :
- **Familière** : proche de ce qu'elle porte et aime (profil de l'étape 1).
- **Variation** : une pièce ou une association qu'elle n'a pas encore faite, dans son registre.
- **Pari** : une direction inattendue (détournement, accumulation, rupture).

Contraintes :
- **diversité obligatoire** : au plus une pièce principale commune entre les trois ;
- **pénalité de répétition** sur les pièces surutilisées par le moteur (bottes noires, velours bronze, manteau gris...), sauf si la demande les impose.

### Étape 3 : sélection esthétique avant de montrer
- Rendre les candidates sur une seule planche et la **regarder** avant de relire les notes.
- Éliminer avec les diagnostics du module 09, utilisés comme questions et non comme filtres.
- Garder le **droit de tout rejeter** et de recommencer une fois.
- Continuer à vérifier les contraintes et les données (déjà en place).
- Toujours indiquer la façon de porter.

### Étape 4 : boucle d'apprentissage avec Rita
- Elle choisit entre les 3 tenues, ou aucune, et donne une désirabilité de a à e en un geste.
- Chaque choix est **enregistré** : verbatim, direction choisie, pièces.
- Après une vingtaine de choix, regarder quelle direction elle choisit (familière, variation, pari) et ajuster la proportion.
- STYLE-RULES ne change **que** sur ses raisons déclarées.
- Ajouter la question « déjà portée ? » pour mesurer la nouveauté réelle.

### Étape 5 : demandes réelles
- Utiliser **ses** occasions à venir plutôt que des demandes inventées.

### Ce que je propose de faire en premier
Les étapes 1 et 2 sur **ses 3 prochaines vraies demandes**, soit 3 propositions par demande, ajoutées dans « Mes tenues » seulement si elle les garde.

Cela ne demande aucune modification de l'application et aucune nouvelle recherche théorique. La constitution et la grammaire restent des outils de vérification, pas de génération.
