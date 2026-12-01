// (11-30) secrets.js: a look at this region's things (two spots each), then the loose stones broken
startSetup = () => {}; setup.active = false;
const log = m => TEST_ERRORS.push("INFO " + m);
const clear = () => { dialog.t = 0; region.script.length = 0; region.wait = 0; if (typeof hb !== "undefined") hb.cine = null; };
const SPOTS = { hebron: [["hebron", 76], ["feast", 26]], adullam: [["under", 112], ["spring", 190]], ziph: [["horesh", 46], ["maon", 46]], carmel: [["camp", 8], ["valley", 40]], jerusalem: [["citadel", 4], ["gorge", 66]], w7: [["field", 36], ["road", 4]] };
const go = ([id, k]) => ({ n: 1, fn() { clear(); region.beasts.length = 0; moveParty((roomById(id).c0 + k) * T, FOOT); david.facing = 1; snapCamera(); } });
const S = SPOTS[REGION.key];
testRun([{ n: 1, fn() { region.crawl = null; } }, { keys: [], n: 20 }, go(S[0]), { keys: [], n: 30 }, { n: 1, fn: clear }, { keys: [], n: 2, snap: true },
  go(S[1]), { keys: [], n: 30 }, { n: 1, fn: clear }, { keys: [], n: 2, snap: true },
  { n: 1, fn() { log("at " + region.room.id + " col " + Math.round(david.x / T - region.room.c0) + " script " + region.script.length + " crawl " + !!region.crawl); const o = sx.loose.find(q => q.room === region.room.id) || sx.loose[0]; if (o) { moveParty(o.x0 - 3 * T, FOOT); snapCamera(); for (let i = 0; i < 3; i++) { o.cool = 0; log("hit " + sxStoneHits({ x: o.x0 + 10, y: o.y0 + 20 }) + " hp " + o.hp + " room " + o.room); } } } },
  { keys: [], n: 40 }, { n: 1, fn: clear }, { keys: [], n: 2, snap: true },
  { n: 1, fn() { region.save.taken = region.save.taken.filter(k => !k.startsWith("sx")); regionWrite(); } }]);
