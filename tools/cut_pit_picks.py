# (12-05) Glen's picked pits, as he saved them (his own crops and colors) -> one picture per room, cropped to the pit.
# The game draws each one in three slices (left wall, the back stretched to the hole, right wall): region.js drawPitFull
import os
from PIL import Image
SRC = r"C:\Users\big_g\Desktop\david-sling-2-art\TO_PAINT\pits\gpt"
OUT = os.path.join(os.path.dirname(__file__), "..", "assets", "rooms")
PICKS = {   # his file -> where it goes
    "gibeah cellars a21": "gibeah/kit_cave/pitfull_cellars.png",
    "gibeah deep a12": "gibeah/kit_cave/pitfull_deep.png",
    "keilah_road C6": "w4/kit/pitfull_road.png",
    "keliah_hereth C16": "w4/kit/pitfull_hereth.png",
}
for src, dst in PICKS.items():
    im = Image.open(os.path.join(SRC, src + ".png")).convert("RGBA")
    a = im.split()[3].point(lambda v: 255 if v > 8 else 0)
    im = im.crop(a.getbbox())
    p = os.path.normpath(os.path.join(OUT, dst)); im.save(p, optimize=True); print(p, im.size)
