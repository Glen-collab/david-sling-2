// (11-30) for placing secrets.js things: each room's clear floor (solid ground, open above, nothing else near), its ends
startSetup = () => {}; setup.active = false;
const log = m => TEST_ERRORS.push("INFO " + m);
testRun([{ n: 1, fn() { region.crawl = null; } }, { keys: [], n: 10 }, { n: 1, fn() {
  const busy = new Set(), mark = (x, k = 2) => { const c = Math.floor(x / T); for (let i = c - k; i <= c + k; i++) busy.add(i); };
  for (const p of region.props) { const k = KIT[p.n]; if (k && k.w) for (let x = p.x; x < p.x + k.w * (p.s || 1); x += T) mark(x, 0); }
  for (const o of [...region.doors, ...region.relics, ...region.breaks, ...region.beasts, ...region.paths, ...fires, ...region.talkers.map(t => t.p).filter(Boolean)]) if (o && o.x !== undefined) mark(o.x);
  for (const r of REGION.rooms) {
    const free = [];
    for (let c = r.c0 + 2; c < r.c0 + r.w - 2; c++) { let ok = solid[GR] && solid[GR][c] && !busy.has(c); for (let y = GR - 7; y < GR && ok; y++) if (y >= 0 && solid[y][c]) ok = false; free.push(ok ? "." : "x"); }
    const runs = []; let s = -1; free.forEach((v, i) => { if (v === "." && s < 0) s = i; if ((v !== "." || i === free.length - 1) && s >= 0) { const e = v === "." ? i : i - 1; if (e - s >= 5) runs.push((s + 2) + "-" + (e + 2)); s = -1; } });
    log(`${r.id} w${r.w}${r.cave ? " cave" : ""}${r.up ? " up" + r.up : ""} L:${r.left || (r.outL ? "out" : "-")} R:${r.right || (r.outR ? "out" : "-")} free ${runs.join(" ")}`);
  } } }]);
