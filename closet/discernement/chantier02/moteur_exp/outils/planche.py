#!/usr/bin/env python3
"""Planche visuelle d'une ou plusieurs tenues (candidates côte à côte, ou proposition finale).

Usage : python3 planche.py --cache DOSSIER --tenues tenues.json --out planche.jpg [--titre "..."]
tenues.json : liste de {"id":"F-c1","items":{"jacket":..,"layer":..,"top":..,"dress":..,"bottom":..,"shoes":..,"bag":..,"acc":[..]},"porter":"..."}
Disposition : haut du corps en haut, bas au milieu, chaussures en bas, accessoires en colonne à droite.
Les proportions entre pièces ne sont PAS à l'échelle réelle : les vignettes sont des photos produit.
"""
import json, os, argparse, textwrap
from PIL import Image, ImageDraw, ImageFont
F = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
def font(n):
    try: return ImageFont.truetype(F, n)
    except Exception: return ImageFont.load_default()

def vign(cache, i, s):
    p = os.path.join(cache, 'vignettes', i + '.jpg')
    if not os.path.exists(p):
        im = Image.new('RGB', (s, s), '#eee'); ImageDraw.Draw(im).text((10, s // 2), i[:20], fill='red'); return im
    im = Image.open(p).convert('RGB'); im.thumbnail((s, s)); c = Image.new('RGB', (s, s), 'white'); c.paste(im, ((s - im.width) // 2, (s - im.height) // 2)); return c

def une(cache, M, t, W=520):
    it = t['items']; s = 230
    rangs = [[it.get(k) for k in ('jacket', 'layer', 'top', 'dress') if it.get(k)], [it.get('bottom')] if it.get('bottom') else [], [it.get('shoes')] if it.get('shoes') else []]
    acc = ([it['bag']] if it.get('bag') else []) + list(it.get('acc') or [])
    H = 60 + sum(s + 10 for r in rangs if r) + 200
    P = Image.new('RGB', (W, max(H, 60 + len(acc) * 130)), 'white'); d = ImageDraw.Draw(P)
    d.text((10, 10), t.get('titre', t['id']), fill='black', font=font(22)); y = 50
    for r in rangs:
        if not r: continue
        ss = min(s, (W - 150) // len(r) - 10); x = 10
        for i in r: P.paste(vign(cache, i, ss), (x, y)); x += ss + 10
        y += ss + 10
    ya = 50
    for i in acc: P.paste(vign(cache, i, 120), (W - 130, ya)); ya += 130
    if t.get('porter'):
        for k, ligne in enumerate(textwrap.wrap(t['porter'], 52)[:8]): d.text((10, y + 5 + k * 22), ligne, fill='#333', font=font(17))
    return P

if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('--cache', required=True); a.add_argument('--tenues', required=True); a.add_argument('--out', required=True); a.add_argument('--titre', default='')
    a = a.parse_args(); M = json.load(open(os.path.join(a.cache, 'dressing.json'))); T = json.load(open(a.tenues))
    ps = [une(a.cache, M, t) for t in T]; H = max(p.height for p in ps) + (40 if a.titre else 0)
    P = Image.new('RGB', (sum(p.width for p in ps) + 10 * (len(ps) - 1), H), '#ddd'); x = 0
    if a.titre: ImageDraw.Draw(P).text((10, 8), a.titre, fill='black', font=font(24))
    for p in ps: P.paste(p, (x, H - p.height)); x += p.width + 10
    P.save(a.out, quality=88); print(a.out)
