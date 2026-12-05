"""Glen's mud-brick houses for Zion (12-04: five on green, side by side) keyed and cut apart, each cropped, scaled to the
game and saved with its roof line (px from its top where you'd stand: found from the top of its middle third).

python tools/cut_houses.py <sheet> <scale>  ->  assets/rooms/w4/kit/w4_mudhouse_1..5.png (+ kit.json: w, h, roof)
"""
import json, sys
import numpy as np
from PIL import Image, ImageFilter
OUT = "assets/rooms/w4/kit"
src, K = sys.argv[1], float(sys.argv[2])
x = np.asarray(Image.open(src).convert("RGB")).astype(float); r, g, b = x[..., 0], x[..., 1], x[..., 2]
d = g - np.maximum(r, b)
a = np.clip((110 - d) / 60, 0, 1)
x[..., 1] = g - np.clip(d, 0, None)   # (no green in mud brick: off everywhere)
al = np.asarray(Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)))
cols = (al > 128).sum(0) > 3
runs, on = [], None
for i, c in enumerate(list(cols) + [False]):
    if c and on is None: on = i
    if not c and on is not None:
        if i - on > 60: runs.append((on, i))
        on = None
kit = json.load(open(f"{OUT}/kit.json"))
for n, (x0, x1) in enumerate(runs, 1):
    m = al[:, x0:x1] > 30; ys = np.where(m.any(1))[0]; y0, y1 = ys[0], ys[-1] + 1
    im = Image.fromarray(np.dstack([x[y0:y1, x0:x1].clip(0, 255), al[y0:y1, x0:x1]]).astype(np.uint8))
    w = x1 - x0; mid = al[y0:y1, x0 + w // 3:x1 - w // 3] > 128
    roof = int(np.median(np.argmax(mid, 0)))
    im = im.resize((round(im.width * K), round(im.height * K)), Image.LANCZOS)
    im.save(f"{OUT}/w4_mudhouse_{n}.png", optimize=True)
    kit[f"w4_mudhouse_{n}"] = {"w": im.width, "h": im.height, "roof": round(roof * K)}; print(n, kit[f"w4_mudhouse_{n}"])
json.dump(kit, open(f"{OUT}/kit.json", "w"), indent=1)
