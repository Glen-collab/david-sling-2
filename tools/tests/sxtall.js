// (12-01) the tall rooms, as a map: # solid, = a ledge (one-way), * a find (relic), | a climbable face; 1 char a tile,
// every other row (tall), the room's own columns
startSetup = () => {}; setup.active = false;
const log = m => TEST_ERRORS.push("INFO " + m);
const ONLY = (location.hash.split("@")[1] || "").split(",").filter(Boolean);
testRun([{ n: 1, fn() { region.crawl = null; } }, { keys: [], n: 5 }, { n: 1, fn() {
  for (const r of REGION.rooms) { if (!r.up || (ONLY.length && !ONLY.includes(r.id))) continue;
    log(`#### ${r.id} w${r.w} up${r.up}`);
    for (let y = -r.up; y < GR + 1; y += 2) { let s = "";
      for (let x = r.c0; x < r.c0 + r.w; x++) {
        const at = q => (solid[q] || [])[x], ow = q => (oneway[q] || [])[x];
        const rel = region.relics.some(f => Math.floor(f.x / T) === x && Math.abs(f.y / T - y - 1) < 1.5);
        const wall = region.walls.some(w => w.room === r.id && (Math.abs(x * T - w.x0) < T || Math.abs(x * T - w.x1) < T) && y * T >= w.top);
        s += rel ? "*" : wall ? "|" : at(y) || at(y + 1) ? "#" : ow(y) || ow(y + 1) ? "=" : "."; }
      log(String(y).padStart(4) + " " + s); }
  } } }]);
