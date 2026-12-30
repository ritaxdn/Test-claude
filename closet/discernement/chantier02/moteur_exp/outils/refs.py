#!/usr/bin/env python3
"""Retrouve les références Pinterest pertinentes et produit une planche de leurs vignettes.

Usage : python3 refs.py "mot1,mot2,..." [--registre jour|soiree|...] [--max 6] [--out planche.jpg]
Score = nombre de mots trouvés dans desc/mécanismes/palette/pièces/registre ;
bonus +2 si Rita a répondu BP, +1 si B (elle la trouve belle mais ne la porterait pas : à n'utiliser
que pour la direction Pari créatif, ou comme mécanisme, jamais comme tenue de jour par défaut).
"""
import json, os, sys, argparse
from PIL import Image, ImageDraw, ImageFont
D = os.path.dirname(os.path.abspath(__file__)); BASE = os.path.join(D, '..', 'references')

def charger(): return json.load(open(os.path.join(BASE, 'references.json')))

def texte(r): return ' '.join([r['desc'], r['registre'], *r['mecanismes'], *r['palette'], *r['pieces']]).lower()

def chercher(mots, registre=None, n=6):
    out = []
    for r in charger():
        if registre and not r['registre'].startswith(registre): continue
        s = sum(1 for m in mots if m and m.lower() in texte(r))
        if s == 0: continue
        s += {'BP': 2, 'B': 1}.get(r.get('reponse_rita'), 0)
        out.append((s, r))
    out.sort(key=lambda x: -x[0]); return [r for _, r in out[:n]]

def crop(r):
    im = Image.open(os.path.join(BASE, 'captures', r['cap'] + '.jpg')).convert('RGB')
    return im.crop(tuple(r['box']))

def planche(refs, out, h=420):
    ims = [crop(r) for r in refs]
    ims = [i.resize((int(i.width * h / i.height), h)) for i in ims]
    W = sum(i.width for i in ims) + 10 * (len(ims) + 1)
    P = Image.new('RGB', (W, h + 40), 'white'); x = 10; dr = ImageDraw.Draw(P)
    try: f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 18)
    except Exception: f = None
    for r, i in zip(refs, ims):
        P.paste(i, (x, 30)); dr.text((x, 5), f"{r['id']} {r.get('reponse_rita') or ''}", fill='black', font=f); x += i.width + 10
    P.save(out, quality=85); return out

if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('mots'); a.add_argument('--registre'); a.add_argument('--max', type=int, default=6); a.add_argument('--out', default='refs_planche.jpg')
    a = a.parse_args(); rs = chercher(a.mots.split(','), a.registre, a.max)
    for r in rs: print(r['id'], r.get('reponse_rita') or '-', '|', r['desc'], '|', '; '.join(r['mecanismes']))
    if rs: print(planche(rs, a.out))
