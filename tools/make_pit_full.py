# (Glen 12-01) His full pit (TO_PAINT/pits/"full_pit and options for depth.png", 480 x 177): a left wall, a wide back
# (the far wall of the pit, fading dark), a narrow back, a right wall. Cut into each room's pieces, shaded toward that
# room's ground (the same colors as make_pit_caps.py):
#   <room>_pitw_left.png 242 x 177, <room>_pitw_right.png 243 x 177 (the walls, where rHole puts p_left / p_right)
#   <room>_pitback_n.png, <room>_pitback_w.png (the backs, drawn stretched across the hole: region.js, REGION.pit [3], [4])
# Run: python tools/make_pit_full.py
import os
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
GAME = os.path.dirname(HERE)
ART = os.path.join(os.path.dirname(GAME), "david-sling-2-art", "TO_PAINT", "pits")
SRC = os.path.join(ART, "full_pit and options for depth.png")

# the ground each room's pieces are shaded toward (measured from the game), how far: 0..1
ROOMS = {
    "k4_hereth": ("rooms/w4/kit", (109, 75, 47), 0.7),
    "k4_road": ("rooms/w4/kit", (187, 126, 73), 0.7),
    "k4_escape": ("rooms/w4/kit", (96, 72, 57), 0.7),
    "g_cellars": ("rooms/gibeah/kit_cave", (122, 87, 57), 0.7),
    "g_deep": ("rooms/gibeah/kit_cave", (18, 25, 35), 0.6),
    "g_cisterns": ("rooms/gibeah/kit_cave", (130, 92, 57), 0.7),
}
PIECES = {"left": (0, 84), "back_w": (85, 281), "back_n": (304, 404), "right": (404, 470)}
# the walls in rHole's canvases (drawn at 0.75, the left's right edge 22 px inside the hole, the right's left edge 22 px
#  inside it): INNER px of the canvas past the wall's inner side, so it stands just inside the hole's edge
INNER = 18

src = np.asarray(Image.open(SRC).convert("RGBA")).astype(float)
cut = {k: src[:, a:b].copy() for k, (a, b) in PIECES.items()}
cut["back_n"][:, -2:, 3] = 0   # (its last columns are the right wall's edge)
ref = np.concatenate([c[:90][c[:90, :, 3] > 200][:, :3] for c in cut.values()]).mean(0)   # (the soil, not the backs' dark bottoms)

for room, (kit, ground, k) in ROOMS.items():
    f = 1 + k * (np.array(ground, float) / ref - 1)
    d = os.path.join(GAME, "assets", kit)
    sh = {}
    for n, c in cut.items():
        o = c.copy(); o[..., :3] = np.clip(o[..., :3] * f, 0, 255); sh[n] = Image.fromarray(o.astype(np.uint8))
    L = Image.new("RGBA", (242, 177)); L.paste(sh["left"], (242 - INNER - sh["left"].width, 0)); L.save(os.path.join(d, room + "_pitw_left.png"))
    R = Image.new("RGBA", (243, 177)); R.paste(sh["right"], (INNER, 0)); R.save(os.path.join(d, room + "_pitw_right.png"))
    sh["back_n"].save(os.path.join(d, room + "_pitback_n.png"))
    sh["back_w"].save(os.path.join(d, room + "_pitback_w.png"))
    print(room, f.round(2))
