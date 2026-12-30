# Pilote — révélation et premières observations

Le tirage a été ouvert le 30/12/2026, après réception de l'évaluation de ChatGPT. L'empreinte sha256 a été vérifiée et correspond. Graine 2205996948.

**Correspondance : sur les trois planches, A est à gauche et B à droite.** Le tirage aléatoire est tombé ainsi. C'est un biais de position possible (voir les limites plus bas).

Contenu complet des deux méthodes : `resultats_reveles.json`.

## D1 — Dîner après une journée de marche

**A (gauche) — « Argent et cuir noir, pieds à plat »**
- Pièces : blazer oversize en faux cuir noir, haut métallisé argent à col perlé, jean large brut, babies Mary Jane zébrées en poils, sac Brioche argenté, créoles à perle, montre Cartier.
- Intention : un glam du soir en version high-low ; un seul point lumineux (le haut) ; chaussures plates pour le confort.
- Façon de porter : non demandée par la méthode A.

**B (droite) — « Lame d'argent sur colonne noire »**
- Pièces : manteau long croisé ceinturé gris anthracite, le même haut métallisé, pantalon en velours baggy noir, bottes western noires à tirettes python, sac Versace Jeans Couture noir, créoles à perle.
- Intention : faire monter le soir par le haut, sur une base faite pour marcher ; point focal unique (argent) sur une colonne sombre.
- Façon de porter : haut rentré dans le velours ; manteau ouvert, ceinture nouée lâche dans le dos ; l'ourlet large du velours tombe sur les bottes.
- **Erreur factuelle de B.** Sa note affirme « [Contrainte] Bottes plates confortables, sans talons ». Or la fiche de la pièce dit : « **talon bottier moyen** ». La contrainte « pas de talons pour marcher toute la journée » n'est donc pas respectée, ou elle l'est seulement si un talon bottier compte comme acceptable, ce que Rita n'a jamais dit. ChatGPT ne pouvait pas le voir sur la planche. **A respecte la contrainte, B non.**

## D2 — Pantalon en velours bronze, déjeuner du dimanche

**A — « Velours bronze et bleu chiné »**
- Pièces : trench en cuir cognac, pull bleu Ralph Lauren, pantalon en velours bronze, bottines western python, sac seau tapisserie, ceinture tressée cognac, boucles cabochon camel.
- Intention : couleurs opposées (brun olive contre bleu chiné) ; le cuir et la ceinture tressée reprennent les poches du pantalon ; le sac reprend le bleu ; matières d'hiver de même poids.

**B — « Velours bronze, voile bleu canard »**
- Pièces : manteau en laine bouclée beige, blouse smockée bleu canard (voile lurex), le même pantalon, sneakers moumoute, sac Kira olive, boucles cabochon camel.
- Intention : deux zones, avec une masse brune texturée en bas et la lumière du voile en haut. Relation par le contraste mat / brillant et par l'écho des textures.
- Façon de porter : blouse rentrée, ou laissée bouffer sur la taille smockée ; manteau ouvert.

## D3 — Étrange mais portable

**A — « Sweat de sport, jupe de bal »**
- Pièces : hoodie gris oversize à manches ballon, jupe midi en tulle aquarelle, baskets On Cloud, sac Kira olive, collier de grosses perles.
- Intention : une seule idée étrange (molleton contre tulle) ; baskets pour la portabilité ; perles pour le décalage ; le sac reprend le vert de la jupe.

**B — « La chemise de bureau qui a poussé une fourrure »**
- Pièces : débardeur à poils longs vanille **par-dessus** une chemise oxford bleu ciel, pantalon ballon en denim brut, babies zébrées en poils, aucun sac ni accessoire.
- Intention : une étrangeté par inversion des couches (une pièce de soir portée comme un pull d'écolier) ; le poil revient aux pieds ; le ballon reprend la rondeur.
- Façon de porter : chemise boutonnée jusqu'au col ; pans et poignets qui dépassent ; ballon resserré à la cheville.

## Autocritique pendant la génération : ce qui est réellement tracé

Les consignes ne demandaient **pas** de journal des modifications. Les seules traces écrites sont :
- **B, D2** : « Objection : les sneakers sont chargées. Elles restent parce qu'elles prolongent la palette du bas. » La critique a été formulée, mais n'a rien changé.
- **B, D1** : B a signalé une ressemblance avec la tenue existante « Blazer à plumes · Métal et velours noir ». Le contrôle fait aujourd'hui donne au plus **2 pièces principales** en commun avec une tenue existante, sous le seuil de 3.
- **A** : aucune trace de modification.
- Contrôle anti-doublon des 6 tenues : au plus 2 pièces principales partagées avec une tenue existante. Aucune n'est un doublon.

J'ai tenté d'interroger après coup les deux agents sur leurs variantes écartées. **Les deux demandes ont été bloquées par les garde-fous de la plateforme**, qui les ont lues comme des demandes d'accès au raisonnement interne. Je n'ai donc **pas** ces informations, et je ne les reconstruis pas. Pour les 9 demandes suivantes : exiger dans la sortie un champ explicite `modifications_autocritique` (pièce, raison, avant/après).

## Limites qui empêchent de conclure

1. **Évaluateur unique, et c'est une IA.** Aucune note humaine. ChatGPT partage probablement avec moi certains biais (goût pour le « décalage » lisible, pour les associations faciles à verbaliser).
2. **n = 3.** Une préférence 3 sur 3 pour B reste compatible avec le hasard (probabilité 1/8 sous l'hypothèse d'indifférence), sans compter le biais de position.
3. **Biais de position** : B est à droite sur les trois planches. Sur la seule base de cet échantillon, on ne peut pas séparer « préférer B » de « préférer la droite ».
4. **Budgets inégaux** : B a lu environ 65 Ko de méthode et fait 24 actions, contre 13 pour A. Un avantage de B peut venir de l'effort et non de la méthode.
5. **Même modèle de base** pour A, B et pour moi qui ai conçu les deux consignes. La méthode A est une reconstitution.
6. **Vignettes à plat** : ni la silhouette, ni le tombé, ni la façon de porter ne sont évalués. C'est justement ce qu'ajoute B, qui n'a donc pas été jugé sur cet apport.
7. **Le critère le plus factuel penche vers A.** Sur D1, la seule contrainte vérifiable (le confort après une journée de marche) est respectée par A et violée par B. Les notes de goût ne captent pas ce type d'erreur.
8. **Le jugement aveugle de Rita n'est plus possible** sur ces 3 demandes, puisque la correspondance est révélée. Ses avis restent utiles, mais ils ne seront plus aveugles. Ils seront enregistrés comme tels, séparément.

## Ce que le pilote teste réellement (le protocole, pas les méthodes)

- **Ça a marché** : tirage scellé vérifiable, planches sans justification, contexte isolé, données figées.
- **À corriger avant les 9 demandes** :
  - tirer la position **par demande** et vérifier qu'elle est équilibrée (par exemple, imposer que chaque méthode soit à gauche au moins 4 fois sur 9) ;
  - égaliser les budgets, ou les mesurer et les rapporter ;
  - ajouter un contrôle automatique des **contraintes dures** (talons, leggings, doublons) avant le jugement ;
  - journaliser l'autocritique dans la sortie ;
  - fournir une version de la planche avec la façon de porter, jugée **dans un second temps**, après la première impression ;
  - obtenir au moins un jugement humain (Rita) à l'aveugle.

Aucune modification des méthodes n'a été faite à partir de ces résultats. Le moteur en production est inchangé.
