# (12-06) Reference pictures for Glen's Grok film reels (TO_PAINT/FILM_REELS.md): one clean frame of each person, from
# their game sprite, on white, so the films match the people in the game. One folder and one labeled sheet per film.
import json, os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SPR = os.path.join(ROOT, "assets", "sprites"); ITEMS = os.path.join(ROOT, "assets", "items")
OUT = r"C:\Users\big_g\Desktop\david-sling-2-art\TO_PAINT\film_refs"
FILMS = {   # film -> [(label, sprite or item:name, frame or None for the middle)]
    "00_opening": [("David", "david_idle", 0), ("King Saul, with his spear", "saul_walk", 0), ("Jonathan", "jonathan_idle", None), ("a singing woman", "villager_woman_stand", None), ("a singing girl", "villager_braidgirl_stand", None), ("David with his harp", "david_sit_harp", None)],
    "01_gibeah": [("David", "david_idle", 0), ("Michal", "michal_idle", None)],
    "02_ramah": [("David", "david_idle", 0), ("Samuel", "samuel_stand", None)],
    "03_nob_gath": [("David", "david_idle", 0), ("Ahimelech the priest", "ahimelech_idle", None), ("Gath's gate guard", "gath_guard_idle", None), ("Achish, king of Gath", "achish_idle", None)],
    "04_adullam": [("David", "david_idle", 0), ("Abishai", "abishai_idle", None), ("Asahel", "asahel_idle", None), ("one of the men", "soldier_talk", 0), ("one of the men", "soldier3_go", 0)],
    "05_keilah": [("David", "david_idle", 0), ("Abishai", "abishai_idle", None), ("Asahel", "asahel_idle", None), ("Philistine raider", "gath_elite_idle", None)],
    "06_ziph": [("David", "david_idle", 0), ("Abishai", "abishai_idle", None), ("King Saul, with his spear", "saul_walk", 0), ("Saul's soldier", "saul_soldier_walk", 0)],
    "07_engedi": [("David", "david_idle", 0), ("Abishai", "abishai_idle", None), ("one of the men", "soldier_talk", 0)],
    "08_carmel": [("Nabal", "nabal_stand", None), ("Abigail", "abigail_idle", None), ("a shearer", "shearer", None)],
    "09_hachilah": [("King Saul asleep", "saul_sleep", None), ("Abner asleep", "item:w7_abner_sleep", None), ("Saul's soldier", "saul_soldier_walk", 0), ("Saul's spear", "item:saul_spear", None), ("Saul's water jar", "item:saul_jar", None), ("David", "david_idle", 0)],
    "10_ziklag": [("David", "david_idle", 0), ("Abishai", "abishai_idle", None), ("Asahel", "asahel_idle", None), ("Abiathar the priest", "abiathar_stand", None), ("one of the men", "soldier3_go", 0)],
    "11_hebron": [("David", "david_idle", 0), ("the elder with the horn of oil", "elder_anoint_idle", None), ("an elder", "elder_staff_idle", None), ("a man of Judah", "tribe_judah_stand", None), ("Joab", "joab_idle", 0)],
    "12_jerusalem": [("Jebusite guard", "jeb_laugh", 4), ("David", "david_idle", 0), ("Joab", "joab_idle", 0), ("Abishai", "abishai_idle", None)],
    "13_rephaim": [("David", "david_idle", 0), ("Philistine soldier", "gath_elite_idle", None), ("Abishai", "abishai_idle", None), ("Benaiah", "benaiah_idle", None), ("Joab", "joab_idle", 0), ("Abiathar", "abiathar_stand", None)],
}
def still(src, f):
    if src.startswith("item:"):
        im = Image.open(os.path.join(ITEMS, src[5:] + ".png")).convert("RGBA")
    else:
        j = json.load(open(os.path.join(SPR, src + ".json"))); n = j["frames"]; f = n // 2 if f is None else min(f, n - 1)
        p = os.path.join(SPR, src + ".png"); p = p if os.path.exists(p) else p[:-4] + ".webp"
        im = Image.open(p).convert("RGBA").crop((f * j["frame_w"], 0, (f + 1) * j["frame_w"], j["frame_h"]))
    return im.crop(im.split()[3].point(lambda v: 255 if v > 20 else 0).getbbox())
def on_white(im, pad=30):
    bg = Image.new("RGB", (im.width + 2 * pad, im.height + 2 * pad), "white"); bg.paste(im, (pad, pad), im); return bg
font = ImageFont.truetype("arial.ttf", 20)
for film, people in FILMS.items():
    d = os.path.join(OUT, film); os.makedirs(d, exist_ok=True)
    pics = []
    for i, (label, src, f) in enumerate(people):
        pic = on_white(still(src, f)); pic.save(os.path.join(d, f"{i + 1}_{label.replace(' ', '_').replace(',', '')}.png")); pics.append((label, pic))
    h = max(p.height for _, p in pics) + 40; w = sum(p.width for _, p in pics) + 20 * (len(pics) + 1)
    sheet = Image.new("RGB", (w, h), "white"); g = ImageDraw.Draw(sheet); x = 20
    for label, p in pics: sheet.paste(p, (x, h - 40 - p.height)); g.text((x + p.width // 2, h - 22), label, fill="black", font=font, anchor="mm"); x += p.width + 20
    sheet.save(os.path.join(OUT, film + "_ALL.png")); print(film, len(pics), sheet.size)
