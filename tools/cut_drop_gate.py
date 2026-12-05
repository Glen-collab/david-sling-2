"""Keilah's gate that comes DOWN (Glen's video, 12-04: the camera never moves, only the door does). Cut into what's behind
David (the far wall and post, the beam), the door, and what's in front of him (the near post and wall), for keilah.js's
k4DropGate. The video's ground slopes toward the camera; the game's is flat: each column is slid up or down so the gate's
foot stands on one level line (a wall seen at an angle from a lower camera, which is what the game has).

python tools/cut_drop_gate.py <first_frame.png (up)> <last_frame.png (down)>  ->  assets/rooms/w4/kit/w4_drop_back|door|front.png
"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
OUT = "assets/rooms/w4/kit"; K = 0.85            # K: the size in the game
# the gate's foot in the video (x, y), for each part
FOOTS = {"back": ([0, 265, 381, 435, 525, 1280], [420, 497, 540, 556, 552, 552]), "door": ([0, 478, 759, 1280], [563, 563, 622, 622]),
         "front": ([0, 742, 860, 905, 1080, 1280], [636, 636, 662, 660, 701, 750])}
BASE = 800                                        # ... which all lands on this row
def key(path):
    x = np.asarray(Image.open(path).convert("RGB")).astype(float)
    r, g, b = x[..., 0], x[..., 1], x[..., 2]; d = g - np.maximum(r, b)
    a = np.clip((95 - d) / 75, 0, 1)
    x[..., 1] = g - np.clip(d, 0, None)
    al = np.asarray(Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8)))
    return np.dstack([x, al.astype(float)])
def level(im, n):
    H, W = im.shape[:2]; o = np.zeros((BASE + 60, W, 4)); gy = np.interp(np.arange(W), *FOOTS[n])
    for c in range(W):
        s = BASE - gy[c]; i = int(np.floor(s)); f = s - i      # (part of a pixel: no steps along the courses)
        for k, w in ((i, 1 - f), (i + 1, f)):
            col = im[:, c].copy(); col[:, :3] *= col[:, 3:] / 255
            y0 = max(0, k); n = min(H - (y0 - k), o.shape[0] - y0); o[y0:y0 + n, c] += col[y0 - k:y0 - k + n] * w
    al = np.maximum(o[..., 3:], 1) / 255; o[..., :3] = o[..., :3] / al
    return o[:BASE]   # (cut straight along the ground)
def night(im):   # the moonlit town's blues (his night stages), the stone still brown where it's bright
    x = im.copy(); L = x[..., :3].mean(-1, keepdims=True)
    x[..., :3] = (x[..., :3] * 0.5 + L * 0.5) * np.array([0.54, 0.76, 1.3])
    return x
def poly(shape, pts):
    m = Image.new("L", (shape[1], shape[0]), 0); ImageDraw.Draw(m).polygon(pts, fill=255)
    return np.asarray(m.filter(ImageFilter.GaussianBlur(0.6))).astype(float) / 255
up, dn = key(sys.argv[1]), key(sys.argv[2])
S = up.shape[:2]
# in the video (frame px): the near post and wall; the door when it's down; the rest is behind
front = poly(S, [(742, 0), (1280, 0), (1280, 704), (742, 704), (742, 600), (757, 545), (757, 130), (742, 95)])
door = poly(S, [(463, 341), (478, 339), (759, 325), (759, 630), (742, 630), (463, 572)])
def part(im, m): o = im.copy(); o[..., 3] *= m; return o
# the door: its foot's near corner is behind the post when it's down; the boards beside it carried on
d_ = part(dn, door * (1 - front)); d_[540:640, 741:760] = d_[540:640, 722:741][:, ::-1]
# behind the door: the far post's inner side, above it from the last frame, under it from the first, its middle (never
# seen in the video) the stretch above again
b_ = part(dn, 1 - front); u_ = part(up, 1 - front); hi, lo = 330, 462
clean = b_[242:hi, 462:530]; mid = np.vstack([clean[::-1], clean])[:lo - hi]
b_[hi:lo, 462:530] = mid; b_[lo:, 462:530] = u_[lo:, 462:530]; b_[hi:, 530:760, 3] = 0; b_[300:lo + 30, 516:530, 3] = 0
# the near wall runs off the bottom of the picture: its rough stones carried on down (mirrored)
f_ = np.vstack([part(dn, front), part(dn, front)[-2:-56:-1]])
f_[704:, :1082, 3] = 0
kit = json.load(open(f"{OUT}/kit.json"))
for n, p in (("back", b_), ("door", d_), ("front", f_)):
    o = night(level(p, n)).clip(0, 255).astype(np.uint8); im = Image.fromarray(o)
    im = im.resize((round(im.width * K), round(im.height * K)), Image.LANCZOS)
    im.save(f"{OUT}/w4_drop_{n}.png", optimize=True); kit["w4_drop_" + n] = {"w": im.width, "h": im.height}; print(n, im.size, im.getbbox())
json.dump(kit, open(f"{OUT}/kit.json", "w"), indent=1)
