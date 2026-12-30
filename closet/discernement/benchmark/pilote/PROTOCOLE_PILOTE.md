# Pilote — 3 demandes, comparaison à l'aveugle

Date : 30 décembre 2026 · Statut : **exploratoire**. Il sert à tester le protocole, pas à désigner une méthode gagnante.

## Demandes retenues (3 sur les 12 du benchmark prospectif)

| Pilote | Demande prospective | Type de difficulté |
|---|---|---|
| D1 | P05 · Dîner au restaurant après une journée de marche (chaussures confortables) | Quotidienne, avec contrainte d'usage |
| D2 | P01 · Pantalon large en velours bronze, déjeuner du dimanche | Pièce imposée |
| D3 | P12 · Une tenue étrange mais portable | Ambitieuse, expérimentale |

Les 9 autres demandes (P02, P03, P04, P06 à P11) restent **réservées** et n'ont pas été traitées.

## Ce qui a été mis en place pour l'indépendance

| Exigence de Rita | Ce qui a été fait | Limite |
|---|---|---|
| Version historique du moteur | Méthode A : `STYLE-RULES.md` dans sa version d'avant le chantier (git `63fe89f`, sha256 `25fb3e3b…`) et la méthode décrite dans l'audit §1 (pièce → pièces compatibles → compléter → note) | Le « moteur historique » n'a jamais été un prompt écrit : c'était moi, en conversation. La consigne A est une **reconstitution** de cette méthode, rédigée par moi après avoir écrit la nouvelle grammaire |
| Contextes isolés | Deux agents distincts, lancés à **contexte vierge** et en parallèle. L'agent A n'a reçu **aucun** fichier de la grammaire. Chacun avait l'instruction de ne lire que ses fichiers. D'après leurs rapports, ils ont respecté cette restriction | Même modèle de base pour les deux. L'agent A peut porter des tendances générales du modèle proches de la grammaire. La restriction de lecture repose sur la consigne, elle n'est pas techniquement imposée |
| Données figées | Même `dressing_gele.json` pour A et B (sha256 `a0ad0bcc…`, 238 pièces) et même liste des tenues existantes (sha256 `bedc3f1c…`, 385 tenues), lus le 30/12/2026 | — |
| Versions exactes des méthodes | A : STYLE-RULES historique + consigne A. B : STYLE-RULES actuel, constitution V1.2 (`e9e03632…`), grammaire V0.2 (`e9e292eb…`), taxonomie V0.1 (`8e264179…`), `pieces_phys.json` (`9eba9fc3…`). Consignes archivées dans `consignes.md` | — |
| Budgets comparables | Même plafond pour les deux : 3 variantes internes et 12 vignettes au maximum. A a regardé 7 vignettes, B 10 | **Pas strictement comparable** : B a dû lire environ 65 Ko de méthode et a utilisé 24 actions contre 13 pour A |
| Présentation aléatoire | Ordre gauche / droite tiré avec une graine aléatoire, enregistré dans `assignation_scellee.json` (encodé, avec empreinte sha256 pour prouver qu'il n'a pas été modifié) | Je connais le contenu des deux tenues (j'ai lu les rapports des agents). Je n'ai **pas** regardé le tirage |
| Aucune justification avant jugement | Les planches ne montrent que les pièces : ni nom de tenue, ni note, ni manière de porter | B produit une « manière de porter » (un des apports de la nouvelle méthode), qui n'apparaît pas sur la planche. Elle sera révélée après le jugement. Cela désavantage peut-être B |

**Conclusion sur l'indépendance** : l'isolation des contextes est réelle, mais elle reste partielle. Les résultats sont **exploratoires**.

## Ce que Rita fait

Pour chaque planche (`pilote_D1.jpg`, `pilote_D2.jpg`, `pilote_D3.jpg`) :
1. **Premier jugement visuel** : préférence forte à gauche / légère à gauche / les deux / aucune / légère à droite / forte à droite.
2. Pour chaque tenue, trois notes de 1 à 5, ou « je ne sais pas » : appréciation personnelle, pertinence pour la demande, qualité de composition.
3. Ensuite seulement : révélation de la méthode, des notes et des manières de porter.

## Ce qu'on vérifie avec le pilote

- Les planches suffisent-elles pour juger, ou manque-t-il la manière de porter, l'échelle, les longueurs ?
- Les trois notes sont-elles faciles à distinguer pour Rita ?
- La demande D3 est-elle trop ouverte pour être comparée ?
- Faut-il égaliser autrement les budgets (par exemple, donner à A un texte de méthode de même longueur) ?

Toute modification du protocole ou des méthodes après le pilote sera notée ici, datée, **avant** le lancement des 9 autres demandes.

## Registre des modifications

- **30/12/2026, après la génération du pilote et avant tout jugement de Rita** : la grammaire passe de V0.2 à V0.3 (B7 révisé sur la cohérence, module C ajouté) et la constitution de V1.2 à V1.3 (art. 1). Ces changements viennent des corrections demandées par Rita (cohérence) et du plan (module C). Ils ne viennent **pas** des résultats du pilote, qui ne sont pas encore jugés. Le pilote a été produit avec la grammaire **V0.2** (sha256 `e9e292eb…`). Les 9 demandes restantes utiliseront la version en vigueur au moment de leur lancement, qui sera notée ici.
- **30/12/2026, révélation** : tirage ouvert après l'évaluation de ChatGPT (`evaluation_chatgpt.md`, enregistrée séparément). Voir `REVELATION.md`. Aucune méthode modifiée.
