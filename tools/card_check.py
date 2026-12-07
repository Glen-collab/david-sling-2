"""(12-07) David's card: every story moment on each place's list (region.js CARD_BY_KEY, and Gibeah's CARD) is one
the game's code actually sets with regionAdd("taken", ...) (or a world's own add). usage: python tools/card_check.py"""
import glob, os, re
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
code = "".join(open(f, encoding="utf-8").read() for f in glob.glob(os.path.join(root, "game", "*.js")) if not f.endswith("sprites.js"))
src = open(os.path.join(root, "game", "region.js"), encoding="utf-8").read()
ids = re.findall(r'\[\["?([a-z0-9_]+)", "|\], \["([a-z0-9_]+)", "', src[src.index("const CARD = ["):src.index("if (!REGION.card && CARD_BY_KEY")])
ids = sorted({a or b for a, b in ids})
bad = []
for i in ids:
    if re.search(r'(_truth_|_stone_|_pom_|_oil_|_key$|^sx)', i): continue   # (a find: card_all.js checks it's placed)
    if not re.search(r'Add\("(taken", )?"' + i + '"', code) and not re.search(r'"' + i + r'"\)', code.replace(src, "")): bad.append(i)
print(len(ids), "card ids;", "story moments never set:", bad or "none")
