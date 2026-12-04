"""Glen's Rephaim trees and grass (key_jerusalem.py): the purple the green screen's keying left along their tops, taken off
(less see-through purple, and no more red or blue than a leaf has).   py tools/clean_rephaim.py   (run again after key_jerusalem.py)"""
import os
import numpy as np
from PIL import Image
from scipy import ndimage
D = os.path.join(os.path.dirname(__file__), "..", "assets", "rooms", "w8", "jerusalem", "rephaim")
for nm in ("mid", "near"):
    f = os.path.join(D, nm + ".png"); a = np.asarray(Image.open(f).convert("RGBA")).astype(np.float32).copy()
    r, g, b, al = (a[..., i] for i in range(4))
    edge = al < 250; m = np.clip((np.minimum(r, b) - g) / 60, 0, 1)
    al[m > 0] *= (1 - m)[m > 0]
    hit = (m > 0) | edge
    r[hit] = np.minimum(r, g * 1.08)[hit]; b[hit] = np.minimum(b, g * 0.95)[hit]
    al[al < 14] = 0
    lab, n = ndimage.label(al > 0)   # (and the loose specks over the treetops)
    if n > 1: sz = ndimage.sum(al > 0, lab, range(1, n + 1)); al[(lab > 0) & (lab != 1 + int(np.argmax(sz)))] = 0
    Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(f, optimize=True); print(nm, a.shape)
