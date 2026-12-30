# 02 — Grammaire stylistique

Version : V0.1 · Date : 30 décembre 2026 · Statut : module A en cours, à valider. Modules B (composition et hiérarchie) et C (matérialité) à venir.

**Ce n'est pas un manuel de règles.** Chaque concept décrit un **mécanisme** (une cause), l'**effet** qu'il produit et les **variables** qui le modifient. L'objectif est de pouvoir *générer* des silhouettes et de *décider*, pas d'appliquer des interdits. La rubrique 10 (« dans le moteur ») de chaque concept dit quelle décision il change.

Étiquettes : **[Tech]** connaissance technique (construction, coupe) · **[Hist]** fait historique · **[Conv]** convention culturelle · **[Interp]** interprétation critique · **[Hyp]** hypothèse à tester.

Sources : voir §Sources en fin de fichier. Les références visuelles sont des **liens** vers des collections de musées. Je n'ai lu que des extraits et des résumés de certaines pages : c'est indiqué pour chacune.

---

# Module A — Architecture de la silhouette

## Vue d'ensemble : la silhouette comme forme

Une silhouette, c'est le **contour** d'une personne habillée, vue de loin, en ombre chinoise. Avant la couleur et le détail, c'est ce que l'œil lit en premier. **[Interp]**

Formes de base, à utiliser comme vocabulaire de génération et non comme catégories de corps :

| Forme | Description | Exemple historique vérifiable |
|---|---|---|
| **I / colonne** | Largeur constante de l'épaule à l'ourlet | Robes coupées en biais de Vionnet, années 1930, près du corps [Hist] |
| **A / trapèze** | Étroit en haut, large en bas | Silhouette trapèze de la fin des années 1950 |
| **V / triangle inversé** | Large en haut, étroit en bas | Épaules larges et jambe étroite (années 1980) |
| **X / sablier** | Épaules et ourlet larges, taille étroite | Ensemble « Bar », Dior, printemps 1947 : taille très marquée, hanches rembourrées [Hist] |
| **O / cocon** | Volume arrondi, extrémités resserrées | Veste ballon (1953) et manteau cocon (1957) de Balenciaga [Hist] |
| **H / rectangle** | Pas de taille marquée, volume droit | Robe sac (1957) et chemise (1958) de Balenciaga, sans taille visible [Hist] |
| **Déconstruite / hors corps** | Le contour ne suit plus l'anatomie | Comme des Garçons, printemps 1997, *Body Meets Dress — Dress Meets Body* : rembourrages placés sur le dos, les hanches, le ventre [Hist] |

Aucune forme n'est meilleure qu'une autre. Chacune produit un effet différent et demande des moyens différents.

---

## A1. Proportions

1. **Mécanisme.** Le rapport de taille entre les parties d'une tenue entre elles et avec le tout. En pratique : **où la silhouette est coupée** horizontalement (ourlet du haut, taille, ourlet du bas) et la hauteur relative des segments ainsi créés. [Tech] Définition reprise dans les manuels de design vestimentaire : *« la relation spatiale ou de taille de toutes les parties d'un design entre elles et avec l'ensemble »* (Wolfe, cité par l'extension de l'université d'État de l'Utah).
2. **Effet visuel.** Des segments **inégaux** (environ un tiers et deux tiers) se lisent comme plus dynamiques. Des segments **égaux** (moitié-moitié) se lisent comme stables, voire coupés en deux. [Conv] Cette préférence pour l'inégal est une convention de l'enseignement occidental du design, pas une loi perceptive démontrée.
3. **Variables.** Position de la taille du bas (haute, naturelle, basse) ; longueur du haut (court, rentré, long) ; présence d'une troisième pièce longue (manteau, kimono) qui crée un nouveau segment ; contraste de couleur entre segments, puisque deux segments de même couleur se lisent comme un seul.
4. **Applications.** Haut court ou rentré + bas taille haute = jambe allongée, segment bas dominant. Haut long + bas court = buste dominant. Camaïeu haut-bas = une seule grande verticale.
5. **Exceptions.** La coupe à 50/50 peut être voulue pour un effet graphique, uniforme ou militaire. Le blocage de couleurs mise souvent sur des segments égaux.
6. **Erreurs fréquentes.** Couper la silhouette à mi-hauteur sans le vouloir (haut long sur un bas à taille basse de même valeur). Multiplier les coupures horizontales : ceinture, plus ourlet de veste, plus ourlet de jupe, plus tige de botte, tous contrastés.
7. **Références vérifiables.** Ensemble Bar (Dior, 1947), taille très marquée : coupure haute et nette, jupe dominante (Met, V&A, liens en §Sources).
8. **Contre-exemple.** Une veste qui s'arrête exactement à la taille d'un pantalon de même couleur et de même longueur visuelle donne deux blocs égaux. L'effet est inerte, sauf intention graphique.
9. **Données nécessaires.** `longueur_abs` du haut et de la veste, `taille_position` du bas, couleur et valeur de chaque segment. **Disponibles aujourd'hui pour moins d'un vêtement sur cinq** (voir `07`).
10. **Dans le moteur.** Avant de choisir les pièces, je fixe **le point de coupe principal** (haut, naturel, bas) et le **segment dominant**. Je ne retiens que des pièces compatibles avec ce choix, ce qui écarte par exemple un haut long avec un bas taille basse si le segment bas doit dominer. Si la longueur d'une pièce est inconnue, je le dis et je propose deux options.

