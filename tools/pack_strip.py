"""Re-pack a strip Glen edited by hand (N frames side by side, any widths) into a game sprite sheet: equal cells, each
frame's feet on the bottom line and its feet's middle on one anchor, so the frames don't jump.

usage: python tools/pack_strip.py <strip.png> <assets/sprites/name> --frames N [--mirror] [--scale K] [--ms 120]
  --scale  resize first (his strip was shrunk: give the factor back to the 240 px standard)
Writes <name>.png and <name>.json (vid2sprite's json), for tools/make_manifest.py.
"""
import argparse, json
import numpy as np
from PIL import Image

ap = argparse.ArgumentParser()
ap.add_argument("strip"); ap.add_argument("out")
ap.add_argument("--frames", type=int, required=True); ap.add_argument("--mirror", action="store_true")
ap.add_argument("--scale", type=float, default=1.0); ap.add_argument("--ms", type=int, default=120)
ap.add_argument("--loop", action="store_true")
a = ap.parse_args()

im = Image.open(a.strip).convert("RGBA")
if a.scale != 1: im = im.resize((round(im.width * a.scale), round(im.height * a.scale)), Image.LANCZOS)
A = np.array(im)[:, :, 3] > 24
cw = im.width / a.frames
cells = []
for i in range(a.frames):
    x0, x1 = round(i * cw), round((i + 1) * cw)
    c = im.crop((x0, 0, x1, im.height)); m = A[:, x0:x1]
    rows = np.where(m.any(1))[0]; bot = rows.max()
    feet = m[max(0, bot - int(0.08 * im.height)):bot + 1]   # (the feet: the bottom 8%)
    fx = int(np.where(feet.any(0))[0].mean())
    cols = np.where(m.any(0))[0]
    cells.append((c, fx, bot, cols.min(), cols.max(), rows.min()))
L = max(fx - l for _, fx, _, l, _, _ in cells) + 4; R = max(r - fx for _, fx, _, _, r, _ in cells) + 4
top = min(t - b for _, _, b, _, _, t in cells) - 4   # (negative: the tallest above the feet)
fw, fh = int(L + R + 1), int(-top + 3); L = int(L)
sheet = Image.new("RGBA", (fw * a.frames, fh))
for i, (c, fx, bot, *_ ) in enumerate(cells):
    fr = Image.new("RGBA", (fw, fh)); fr.paste(c, (L - fx, fh - 3 - bot), c)
    if a.mirror: fr = fr.transpose(Image.FLIP_LEFT_RIGHT)
    sheet.paste(fr, (i * fw, 0))
ax = (fw - 1 - L) if a.mirror else L
sheet.save(a.out + ".png")
json.dump({"frames": a.frames, "frame_w": fw, "frame_h": fh, "ms_per_frame": a.ms, "loop": a.loop, "align": "feet",
           "anchor_x": ax, "anchor_y": fh - 3, "source": a.strip.replace("\\", "/").split("/")[-1]}, open(a.out + ".json", "w"), indent=2)
print(f"{a.frames} frames of {fw}x{fh} -> {a.out}.png")
