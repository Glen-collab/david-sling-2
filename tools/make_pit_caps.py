# (Glen 12-01) His one pit "end cap" (TO_PAINT/pits/right_pit.png: straight down, not angled), made into each room's
# pit edges: the right one as he painted it, the left one flipped, each shaded toward that room's ground color.
# Run: python tools/make_pit_caps.py   (writes assets/rooms/w4/kit/k4_*_pit_*.png, assets/rooms/gibeah/kit_cave/g_*_pit_*.png)
import os
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
GAME = os.path.dirname(HERE)
ART = os.path.join(os.path.dirname(GAME), "david-sling-2-art", "TO_PAINT", "pits")
SRC = os.path.join(ART, "right_pit.png")

# room -> (kit folder, the screenshot's ground band x ranges to sample (or the ground color itself), how far toward that ground's color: 0..1)
ROOMS = {
    "k4_hereth": ("rooms/w4/kit", [(0, 1280)], 0.7),
    "k4_road": ("rooms/w4/kit", [(0, 1280)], 0.7),
    "k4_escape": ("rooms/w4/kit", [(0, 300), (980, 1280)], 0.7),
    "g_cellars": ("rooms/gibeah/kit_cave", [(0, 1280)], 0.7),
    "g_deep": ("rooms/gibeah/kit_cave", (18, 25, 35), 0.6),   # (its dark wet stone floor, measured in the game: the old screenshot had a sandy patch)
    "g_cisterns": ("rooms/gibeah/kit_cave", [(0, 1280)], 0.7),
}
# placed by region.js rHole at scale 0.75: the right edge's picture starts 22 px inside the hole, the left's ends 22 px
#  inside it. INNER: where the cap's inner side sits in the picture (px), so it overlaps the hole a little
INNER = 16
LEFT_W = 242

cap = np.asarray(Image.open(SRC).convert("RGBA")).astype(float)
a = cap[..., 3]
x0 = int(np.argmax(a.max(0) > 0))
cap = np.roll(cap, INNER - x0, axis=1)   # (the cap's inner side at INNER; the right side of the picture is empty)
m = cap[..., 3] > 200
cap_mean = cap[m][:, :3].mean(0)

for room, (kit, xs, k) in ROOMS.items():
    if isinstance(xs[0], tuple):
        shot = np.asarray(Image.open(os.path.join(ART, room + "_SCREENSHOT.png")).convert("RGB")).astype(float)[630:715]
        band = np.concatenate([shot[:, a0:a1].reshape(-1, 3) for a0, a1 in xs])
        ground = band[band.mean(1) > 45].mean(0)
    else:
        ground = np.array(xs, float)
    f = 1 + k * (ground / cap_mean - 1)   # (per channel, part way to the ground's color)
    out = cap.copy()
    out[..., :3] = np.clip(out[..., :3] * f, 0, 255)
    right = Image.fromarray(out.astype(np.uint8))
    left = right.transpose(Image.FLIP_LEFT_RIGHT).crop((right.width - LEFT_W, 0, right.width, right.height))
    d = os.path.join(GAME, "assets", kit)
    right.save(os.path.join(d, room + "_pit_right.png"))
    left.save(os.path.join(d, room + "_pit_left.png"))
    print(room, "ground", ground.round(), "x", f.round(2))
