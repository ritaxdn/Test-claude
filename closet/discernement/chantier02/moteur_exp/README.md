# Moteur expérimental (chantier 02)
- `MOTEUR_EXP_V0.md` : l'architecture et la procédure.
- `profil_pondere.json` : les préférences pondérées.
- `references/` : les 20 captures Pinterest et l'index des 69 épingles (`references.json`).
- `outils/` :
  - `sync_dressing.py` : copie le dressing et les tenues depuis la base ;
  - `refs.py` : retrouve les références et en fait une planche ;
  - `planche.py` : planche des tenues ;
  - `retours.py` : apprentissage.

  Les contraintes sont vérifiées par `../../benchmark/verif_contraintes.py`.
- `journal/generation.jsonl` : candidates, mécanismes, défauts, scores et choix, notés pendant l'exécution.
- `journal/retours.jsonl` : retours de Rita, en verbatim.
- `vignettes_extra/` : photos de pièces qui n'ont pas de miniature dans la base.
