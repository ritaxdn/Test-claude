# 07 — Représentation physique du vêtement

Version : V1.1 · Date : 30 décembre 2026 · Statut : validé par Rita ; fichier de données créé (`physique/`)

But : savoir ce que je sais vraiment de chaque pièce avant de raisonner sur une silhouette, et enrichir ces données progressivement, sans inventaire manuel complet.

## 1. Ce que contient la base aujourd'hui

Fiche d'une pièce : `name, brand, category, color, season, tags (Casual/Soirée/Chic/Sport), notes, favorite, wears, img/thumb`. **Aucun champ physique.** Tout ce que je sais de la forme vient du **nom** (« jean large », « veste courte »), des **notes** (remplies pour 34 vêtements sur 156) et de la **photo**.

Mesure sur les 156 vêtements (hors chaussures, sacs et accessoires), par mots-clés dans le nom, les notes et les tags :

| Dimension | Vêtements où elle est indiquée dans le texte | Ce que la photo apporte |
|---|---|---|
| Matière | 56 % | Souvent lisible (brillance, maille, cuir). Pas le poids |
| Coupe (droite, large, cintrée…) | 44 % | Lisible à plat, mais trompeuse : à plat, une coupe large et une coupe droite se ressemblent |
| Position sur le corps (taille haute, dos nu, col…) | 36 % | Partiellement |
| Volume | 29 % | Partiellement |
| **Longueur** | **19 %** | **Relative seulement, et peu fiable** : rien ne donne l'échelle sur une photo à plat |
| Épaisseur / poids | 9 % | Faiblement (maille épaisse vs fine) |
| Structure / rigidité | 7 % | Faiblement (épaulettes, entoilage invisibles) |
| Fluidité, tombé, mouvement | ~0 % | **Inconnus** sur une photo à plat ou détourée |
| Taille portée par Rita (oversize voulu ou non) | Quelques notes (« les deux oversize ») | Inconnue |

14 vêtements n'ont **aucune** dimension physique renseignée. 90 en ont au plus deux.

**Conséquence** : la plupart de mes jugements sur les proportions sont aujourd'hui des **inférences**, pas des observations. C'est la cause technique principale du constat de l'audit : j'assemble des pièces compatibles parce que je ne connais pas leur forme.

## 2. Trois statuts pour chaque information

Chaque attribut physique d'une pièce porte un statut :

- **observé (O)** : lisible sur la photo, ou dit par Rita. *Exemple : « veste un peu longue, un peu au-dessus des fesses ».*
- **inféré (I)** : déduit du nom, de la catégorie, de la matière ou des conventions de coupe. Une inférence porte un niveau de confiance. *Exemple : « jean large » → jambe large, probablement longueur au sol avec talon (confiance moyenne).*
- **inconnu (?)** : ni observé, ni inférable de façon fiable. **Un inconnu n'est pas remplacé par une valeur par défaut.** Si une décision dépend d'un inconnu, je le signale à Rita au lieu de l'inventer.

## 3. Attributs physiques retenus (schéma cible)

Ces attributs alimenteraient un champ `phys` ajouté à la fiche, **plus tard et seulement après validation**. Rien n'est écrit en base à ce stade.

| Attribut | Valeurs | Pour quelle décision |
|---|---|---|
| `longueur_abs` | Repère sur le corps : *crop (au-dessus du nombril), taille, hanche, mi-fesse, mi-cuisse, genou, mi-mollet, cheville, sol* | Proportions, superpositions (ce qui dépasse), point de coupe de la silhouette |
| `taille_position` | *haute, naturelle, basse, sans taille* | Rapport haut / bas, longueur apparente des jambes |
| `coupe` | *ajustée, droite, évasée, large, boxy, oversize, trapèze, cocon, ballon* | Volumes et équilibre |
| `volume_zone` | Zones où le vêtement prend du volume : *épaules, buste, taille, hanches, jambe, ourlet* | Distribution de la masse visuelle |
| `structure` | *structurée (tient seule), semi, souple* | Tension entre construction et souplesse, superpositions |
| `epaisseur` | *voile, fine, moyenne, épaisse, très épaisse* | Compatibilité des superpositions, cohérence des poids |
| `tombe` | *raide, tenu, fluide, très fluide* | Mouvement, rapport au corps |
| `surface` | *mate, satinée, brillante, texturée, poilue, transparente* | Densité visuelle, contrastes de matière |
| `superposable_sous` / `_sur` | Ce qu'elle peut porter dessous ou dessus sans gêne (épaisseur, emmanchure, col) | Superpositions physiquement possibles |
| `mouvement` | Comportement en marchant ou assise, si Rita l'indique (*remonte, se froisse, colle, bouge*) | Pertinence d'usage |
| `taille_portee` | *ajustée sur elle, oversize voulu, oversize subi* | Effet réel sur la silhouette |

