#!/usr/bin/env python3
"""Reconstruit dressing.json, tenues.json et les vignettes à partir des exports JSONL de la base (db_list as_file).

Usage : python3 sync_dressing.py --items f1.txt f2.txt ... --looks g1.txt ... --cache DOSSIER
Les vignettes viennent du champ thumb (base64). Si une pièce n'en a pas, on cherche vignettes_extra/<id>.jpg.
Le moteur de production n'est ni lu ni modifié : on travaille sur une copie.
"""
import json, os, sys, base64, argparse
D = os.path.dirname(os.path.abspath(__file__)); EXTRA = os.path.join(D, '..', 'vignettes_extra')
KEEP = ['name', 'brand', 'category', 'color', 'season', 'tags', 'notes', 'wears', 'favorite', 'lastWorn']

def lire(fichiers):
    out = {}
    for f in fichiers:
        for l in open(f):
            try: o = json.loads(l)
            except Exception: continue
            if 'id' in o and 'data' in o: out[o['id']] = o['data']
    return out

if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('--items', nargs='+', required=True); a.add_argument('--looks', nargs='*', default=[]); a.add_argument('--cache', required=True)
    a = a.parse_args(); os.makedirs(os.path.join(a.cache, 'vignettes'), exist_ok=True)
    items = lire(a.items); manque = []
    for i, d in items.items():
        p = os.path.join(a.cache, 'vignettes', i + '.jpg'); t = d.get('thumb') or ''
        if t.startswith('data:image'):
            open(p, 'wb').write(base64.b64decode(t.split(',', 1)[1]))
        elif os.path.exists(os.path.join(EXTRA, i + '.jpg')):
            open(p, 'wb').write(open(os.path.join(EXTRA, i + '.jpg'), 'rb').read())
        else: manque.append(i)
    json.dump({i: {k: d.get(k) for k in KEEP} for i, d in items.items()}, open(os.path.join(a.cache, 'dressing.json'), 'w'), ensure_ascii=False, indent=0)
    looks = lire(a.looks)
    json.dump({i: {'data': d} for i, d in looks.items()}, open(os.path.join(a.cache, 'tenues.json'), 'w'), ensure_ascii=False)
    print(f"{len(items)} pièces, {len(looks)} tenues, vignettes manquantes : {manque or 'aucune'}")
