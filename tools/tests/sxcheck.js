// (11-30) secrets.js's table: everything placed in this region, each on floor with air over it
startSetup = () => {}; setup.active = false;
const log = m => TEST_ERRORS.push("INFO " + m);
testRun([{ n: 1, fn() { region.crawl = null; } }, { keys: [], n: 10 }, { n: 1, fn() {
  const bad = [], ok = c => solid[GR] && solid[GR][c] && !(solid[GR - 1] && solid[GR - 1][c]);
  const mine = region.relics.filter(f => f.id.startsWith("sx"));
  for (const f of mine) if (!ok(f.c) && !f.need) bad.push(f.id);
  for (const q of sx.quivers) { const c = Math.floor(q.x / T); if (!ok(c)) bad.push("arrows@" + (c - roomAt(q.x).c0) + " " + roomAt(q.x).id); }
  for (const o of sx.loose) if (!(solid[GR] && solid[GR][o.c])) bad.push(o.id);
  for (const o of sx.cuts) for (let k = 0; k < o.w; k++) if (!(solid[GR] && solid[GR][o.c + k])) { bad.push(o.id + " floor@" + k); break; }
  log(`${REGION.key}: finds ${mine.length} (food ${mine.filter(f => f.kind === "food").length}, truths ${mine.filter(f => f.kind === "truth").length}, poms ${mine.filter(f => f.kind === "pomegranate").length}) arrows ${sx.quivers.length} loose ${sx.loose.length} cuts ${sx.cuts.length} | bad: ${bad.join(", ") || "none"}`);
} }]);