## 4. Ce qui reste hors de portée, même avec ces données

- Le **corps de Rita** (stature, proportions) : je ne l'ai pas et je ne le demande pas d'office. Mes avis de proportion valent donc pour une silhouette générique.
- Le **mouvement réel** et le **tombé en situation**.
- Le **rendu final** : **une planche de vignettes est un outil de composition, pas une preuve.** Elle montre des couleurs et des formes à plat, à des échelles qui ne sont pas comparables. Elle ne montre ni les longueurs relatives, ni la superposition, ni le tombé.
- Seule une **photo portée** (miroir) donne une observation réelle de la silhouette. C'est la donnée la plus précieuse et la plus rare (16 tenues marquées portées, aucune photo).

## 5. Enrichissement progressif, sans inventaire exhaustif

Ordre proposé, du moins coûteux au plus coûteux pour Rita :

1. **Inférence de premier niveau (moi, sans rien demander).** Je déduis de chaque nom, catégorie et photo des valeurs *inférées* avec un niveau de confiance. Je stocke ces valeurs dans un fichier du dépôt (`physique/pieces_phys.json`), pas en base, pour ne pas toucher l'appli.
2. **Questions ciblées, au fil de l'eau.** Quand une tenue dépend d'un attribut inconnu (*« la veste Napoléon tombe-t-elle sur la hanche ou au-dessus ? »*), je pose **une** question dans la réponse. La réponse passe en *observé*.
3. **Priorité aux pièces structurantes.** Ce sont celles qui fixent la silhouette : vestes, manteaux, bas, robes (environ 70 pièces). Les accessoires n'ont presque pas besoin de données physiques.
4. **Lot de 10 pièces maximum par demande**, si Rita accepte un petit questionnaire : la longueur sur le corps et l'épaisseur suffisent pour la plupart.
5. **Photos portées, à l'occasion.** Une photo miroir d'une tenue portée sert à vérifier et corriger les inférences de toutes les pièces qu'elle contient.
6. **Retours d'erreur.** Quand Rita corrige une pièce (« ce n'est pas un pull, c'est un haut fin »), la correction est consignée dans `STYLE-RULES.md` (*Données du vestiaire*) et dans le fichier physique.

## 6. Règle de raisonnement dans le moteur

- Une décision de silhouette qui repose **uniquement** sur des inférences de faible confiance est présentée comme une hypothèse (« à vérifier portée »).
- Je ne fais **pas** de recommandation de proportion fine (par exemple « la veste doit s'arrêter 5 cm sous la taille ») sur une pièce dont la longueur est inconnue.
- Je préfère proposer **deux options** quand un inconnu change le résultat : par exemple, chaussures plates si la jambe du pantalon tombe au sol, talon si elle est longue avec ourlet.

## 7. Décisions de Rita (30/12/2026)

- Fichier `physique/pieces_phys.json` : **oui**, dans le dépôt, sans modifier l'appli. Créé (voir `physique/README.md`).
- Questions ciblées : **oui**, ponctuelles et priorisées par impact (liste dans `physique/README.md`).
- Questionnaire et champ `phys` dans l'appli : pas pour le moment.
- Statuts retenus : **observé, déclaré, inféré, inconnu**. « Déclaré » remplace « observé » pour ce que dit Rita, et « observé » est réservé à ce qui est vu sur une photo portée ou vérifié.