## A2. Volumes

1. **Mécanisme.** La quantité d'espace qu'un vêtement occupe autour du corps, et la zone où il l'occupe (épaules, buste, taille, hanches, jambe, ourlet). [Tech] Le volume vient de la coupe (ampleur, fronces, plis, godets), de la structure (entoilage, rembourrage, baleines) et de la matière (épaisseur, raideur).
2. **Effet visuel.** Le volume **attire le regard et élargit** la zone. Le contraste entre une zone ample et une zone près du corps **définit** la silhouette. [Interp]
3. **Variables.** Zone du volume ; quantité ; nature (volume raide, qui tient seul, ou volume souple, qui tombe) ; position de la zone près du corps qui sert de repère.
4. **Applications.** *Un seul volume* : ample en haut et ajusté en bas, ou l'inverse. C'est la structure la plus lisible. *Volume total* : ample partout, à condition d'un repère (poignet, cheville, cou dégagé) ou d'une intention de masse. *Aucun volume* : silhouette colonne.
5. **Exceptions.** Le **volume total maîtrisé** est un langage à part entière : silhouettes amples de Yohji Yamamoto, décrites par le V&A comme « surdimensionnées », avec des drapés de textures variées [Hist]. Le volume s'y lit comme une intention, pas comme un manque de forme.
6. **Erreurs fréquentes.** Deux volumes **concurrents** sans hiérarchie (manches ballon + jupe ballon + sac volumineux). Volume **subi** : une pièce oversize qui n'est pas voulue, ou une taille trop grande. Volume qui **cache** une pièce choisie pour son détail.
7. **Références vérifiables.** Balenciaga, veste ballon (1953) et jupe ballon (1957) : volume concentré et raide (Met, essai Balenciaga). Yamamoto, pièces V&A (liens en §Sources).
8. **Contre-exemple.** Hoodie oversize + pantalon cargo baggy + sneakers massives : trois volumes, aucun repère près du corps. Sans intention de masse, c'est lu comme flou.
9. **Données nécessaires.** `coupe`, `volume_zone`, `structure`, `taille_portee`. Disponibles en partie dans les noms (« oversize », « large », « ballon » : 29 % des vêtements).
10. **Dans le moteur.** Je décide du **plan de volume** avant les pièces : *haut ample / bas ajusté*, *haut ajusté / bas ample*, *colonne*, *volume total avec repère*. Puis je vérifie que chaque pièce respecte ce plan. Une pièce à volume ajoutée hors du plan doit justifier sa place (c'est un deuxième centre de gravité, voir A5).

**Observation dans le benchmark (jeu d'apprentissage).** Les trois tenues portées et composées par Rita que j'ai analysées suivent toutes le schéma *un seul volume* : B01 (cardigan court près du corps + jean large), B03 (débardeur ajusté + jean large), B05 (hoodie oversize + legging). [Hyp] Le contraste d'un volume unique semble structurer ce qu'elle porte vraiment. C'est un échantillon de trois tenues, donc une hypothèse de préférence (catégorie 2), pas une règle.

## A3. Longueurs relatives

1. **Mécanisme.** La façon dont les longueurs des pièces superposées se répondent : ce qui dépasse, ce qui est caché, l'écart entre deux ourlets. [Tech]
2. **Effet visuel.** Un **écart franc** entre deux ourlets (veste nettement plus courte ou plus longue que la pièce dessous) se lit comme voulu. Un **écart faible** (2 à 5 cm) se lit comme une erreur de taille. [Interp]
3. **Variables.** Longueur de chaque couche ; ouverture (une veste ouverte laisse voir la longueur du dessous) ; longueur du bas par rapport à la chaussure (au sol, cheville, raccourci) ; hauteur de tige des bottes par rapport à l'ourlet.
4. **Applications.** Manteau long sur jupe courte : la jupe disparaît, la jambe devient l'élément. Veste courte sur robe longue : coupure haute, la robe domine. **Bas long et large : la chaussure n'est visible que par la pointe.**
5. **Exceptions.** Le superposé volontaire de longueurs proches (plusieurs couches qui dépassent de peu) est un langage à part entière, par exemple dans le vêtement d'inspiration japonaise ou le grunge. Il fonctionne quand il est **répété** : plusieurs couches, de façon systématique.
6. **Erreurs fréquentes.** **Choisir une chaussure pour un détail qui sera caché** (tige, franges, bride de cheville sous un pantalon large au sol). Une jupe qui dépasse d'un ou deux centimètres sous un manteau. Une tige de botte qui s'arrête juste sous l'ourlet de la jupe, en laissant une bande de peau étroite.
7. **Références vérifiables.** À documenter dans la bibliothèque (phase 1.3) avec des images de collection.
8. **Contre-exemple tiré du benchmark (apprentissage).** B11 *Budapest · Ruin bar* : jean large porté avec des bottes à franges en daim. Les franges, qui étaient la raison du choix, seraient **probablement** cachées par la jambe large. [Hyp, inféré : longueur du jean et hauteur des franges inconnues.] **Rita a gardé cette tenue**, donc soit elle porte le jean rentré, soit l'effet lui convient, soit mon inférence est fausse. Le point est à vérifier avec elle, pas à corriger d'office. Même conflit probable sur B19 *Shoot espace* : slingbacks en dentelle et sequins sous un cargo baggy.
9. **Données nécessaires.** `longueur_abs` de chaque couche, hauteur de tige des chaussures. **Inconnue pour plus de 80 % des pièces.**
10. **Dans le moteur.** Pour chaque paire de couches qui se superposent, je vérifie : *qu'est-ce qui reste visible ?* Si l'élément choisi pour un détail est caché, je change soit l'élément, soit la pièce qui le cache. Règle concrète : sous un bas long et large, je choisis la chaussure pour sa **pointe et sa hauteur**, pas pour sa tige.

## A4. Lignes (verticales, horizontales, diagonales)

1. **Mécanisme.** L'œil suit les lignes : bords d'ouverture, coutures, boutonnages, plis, rayures, ceintures, ourlets, bijoux longs. [Tech] Les manuels de design vestimentaire classent ces lignes parmi les éléments de base du design.
2. **Effet visuel.** **Verticale** : allonge, dirige le regard de haut en bas. **Horizontale** : élargit, interrompt, marque un niveau. **Diagonale** : dynamique, crée du mouvement et de l'instabilité. **Courbe** : douceur, rapport au corps. [Conv] L'effet allongeant des verticales est enseigné partout, mais il dépend fortement du contexte : des rayures verticales très rapprochées peuvent élargir par effet d'optique.
3. **Variables.** Contraste de la ligne avec le fond ; longueur ininterrompue ; nombre de lignes concurrentes.
4. **Applications.** Veste ou kimono **ouvert** sur un camaïeu = deux longues verticales qui encadrent une bande centrale. Ceinture contrastée = horizontale forte, qui fixe le point de coupe (A1). Encolure en V, sautoir = verticale courte qui allonge le cou.
5. **Exceptions.** Une horizontale forte est un outil volontaire de la silhouette sablier (taille marquée) ou du blocage de couleur.
6. **Erreurs fréquentes.** Plusieurs horizontales contrastées qui découpent la silhouette en tranches. Une verticale interrompue par une ceinture qui n'était pas nécessaire.
7. **Références vérifiables.** Vionnet, robes coupées dans le biais : le droit-fil placé en diagonale fait suivre au tissu les courbes du corps (Met, essai *Twentieth-Century Silhouette and Support* ; FIT, exposition *Fashions of the 1930s*).
8. **Contre-exemple.** Rayures horizontales + ceinture contrastée + bottes coupées à mi-mollet contrastées : trois horizontales en concurrence.
9. **Données nécessaires.** Motifs (rayures, sens), ouverture des vestes, présence d'une ceinture. Partiellement disponible (nom, photo).
10. **Dans le moteur.** Je compte les **horizontales contrastées** d'une tenue : au-delà de deux, l'une doit être supprimée ou fondue (même couleur que l'une des pièces adjacentes), sauf intention de rythme horizontal assumée. Je repère la **verticale principale**, s'il y en a une, et je ne la coupe pas sans raison.

## A5. Distribution de la masse visuelle

1. **Mécanisme.** Chaque zone d'une tenue a un **poids visuel** qui dépend de son volume, de sa valeur (foncé = lourd), de sa saturation, de sa brillance, de sa texture et de son motif. La silhouette a un **centre de gravité** visuel. [Interp] Ce modèle est emprunté à la composition picturale. Il est utile mais n'est pas une mesure physique.
2. **Effet visuel.** Masse en **bas** : ancrage, stabilité, solidité. Masse en **haut** : présence, autorité, parfois instabilité. Masse **au centre** : concentration sur le buste ou la taille. Masse **répartie** : calme, homogénéité.
3. **Variables.** Volume (A2) ; valeur et saturation ; brillance (sequins, métal) ; motif ; chaussures massives ou fines ; accessoires (sac volumineux, lunettes très grandes).
4. **Applications.** Haut clair et bas foncé = ancrage. Chaussures massives sous un bas étroit = masse au sol, effet de pied lourd (souvent voulu en streetwear). Pièce brillante au buste (sequins) = centre de gravité haut.
5. **Exceptions.** Le déséquilibre volontaire (A7). La masse unique au visage (grandes lunettes, col spectaculaire) pour un effet de portrait.
6. **Erreurs fréquentes.** **Deux centres de gravité de force égale** à deux endroits (top à sequins + bottes à franges + veste léopard : trois zones lourdes). C'est la traduction structurelle de ce que Rita appelle « trop d'idées qui se battent ».
7. **Références vérifiables.** À documenter (phase 1.3).
8. **Contre-exemple.** B15 (reconstituée) : mohair orange (volume + saturation) + minijupe à carreaux patchwork (motif) + sac olive + bonnet à paillettes (brillance au sommet). Quatre zones lourdes, aucune ne domine. Rita l'a supprimée.
9. **Données nécessaires.** Couleur et valeur (disponibles), surface et brillance (photo, en partie), volume (en partie).
10. **Dans le moteur.** Pour chaque tenue, je désigne **un centre de gravité** principal et j'évalue le poids des autres zones. Si deux zones ont un poids comparable sans intention de symétrie, j'en allège une : couleur plus neutre, surface plus mate ou volume réduit. Ce contrôle remplace la règle vague « une seule idée forte », en la rendant applicable même aux tenues maximalistes.

## A6. Rapport entre vêtement et corps

1. **Mécanisme.** Un vêtement peut **suivre** le corps (près du corps, coupe en biais, maille), **l'ignorer** (forme propre, volume indépendant), **le transformer** (corset, rembourrage, épaulettes) ou **le contredire** (volumes placés là où le corps n'en a pas). [Tech/Hist]
2. **Effet visuel.** Suivre = sensualité, fluidité, révélation. Ignorer = liberté, retenue, abstraction. Transformer = autorité, idéal construit. Contredire = commentaire, étrangeté, déplacement des normes. [Interp]
3. **Variables.** Ajustement ; structure ; matière (maille et biais suivent, toile et tweed tiennent) ; zones révélées (épaules, dos, jambes).
4. **Applications.** Combiner deux rapports différents est un ressort très efficace : une pièce près du corps et une pièce qui l'ignore (débardeur ajusté sous un manteau ample).
5. **Exceptions.** Le rapport unique et radical (tout près du corps, ou tout hors du corps) est un choix de style fort et cohérent.
6. **Erreurs fréquentes.** Confondre « sensuel » et « tout près du corps ». La sensualité peut venir d'un seul point révélé dans une tenue ample (un dos, une épaule, une cheville). C'est l'erreur probable des tenues « osées forcées » de l'audit, qui cumulaient la transparence, le près du corps et la brillance.
7. **Références vérifiables.** Vionnet, coupe en biais : le tissu épouse le corps et bouge avec lui (Met, FIT). Dior 1947, corps transformé : taille de guêpe et hanches rembourrées (Met). Balenciaga, corps ignoré : sans taille (Met). Comme des Garçons 1997, corps contredit (Met, exposition 2017 ; LACMA et NGV conservent des pièces).
8. **Contre-exemple.** Tenue « sexy » où toutes les pièces sont seconde peau et transparentes : aucun contraste, la sensualité n'a pas de point d'appui.
9. **Données nécessaires.** `coupe`, `structure`, `tombe`, zones révélées (en partie dans les noms : « dos nu », « bustier », « épaules »).
10. **Dans le moteur.** Pour chaque tenue, je choisis **le rapport au corps dominant** et, sauf intention radicale, **un contrepoint** : une pièce ou une zone qui a un autre rapport. Pour les intentions sensuelles, je place **un** point révélé principal et je laisse le reste en retrait.

## A7. Équilibre et déséquilibre intentionnel

1. **Mécanisme.** L'équilibre est la répartition des poids visuels de part et d'autre d'un axe, vertical (gauche-droite) ou horizontal (haut-bas). Il peut être **symétrique** (formel) ou **asymétrique** (informel, compensé). [Tech] Distinction enseignée en design vestimentaire (USU Extension).
2. **Effet visuel.** Symétrie = calme, formalité, autorité. Asymétrie compensée = vie, modernité. Déséquilibre non compensé = tension, instabilité, provocation.
3. **Variables.** Pièces asymétriques (une épaule, ourlet en biais, fente) ; accessoires portés d'un côté (sac, bijou) ; ouverture de veste ; motif placé.
4. **Applications.** Une pièce asymétrique demande souvent un **compensateur** discret de l'autre côté (sac porté du côté opposé, bijou). Une tenue symétrique gagne en vie avec **un seul** élément décentré.
5. **Exceptions.** Le déséquilibre assumé est un ressort de la mode d'avant-garde (déconstruction, Comme des Garçons). Il fonctionne quand il est **net** : un déséquilibre timide se lit comme une erreur.
6. **Erreurs fréquentes.** Plusieurs asymétries dans des directions contraires (épaule gauche nue, fente à droite, sac à gauche, bijou à droite), qui s'annulent ou brouillent la lecture.
7. **Références vérifiables.** Comme des Garçons, printemps 1997 (Met, exposition *Art of the In-Between*, 2017).
8. **Contre-exemple.** Haut une épaule + jupe à volant asymétrique opposé + gros bijou du côté de l'épaule nue.
9. **Données nécessaires.** Asymétries des pièces (en partie dans les noms) ; côté de port des accessoires (non stocké).
10. **Dans le moteur.** Si une tenue contient une pièce asymétrique, je décide **une direction** et je vérifie que les autres éléments ne la contredisent pas. Je préfère un déséquilibre net à un équilibre mou.

## A8. Espaces négatifs

1. **Mécanisme.** Les zones *vides* de la silhouette : peau visible (cou, poignets, chevilles, dos), espace entre le corps et un vêtement ample, ouverture d'une veste, transparence. Ces zones sont **actives** dans la composition. [Interp] La notion est empruntée aux arts plastiques.
2. **Effet visuel.** Respiration, légèreté, mise en valeur de ce qui entoure le vide. Un espace négatif au poignet ou à la cheville **allège** une silhouette volumineuse.
3. **Variables.** Taille et position du vide ; contraste entre peau et vêtement ; répétition (poignets et chevilles dégagés ensemble).
4. **Applications.** Retrousser les manches ou dégager la cheville sous un ensemble ample. Une veste ouverte qui crée une bande centrale. Un dos nu dans une tenue par ailleurs couvrante.
5. **Exceptions.** Une tenue sans aucun vide (tout couvert, superposé) peut être un choix de protection, de pudeur ou de rigueur, cohérent avec un contexte (Arabie saoudite, voir B25). Le vide n'est pas obligatoire.
6. **Erreurs fréquentes.** Vides fragmentés et nombreux sans organisation (découpes multiples). Vide accidentel (bande de peau entre une botte et un ourlet, voir A3).
7. **Références vérifiables.** À documenter (phase 1.3).
8. **Contre-exemple.** Pièce à découpes multiples + top court + jupe fendue : trop de vides, aucun ne domine.
9. **Données nécessaires.** Zones révélées par chaque pièce ; longueur des manches et du bas. En partie disponibles.
10. **Dans le moteur.** Pour une silhouette volumineuse, je cherche **au moins un espace négatif** (poignet, cou, cheville) ou je justifie son absence. Pour une silhouette révélée, je limite le nombre de vides et j'en désigne un principal.

## A9. Construction et déconstruction

1. **Mécanisme.** **Construire** : imposer une forme au vêtement, par l'entoilage, les épaulettes, les pinces ou une coupe précise. **Déconstruire** : rendre visible ou défaire cette construction, avec des coutures apparentes, des bords bruts, une asymétrie, une pièce portée à l'envers ou des fonctions déplacées. [Tech/Hist]
2. **Effet visuel.** Construit = précision, autorité, finition. Déconstruit = vécu, liberté, commentaire sur le vêtement lui-même. [Interp]
3. **Variables.** Degré de structure de chaque pièce ; présence de finitions brutes ; façon de porter (col relevé, manches retroussées, veste sur les épaules).
4. **Applications.** **Un contraste de construction** est l'un des ressorts les plus sûrs : blazer structuré + t-shirt souple, ou veste tailleur sur jean à bords bruts. La **façon de porter** déconstruit sans changer les pièces : veste posée sur les épaules, chemise à demi rentrée.
5. **Exceptions.** Le tout-construit (tailleur complet) et le tout-déconstruit (avant-garde) sont des langages cohérents.
6. **Erreurs fréquentes.** Déconstruction **accidentelle** : pli non voulu, ourlet défait, pièce mal ajustée. Elle se lit comme de la négligence quand rien d'autre dans la tenue n'est précis (constitution, art. 5).
7. **Références vérifiables.** Yohji Yamamoto, coutures non finies et proportions surdimensionnées (V&A). Comme des Garçons (Met 2017). Dior, ensemble Bar : construction maximale (Met, V&A).
8. **Contre-exemple.** Tailleur structuré + chemise froissée + chaussures abîmées, sans intention : déconstruction subie.
9. **Données nécessaires.** `structure` (disponible pour 7 % des vêtements seulement).
10. **Dans le moteur.** Je désigne pour chaque tenue un **niveau de construction dominant** et je cherche un **contrepoint** dans une autre pièce ou dans la façon de porter. Je peux proposer une **manière de porter** (rentrer à moitié, retrousser, poser sur les épaules) comme partie de la tenue, dans la note, puisque l'appli n'a pas de champ pour ça.

---

## Synthèse module A : séquence de décision « silhouette d'abord »

Version de travail, pour test sur le benchmark. Elle n'est pas en production.

1. **Intention** en une phrase.
2. **Forme** de la silhouette (I, A, V, X, O, H, déconstruite).
3. **Plan de volume** (A2) et **point de coupe** principal (A1).
4. **Centre de gravité** (A5) et **rapport au corps** dominant avec son contrepoint (A6).
5. **Choix des pièces** qui matérialisent 2 à 4.
6. **Vérifications physiques** : ce qui reste visible (A3), horizontales (A4), espaces négatifs (A8), asymétries (A7), niveau de construction (A9).
7. **Critique et correction** (constitution, art. 9).

Pour un usage réel, ces étapes sont des **décisions**, pas un texte à produire. La note finale de la tenue reste courte.

## Analyse de B16 (apprentissage) avec le module A, à titre de démonstration

*Rachel Zoe · Sequins champagne et satin camel* : kimono long en jacquard satiné, débardeur à sequins, pantalon large en satin camel, slingbacks, pochette dorée.

- **Forme** : colonne (I). Le kimono long ouvert crée deux verticales qui encadrent une bande centrale brillante. [Inféré : photos à plat.]
- **Volume** : volume total souple, long, sans repère près du corps, sauf peut-être les poignets si les manches sont resserrées. C'est le point faible structurel : aucune zone ne contraste.
- **Centre de gravité** : la bande de sequins, au centre, bien hiérarchisée.
- **Longueurs** : les slingbacks sont probablement cachées par le pantalon large en satin. [Hyp]

Conclusion : **structurellement, la tenue est cohérente** (une colonne, un seul point brillant). L'erreur relevée dans l'audit, le kimono en soirée, relève des **préférences de Rita** (catégorie 2), pas d'un principe esthétique. La séparation des catégories (constitution, art. 0) change donc le diagnostic. La faiblesse structurelle réelle est différente : volume total sans repère.

---

## Sources

| Source | Type | Ce que j'en ai réellement lu | Utilisée pour |
|---|---|---|---|
| Met, Heilbrunn Timeline, *Cristóbal Balenciaga (1895–1972)*, B. Duncuff Charleston — https://www.metmuseum.org/essays/cristobal-balenciaga-1895-1972 | Musée, histoire | Extraits via résultats de recherche | Robe sac (1957), chemise (1958), silhouette sans taille ; veste ballon (1953), jupe ballon et manteau cocon (1957) |
| Met, fiche *Cocktail dress*, Balenciaga — https://metmuseum.org/en/art/collection/search/85315 | Musée, objet | Extraits | La chemise devient la robe sac. Balenciaga n'aimait pas le terme |
| Met, Heilbrunn Timeline, *Twentieth-Century Silhouette and Support*, J. Glasscock, 2004 — https://www.metmuseum.org/essays/twentieth-century-silhouette-and-support | Musée, histoire | Extraits | Biais près du corps, années 1930 ; robe Vionnet de 1938 |
| FIT Museum, *Fashions of the 1930s — The Bias Cut* — https://exhibitions.fitnyc.edu/fashions-of-the-1930s/bias-cut/ | Musée, technique | Extraits | Coupe en biais, influence de Vionnet |
| Met, essai *Christian Dior (1905–1957)* — https://www.metmuseum.org/essays/christian-dior-1905-1957 | Musée, histoire | Extraits | New Look, taille de guêpe et hanches rembourrées ; ligne « Carolle » / « en 8 » |
| V&A, *Bar skirt suit*, Dior (possible refabrication des années 1950) — https://collections.vam.ac.uk/item/O75379/bar-skirt-suit-christian-dior | Musée, objet | Notice, via recherche | Référence visuelle de la silhouette X |
| Met, *Rei Kawakubo / Comme des Garçons: Art of the In-Between*, 2017 — https://www.metmuseum.org/exhibitions/rei-kawakubo | Musée, exposition | Page et guide, via recherche | *Body Meets Dress — Dress Meets Body*, printemps 1997 |
| V&A, pièces Yohji Yamamoto — https://collections.vam.ac.uk/item/O1193215 ; https://collections.vam.ac.uk/item/O1172067 | Musée, objet | Notices, via recherche | Silhouettes surdimensionnées, coutures non finies |
| Met, Heilbrunn Timeline, *American Ingenuity: Sportswear, 1930s–1970s*, R. Martin — https://www.metmuseum.org/essays/american-ingenuity-sportswear-1930s-1970s | Musée, histoire | Extraits | Vêtement du quotidien comme langage à part entière (à exploiter au module B) |
| Utah State University Extension, *Design Principles for Clothing and Textiles* — https://extension.usu.edu/research/principles-of-design | Enseignement | Extraits | Définition de la proportion (Wolfe, 2011) ; équilibre formel et informel |
| Colorado State University Extension, *Artistic Clothing — Elements & Principles Supplement* (PDF) — https://co4h.colostate.edu/projects/manuals/Artistic-Clothing-Elements-Principles-Supplement.pdf | Enseignement | Extraits | Point focal (module B) |
| S. Jenkyn Jones, *Fashion Design*, 3e éd., Laurence King, 2011, ISBN 9781856696197 | Ouvrage d'enseignement | **Table des matières seulement** (section *Proportion and lengths of fashion separates*) | À lire avant d'en citer le contenu |

**Limites des sources.** Je n'ai lu aucun de ces textes en entier. Les sources d'enseignement accessibles en ligne sont surtout des supports d'extension universitaire, qui restent généraux. Les ouvrages de référence sur la coupe et le moulage (par exemple ceux de Jenkyn Jones, ou les manuels de modélisme) ne sont pas accessibles en texte intégral ici. Les références restent occidentales : il faut les élargir au module B et en phase 1.3.
