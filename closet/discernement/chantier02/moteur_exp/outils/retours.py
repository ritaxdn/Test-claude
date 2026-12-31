#!/usr/bin/env python3
"""Journal d'apprentissage : retours de Rita sur les propositions du moteur expérimental.

Ajouter un retour :
  python3 retours.py ajout --demande D01 --proposition D01-V --verdict choisie|rejetee|modifiee|portee|adoree --verbatim "..." [--modif "avant>apres"]
Bilan :
  python3 retours.py bilan
Règles : le verbatim est conservé tel quel ; aucune cause n'est inventée ; un seul retour ne change
pas le profil (il faut au moins 2 signaux concordants, cf. MOTEUR_EXP_V0.md §6).
"""
import json, os, sys, argparse, datetime, collections
J = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'journal', 'retours.jsonl')
if __name__ == '__main__':
    a = argparse.ArgumentParser(); s = a.add_subparsers(dest='cmd')
    b = s.add_parser('ajout'); b.add_argument('--demande', required=True); b.add_argument('--proposition', required=True)
    b.add_argument('--verdict', required=True, choices=['choisie', 'rejetee', 'modifiee', 'portee', 'adoree', 'pourrait_porter', 'sans_interet', 'pas_envie_contexte', 'beau_hors_contexte', 'prefere_hors_contexte']); b.add_argument('--verbatim', default=''); b.add_argument('--modif', default='')
    s.add_parser('bilan'); a = a.parse_args()
    if a.cmd == 'ajout':
        e = dict(date=datetime.date.today().isoformat(), demande=a.demande, proposition=a.proposition, verdict=a.verdict, verbatim=a.verbatim, modif=a.modif)
        open(J, 'a').write(json.dumps(e, ensure_ascii=False) + '\n'); print(e)
    else:
        L = [json.loads(l) for l in open(J)] if os.path.exists(J) else []
        props = {(e['demande'], e['proposition']) for e in L}; v = collections.Counter(e['verdict'] for e in L)
        n = len(props) or 1
        print(f"propositions évaluées : {len(props)}")
        for k in ['pas_envie_contexte', 'beau_hors_contexte', 'prefere_hors_contexte', 'adoree', 'portee', 'choisie', 'pourrait_porter', 'modifiee', 'sans_interet', 'rejetee']:
            print(f"  {k:16s} {v[k]:3d}  ({100*v[k]/n:.0f} %)")
        dirs = collections.Counter((e['proposition'].split('-')[-1], e['verdict']) for e in L)
        print('par direction (F familière, V variation, P pari) :', dict(dirs))
