"""Generuje ikony aplikacji (tarcza z ptaszkiem). Uruchamiane tylko przez autora."""
from PIL import Image, ImageDraw
import os, sys
OUT = os.path.join(os.path.dirname(__file__), '..', 'site', 'icons')
os.makedirs(OUT, exist_ok=True)
BG = (11, 18, 32); C1 = (56, 189, 248); C2 = (34, 197, 94)

def shield(size, pad, rounded=True):
    S = size * 4
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if rounded:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * .22), fill=BG)
    else:
        d.rectangle([0, 0, S, S], fill=BG)
    p = S * pad
    w = S - 2 * p
    top = p; left = p; right = S - p; bottom = S - p
    pts = [(S/2, top), (right, top + w*.16), (right, top + w*.52)]
    # tarcza – wielokąt z krzywą
    import math
    poly = [(S/2, top), (right, top + w*.15), (right - w*.02, top + w*.55)]
    for i in range(0, 21):
        t = i / 20
        x = (right - w*.02) * (1-t)**2 + (S/2 + w*.25) * 2*(1-t)*t + S/2 * t**2
        y = (top + w*.55) * (1-t)**2 + (top + w*.85) * 2*(1-t)*t + bottom * t**2
        poly.append((x, y))
    for i in range(1, 21):
        t = i / 20
        x = S/2 * (1-t)**2 + (S/2 - w*.25) * 2*(1-t)*t + (left + w*.02) * t**2
        y = bottom * (1-t)**2 + (top + w*.85) * 2*(1-t)*t + (top + w*.55) * t**2
        poly.append((x, y))
    poly += [(left, top + w*.15)]
    d.polygon(poly, fill=C1)
    # ptaszek
    lw = int(w * .09)
    d.line([(S/2 - w*.2, top + w*.5), (S/2 - w*.05, top + w*.65), (S/2 + w*.22, top + w*.33)], fill=BG, width=lw, joint='curve')
    for (x, y) in [(S/2 - w*.2, top + w*.5), (S/2 + w*.22, top + w*.33)]:
        d.ellipse([x - lw/2, y - lw/2, x + lw/2, y + lw/2], fill=BG)
    return im.resize((size, size), Image.LANCZOS)

shield(192, .17).save(os.path.join(OUT, 'icon-192.png'))
shield(512, .17).save(os.path.join(OUT, 'icon-512.png'))
shield(512, .26, rounded=False).save(os.path.join(OUT, 'maskable-512.png'))
a = shield(180, .17, rounded=False).convert('RGB'); a.save(os.path.join(OUT, 'apple-touch-icon.png'))
print('ok')
