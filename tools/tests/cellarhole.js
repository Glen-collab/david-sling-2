// (12-01) Glen fell down the hole by the cracked wall in Gibeah's cellars and the game froze in the deep cellar, no David.
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const C = id => roomById(id).c0;
const st = () => `room ${region.room.id} col ${(david.x / T - region.room.c0).toFixed(1)} y ${Math.round(david.y)} state ${david.state} trans ${!!region.trans} deadT ${david.deadT} script ${region.script.length} wait ${region.wait}`;
testRun([{ n: 1, fn() { region.crawl = null; dialog.t = 0; } }, { keys: [], n: 10 },
  { n: 2, fn() { moveParty((C("cellars") + 36) * T, 17 * T); david.facing = 1; snapCamera(); log("cellars: " + st()); } },
  { keys: [], n: 10 }, { keys: ["ArrowRight"], n: 25, fn() { log("walking: " + st()); } },
  ...[1,2,3,4,5,6].map(() => ({ keys: [], n: 15, fn() { log("  " + st()); } })), { keys: [], n: 1, snap: true },
  { keys: [], n: 60, fn() { log("later: " + st()); } }, { keys: [], n: 1, snap: true },
  { n: 2, fn() { moveParty((C("deep") + 25) * T, 17 * T); david.facing = 1; snapCamera(); } }, { keys: ["ArrowRight"], n: 12 }, { keys: [], n: 8, snap: true, fn() { log("on the crumble: " + st() + " crumble " + region.crumbles.map(k => k.state).join(",")); } },
  { keys: [], n: 40, snap: true, fn() { log("fell: " + st() + " crumble " + region.crumbles.map(k => k.state).join(",")); } }]);
