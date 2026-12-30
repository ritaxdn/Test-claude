# 08 — Taxonomie ouverte des intentions stylistiques

Version : V0.1 · Date : 30 décembre 2026 · Statut : à valider. Liste **ouverte** : on peut ajouter, fusionner ou nuancer des intentions.

Une intention est **l'effet recherché**. La même composition peut être réussie pour une intention et ratée pour une autre (constitution, art. 1). Pour chaque intention :
- **plusieurs voies** vestimentaires, dont au moins une non attendue ;
- le **stéréotype** à ne pas confondre avec l'intention ;
- les **mécanismes** de la grammaire (`02`) mobilisés.

Les voies sont des hypothèses de génération, **pas des recettes**. Les exemples tirés du vestiaire sont à vérifier physiquement (`physique/pieces_phys.json`).

| Intention | Voies possibles (variées) | Stéréotype à éviter | Mécanismes |
|---|---|---|---|
| **Autorité** | 1. Verticale ininterrompue et couleur unique (manteau long croisé gris, camaïeu) · 2. Volume sculptural tenu (blazer oversize en faux cuir) · 3. Économie extrême : peu de pièces, matières denses, aucun accessoire · 4. Masse en bas, ancrage (bottes plates massives, pantalon large lourd) | Autorité = blazer et escarpins | A1, A2 sculptural, A5, B1 champ uniforme |
| **Nonchalance** | 1. Amplitude généralisée et matières qui tombent · 2. Manière de porter (à demi rentré, manches retroussées, veste sur les épaules) · 3. Pièce précieuse portée avec une pièce usée · 4. Contraste faible, couleurs grisées | Nonchalance = jean et t-shirt | A2 amplitude, A3 manières, A9, B4 faible |
| **Sensualité** | 1. Un seul point révélé dans une tenue couverte (dos nu sous un manteau) · 2. Matière qui appelle le toucher (velours, fourrure, satin) même couverte · 3. Fluidité et mouvement (satin qui bouge, coupe large fluide) · 4. Transparence partielle superposée · 5. Ajusté complet, une seule surface | Sensualité = ajusté, court et décolleté | A2 mouvement, A6, A8, B5 |
| **Fragilité** | 1. Matières légères et transparentes (organza, tulle, voile) · 2. Volumes un peu trop grands sur une silhouette fine (disproportion douce) · 3. Couleurs pâles, contraste faible · 4. Détails minuscules (nœuds, perles fines) | Fragilité = rose et dentelle | A2 disproportion, A8, B4 faible, B5 faible |
| **Théâtralité** | 1. Volume sculptural unique · 2. Accumulation intentionnelle sous un principe · 3. Un élément d'époque ou de costume isolé dans un contexte moderne (veste Napoléon sur jean) · 4. Champ uniforme spectaculaire (tout or, tout sequins) | Théâtralité = déguisement à thème (préférence de Rita : thèmes costume supprimés) | A2, B1 accumulation, B8 |
| **Radicalité** | 1. Forme hors corps, disproportion franche · 2. Absence totale d'ornement et de couleur · 3. Tension de codes extrême · 4. Déconstruction visible | Radicalité = noir intégral | A2, A6 contredire, A9, B2 |
| **Ambiguïté** | 1. Codes de genre mêlés (tailoring et lingerie, ou l'inverse) · 2. Formel et sport à parts égales, sans gagnant · 3. Pièce dont la fonction est déplacée (body porté comme haut de soirée, chemise comme veste) · 4. Époques mêlées | Ambiguïté = androgyne en costume | B1 tension, B2 |
| **Sophistication** | 1. Camaïeu à plusieurs matières · 2. Accumulation maîtrisée et cultivée (références, échos discrets) · 3. Rapport subtil entre deux saturations proches · 4. Un détail rare dans un ensemble simple | Sophistication = minimalisme beige | B3 écho, B4 faible, B6, B7 |
| **Étrangeté** | 1. Proportions déplacées (taille très basse, manches trop longues) · 2. Associations de matières improbables mais reliées par la couleur · 3. Un objet hors contexte (accessoire fonctionnel sur tenue du soir) · 4. Couleurs « fausses » assumées | Étrangeté = futuriste littéral (préférence de Rita : « espace littéral » supprimé) | A1, A2 disproportion, B2, B6 |
| **Dynamisme** | 1. Diagonales et asymétries · 2. Saturation vive · 3. Fort contraste de valeur · 4. Matières qui bougent, franges · 5. Segments inégaux | Dynamisme = sportswear | A1, A4, A7, B4, B6 |
| **Romantisme** | 1. Volumes répartis et doux (manches ballon, volants, fronces) · 2. Fluidité et mouvement · 3. Références historiques fragmentées · 4. Densité de motifs floraux à différentes échelles · 5. Matière usée ou précieuse ancienne | Romantisme = robe à fleurs | A2 réparti et mouvement, B3, B5 |
| **Austérité** | 1. Champ uniforme (une couleur, une matière) · 2. Aucune peau, aucun vide · 3. Lignes droites, symétrie · 4. Amplitude grave (couleurs sombres, laine) | Austérité = monacal, triste | A7 symétrie, A8 aucun vide, B1 sans centre |
| **Exubérance** | 1. Accumulation sous un principe · 2. Saturations vives toutes au même niveau · 3. Volumes répartis · 4. Mélange de motifs à plusieurs échelles · 5. Brillance distribuée | Exubérance = n'importe quoi en plus (risque de bruit, B7) | B1 multiples ou accumulation, B5, B6, B7 |
| **Désinvolture** | 1. Pièce noble utilisée comme basique · 2. Écart de code franc et léger (sequins de jour, de façon assumée) · 3. Manière de porter non apprêtée · 4. Accessoire de code opposé | Désinvolture = négligé | A3 manières, A9, B2 |

## Intentions à ajouter ou explorer

Humour, mélancolie, opulence, retenue, nostalgie, rébellion, douceur, mystère, rigueur, sérénité, sensualité froide, élégance relâchée. À compléter avec Rita : **quels effets cherche-t-elle réellement**, selon les contextes ?

## Usage dans le moteur

- Une demande **sans intention** déclarée reçoit une intention proposée, rendue visible en une ligne.
- Pour une même pièce de départ, **deux intentions différentes** peuvent donner deux variantes réellement différentes, ce qui est plus utile que deux variantes de la même formule.
- Une intention peut être **composée** (« austérité sensuelle »). Les tensions entre intentions sont souvent plus intéressantes que les intentions pures.
