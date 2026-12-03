# (12-03) Mock-ups of Glen's GPT pit pictures in the real holes: tools/tests/pitmock.js shoots each room's first hole
# bare and logs where it is; this pastes a pit into it, three slices (left wall, the back stretched, right wall), as the
# game would draw it for any hole width.
# python tools/pit_mockups.py <shots dir> <log file> <out.png> "<world key>:A01,B05,..." [...]
import re, sys
from PIL import Image, ImageDraw, ImageFont

CUT = r"C:\Users\big_g\Desktop\david-sling-2-art\TO_PAINT\pits\gpt\cut"
WALL = 0.27      # each wall's share of the picture's width
DEPTH = 128      # px the pit is drawn tall (the ground line to the screen's foot is about 108)
LIP = 8          # px above the ground line its rim starts
INSIDE = 12      # px each wall's inner side stands inside the hole

def pit_into(shot, name, x0, x1, gy):
    p = Image.open(f"{CUT}/{name}.png").convert("RGBA")
    bb = p.getbbox(); p = p.crop(bb)
    s = DEPTH / p.height
    wl = int(p.width * WALL)
    L, M, R = p.crop((0, 0, wl, p.height)), p.crop((wl, 0, p.width - wl, p.height)), p.crop((p.width - wl, 0, p.width, p.height))
    ww = max(1, int(wl * s)); hh = DEPTH
    L = L.resize((ww, hh)); R = R.resize((ww, hh))
    mid_w = max(1, (x1 - INSIDE) - (x0 + INSIDE))
    M = M.resize((mid_w, hh))
    top = gy - LIP
    shot.paste(M, (x0 + INSIDE, top), M)
    shot.paste(L, (x0 + INSIDE - ww, top), L)
    shot.paste(R, (x1 - INSIDE, top), R)

def main():
    shots, logf, out = sys.argv[1:4]
    want = {}
    for a in sys.argv[4:]:
        k, v = a.split(":"); want[k] = v.split(",")
    holes = []   # (key, room, x0, x1, gr - camY)
    cur = None; idx = {}
    for line in open(logf, encoding="utf-8", errors="ignore"):
        m = re.search(r"hole (\S+) (\S+) x0 (-?\d+) x1 (-?\d+) gr (\d+) camY (-?\d+) w (\d+)", line)
        if m:
            k, room, x0, x1, gr, cy, w = m.group(1), m.group(2), *map(int, m.groups()[2:])
            idx[k] = idx.get(k, 0) + 1
            if w > 12 or x0 < 0 or x1 > 1280 or room in SKIP: continue   # (the huge gaps, off screen, water)
            holes.append((k, room, x0, x1, gr - cy, idx[k]))
    stage = {}   # world key -> stage number, from the shots' file names in order
    rows = []
    f = ImageFont.truetype("arialbd.ttf", 18)
    for k, room, x0, x1, gy, i in holes:
        if k not in want: continue
        src = shots_for(shots, k, i)
        if not src: continue
        base = Image.open(src).convert("RGBA")
        cx = (x0 + x1) // 2; box = (max(0, cx - 260), max(0, gy - 150), max(0, cx - 260) + 520, max(0, gy - 150) + 270)
        row = [label(base.crop(box), f"{k} {room}: now (bare hole)", f)]
        for n in want[k]:
            im = base.copy(); pit_into(im, n, x0, x1, gy); row.append(label(im.crop(box), f"{n}", f))
        rows.append(row)
    if not rows: print("nothing"); return
    cw, ch = 520, 270; cols = max(len(r) for r in rows)
    sheet = Image.new("RGB", (cw * cols, ch * len(rows)), (20, 20, 20))
    for y, r in enumerate(rows):
        for x, c in enumerate(r): sheet.paste(c, (x * cw, y * ch))
    sheet.save(out); print(out, sheet.size)

SKIP = {"besor"}
KEY2STAGE = {"gibeah": 5, "ramah": 6, "nobgath": 7, "adullam": 8, "keilah": 9, "ziph": 10, "engedi": 11, "carmel": 12, "w7": 13, "hebron": 14, "jerusalem": 15}
def shots_for(d, k, i):   # (each world's holes in the order shot: <dir>/w<stage>_<n>.png)
    import os
    p = f"{d}/w{KEY2STAGE.get(k, 0)}_{i}.png"
    return p if os.path.exists(p) else None

def label(im, t, f):
    im = im.convert("RGB"); d = ImageDraw.Draw(im); d.rectangle((0, 0, 8 + 11 * len(t), 26), fill=(0, 0, 0)); d.text((5, 3), t, fill="white", font=f); return im

if __name__ == "__main__":
    main()
