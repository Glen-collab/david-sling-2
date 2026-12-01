import sys, colorsys
from PIL import Image, ImageFilter
import numpy as np
from scipy import ndimage
# (Glen 12-01) Michal cut from her window clip, for drawing her small in the window: python tools/cut_michal_window.py assets/sprites/michal_window.png assets/rooms/gibeah/kit_tower/tw_michal_cut.png preview.png
src, out, prev = sys.argv[1:4]
im = Image.open(src).convert('RGBA'); N = 24; FW, FH = 330, 476
X0, Y0, X1, Y1 = 92, 92, 246, 384
sheet = Image.new('RGBA', ((X1 - X0) * N, Y1 - Y0))
for f in range(N):
    fr = np.asarray(im.crop((f * FW + X0, Y0, f * FW + X1, Y1))).astype(float) / 255
    r, g, b, a = fr[..., 0], fr[..., 1], fr[..., 2], fr[..., 3]
    mx = np.maximum(np.maximum(r, g), b); mn = np.minimum(np.minimum(r, g), b)
    sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    warm = (r >= g) & (g >= b * 0.95)
    # the lamplit wall behind her: warm, saturated, not bright like her skin
    bgk = warm * np.clip((sat - 0.42) / 0.12, 0, 1) * np.clip((0.86 - mx) / 0.08, 0, 1)
    # the arch's stones: grey-green, at the edges only
    lab, _ = ndimage.label(bgk > 0.5); h0, w0 = r.shape
    border = set(np.unique(np.concatenate([lab[0], lab[:, 0], lab[:, -1], lab[: h0 // 2, 0], lab[:h0 // 2, -1]]))) - {0}
    conn = np.isin(lab, list(border)); conn = ndimage.binary_dilation(conn, iterations=1)
    bgk = bgk * conn
    h, w = r.shape; yy, xx = np.mgrid[0:h, 0:w]
    edge = np.maximum(np.clip(1 - np.minimum(xx, w - 1 - xx) / 14.0, 0, 1), np.clip(1 - (yy - 12) / 18.0, 0, 1))
    corner = np.clip((xx - (w - 48)) / 10.0, 0, 1) * np.clip((40 - yy) / 10.0, 0, 1)
    al = a * (1 - bgk) * (1 - edge) * (1 - corner)
    m = Image.fromarray((al * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2))
    frm = Image.fromarray((fr * 255).astype('uint8')); frm.putalpha(m)
    sheet.paste(frm, (f * (X1 - X0), 0))
sheet.save(out)
pv = Image.new('RGBA', sheet.size, (200, 130, 65, 255)); pv.alpha_composite(sheet)
pv.crop((0, 0, (X1 - X0) * 6, Y1 - Y0)).save(prev)
