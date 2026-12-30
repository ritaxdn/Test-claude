# Données physiques déduites — `pieces_phys.json`

Version : V1 · Date : 30 décembre 2026 · Fichier du dépôt uniquement : **l'application n'est pas modifiée**.

## Contenu

- 173 pièces : tout sauf les sacs et les accessoires, qui n'ont presque pas besoin de données physiques pour la silhouette.
- Attributs : longueur, coupe, position de la taille (pour les bas), matière, épaisseur, structure, tombé, mouvement, taille portée.
- Pour chaque attribut :
  - `valeur` : `null` si inconnue ;
  - `provenance` ;
  - `confiance` : faible / moyenne / élevée ;
  - `statut` : observé / déclaré / inféré / inconnu ;
  - `alternatives` : autres hypothèses ;
  - `verification_humaine` : vérification nécessaire ou non.
- `usages_dans_tenues` et `priorite` : servent à ordonner les questions.

## État au 30/12/2026

| Statut | Nombre d'attributs |
|---|---|
| Inconnu | 1 165 |
| Inféré (depuis le nom ou les notes) | 242 |
| Déclaré par Rita | 3 |
| Observé | 0 |

C'est volontairement pauvre. **Rien n'est déduit d'une vignette** pour la longueur réelle, la composition textile exacte, le tombé ou le mouvement. Les inférences viennent des **mots du nom** (« large », « courte », « satin »), avec une confiance au mieux moyenne. Par exemple, « satin » donne *surface satinée, fibre inconnue*, et non *soie*.

## Règles d'usage

1. Une valeur **inférée** reste inférée dans toute utilisation : dans une note de tenue, elle s'écrit comme une estimation (« probablement »).
2. Une valeur **inconnue** n'est jamais remplacée par une valeur par défaut. Si une décision en dépend, je propose deux options ou je pose la question.
3. Une réponse de Rita fait passer l'attribut au statut **déclaré**. Une photo portée le fait passer au statut **observé**.
4. Le fichier est régénéré par un script à partir de la base. Les valeurs déclarées et observées sont reportées à la main et ne sont jamais écrasées.

## Priorité d'enrichissement

Score = fréquence d'usage + caractère structurant de la pièce (vestes, manteaux, bas, robes) + nombre d'inconnues qui comptent pour les superpositions.

## Questions prioritaires pour Rita (impact le plus fort d'abord)

Une ou deux à la fois, au fil des conversations :

1. **Jeans larges brut foncé et bleu clair** (60 tenues à eux deux) : avec des chaussures plates, ils touchent le sol, cassent sur la chaussure ou s'arrêtent à la cheville ? Taille haute ou naturelle ?
2. **Bottes à franges en daim** (34 tenues) : jusqu'où monte la tige (mi-mollet, genou) ? Les franges restent-elles visibles sous un jean large ?
3. **Blazer oversize en faux cuir noir** (28 tenues) : il s'arrête à la hanche, à mi-fesse ou à mi-cuisse ? Les épaules sont-elles structurées ou tombantes ?
4. **Pantalon large en satin camel** (23 tenues) : avec des babies, il traîne ? Il tombe de façon fluide ou il est plutôt tenu ?
5. **Trench en cuir cognac** (14 tenues) : longueur ? Le cuir est-il rigide ou souple ? Peut-on porter une maille épaisse dessous ?
6. **Veste Napoléon en velours** (13 tenues) : longueur, et passe-t-elle sous un manteau ?
7. **Kimonos cognac et jaune** : longueur sur toi, et poids : léger comme une chemise ou lourd comme un manteau ?
8. **Manteau long croisé gris** : il s'arrête au genou ou à mi-mollet ? C'est ce qui décide quelles jupes dépassent.
9. **Hoodies oversize** : c'est ta taille normale avec une coupe oversize, ou une taille plus grande ?
