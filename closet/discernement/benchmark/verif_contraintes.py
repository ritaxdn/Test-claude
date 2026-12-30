#!/usr/bin/env python3
"""Vérification des contraintes explicites d'une tenue, AVANT tout jugement esthétique.

Usage : python3 verif_contraintes.py dressing.json tenues_existantes.json tenue.json [--marche] [--voyage] [--sans-talon]

Chaque contrainte reçoit un statut :
  conforme       : les données établissent que la contrainte est respectée
  non_conforme   : les données établissent qu'elle est violée
  incertain      : les données ne permettent pas de conclure (on ne déclare PAS conforme)
Le confort réel n'est jamais vérifiable ici : il est toujours signalé comme propriété incertaine.
"""
import json, sys, re

CORE = ['jacket', 'layer', 'top', 'dress', 'bottom', 'shoes']
SANS_TALON_CAT = {'Plats', 'Sneakers'}          # catégorie de vendeur : inféré, pas observé
TALON_CAT = {'Talons'}


def talon(item):
    """Retourne (statut, preuve) : 'talon', 'sans_talon' ou 'inconnu'."""
    notes = (item.get('notes') or '').lower()
    name = item.get('name', '').lower()
    if item.get('category') in TALON_CAT or re.search(r'escarpin|slingback|talons?\b', name):
        return 'talon', f"catégorie/nom : {item.get('category')} / {item.get('name')}"
    if re.search(r'talon (bottier|moyen|haut|aiguille|carré|bloc)', notes):
        return 'talon', f"fiche : « {re.search(r'talon[^,.;]*', notes).group(0)} »"
    if re.search(r'sans talon|semelle plate|\bplate?s?\b', notes):
        return 'sans_talon', 'fiche'
    if item.get('category') in SANS_TALON_CAT:
        return 'sans_talon', f"catégorie {item.get('category')} (inféré)"
    return 'inconnu', f"catégorie {item.get('category')}, fiche muette"


def verifier(M, L, tenue, marche=False, voyage=False, sans_talon=False):
    it = tenue['items']
    ids = [x for k in CORE + ['bag'] for x in [it.get(k)] if x] + list(it.get('acc') or [])
    out = []
    manquants = [x for x in ids if x not in M]
    out.append(('pièces existantes', 'non_conforme' if manquants else 'conforme', manquants or ''))
    # chaussures
    if marche or voyage or sans_talon:
        s = it.get('shoes')
        if not s:
            out.append(('sans talon', 'incertain', 'pas de chaussures'))
        else:
            st, preuve = talon(M[s])
            out.append(('sans talon', {'talon': 'non_conforme', 'sans_talon': 'conforme'}.get(st, 'incertain'), preuve))
        out.append(('confort réel', 'incertain', 'non vérifiable sur les données (propriété, pas contrainte)'))
    # leggings
    leg = [x for x in ids if M.get(x, {}).get('category') == 'Leggings']
    out.append(('pas de legging', 'non_conforme' if leg else 'conforme', leg or ''))
    # doublons
    cs = {it[c] for c in CORE if it.get(c)}
    best = max(((len(cs & {o['data']['items'].get(c) for c in CORE}), o['data'].get('name')) for o in L.values()), default=(0, ''))
    out.append(('pas de doublon (≥3 pièces principales)', 'non_conforme' if best[0] >= 3 else 'conforme', f"max {best[0]} avec « {best[1]} »"))
    # denims
    den = [x for x in ids if M.get(x, {}).get('category') in ('Jeans',) or 'jean' in M.get(x, {}).get('name', '').lower() or 'denim' in M.get(x, {}).get('name', '').lower()]
    if len(den) > 1:
        out.append(('denims de délavages différents', 'incertain', f"{len(den)} pièces en denim : {den} — délavage à vérifier à l'œil"))
    return out


if __name__ == '__main__':
    a = [x for x in sys.argv[1:] if not x.startswith('--')]
    M = json.load(open(a[0])); L = json.load(open(a[1])); T = json.load(open(a[2]))
    if isinstance(M, list): M = {d['id']: d for d in M}
    if isinstance(L, list): L = {str(i): (o if 'data' in o else {'data': o}) for i, o in enumerate(L)}
    T = T if isinstance(T, list) else [T]
    for t in T:
        print('==', t.get('demande', ''), t.get('name', ''))
        for c, s, p in verifier(M, L, t, '--marche' in sys.argv, '--voyage' in sys.argv, '--sans-talon' in sys.argv):
            print(f'  [{s}] {c} {p}')
