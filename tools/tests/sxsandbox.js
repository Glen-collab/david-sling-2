// (11-30) secrets.js: food, arrows, loose stones, Goliath's sword at a log, a cracked wall and a thorn hedge (En-Gedi's Wilderness)
startSetup = () => {}; setup.active = false;
const log = m => TEST_ERRORS.push("INFO " + m);
const clear = () => { dialog.t = 0; region.script.length = 0; region.wait = 0; };
const ids = ["sxt_log", "sxt_wall", "sxt_thorn", "sxt_loose", "sxt_fig", "sxt_hid"];
let C0 = 0;
testRun([{ n: 1, fn() { region.crawl = null; } }, { keys: [], n: 30 },
  { n: 1, fn() { clear(); region.save.taken = region.save.taken.filter(k => !ids.includes(k)); region.beasts.length = 0; g5.guards.length = 0; critters.length = 0;
    const r = roomById("wild"); C0 = r.c0;
    rCut("sxt_log", "wild", C0 + 56, "log"); rCut("sxt_thorn", "wild", C0 + 74, "thorn"); rCut("sxt_wall", "wild", C0 + 94, "wall");
    rLoose("sxt_loose", "wild", C0 + 33, GR - 3, 2, 3); rFood("sxt_hid", "fig_cake", C0 + 32, GR - 1, "sxt_loose");
    rFood("sxt_fig", "bread", C0 + 26, GR - 1); rArrows("wild", C0 + 29);
    arrowSet(0); david.hearts = 20; moveParty((C0 + 24) * T, FOOT); david.facing = 1; snapCamera(); } }, { keys: [], n: 20 }, { n: 1, fn: clear }, { keys: [], n: 3, snap: true },
  { keys: ["ArrowRight"], n: 40 }, { n: 1, fn() { clear(); log("ate: hearts " + david.hearts + " arrows " + arrowCount()); } },
  // three stones at the loose stones
  { n: 1, fn() { moveParty((C0 + 28) * T, FOOT); david.facing = 1; snapCamera(); for (let i = 0; i < 3; i++) { const o = sx.loose[0]; o.cool = 0; sxStoneHits({ x: o.x0 + 10, y: o.y0 + 40 }); } log("loose broken " + sx.loose[0].broken); } },
  { keys: [], n: 30 }, { n: 1, fn: clear }, { keys: [], n: 3, snap: true },
  // the log: Up by it
  { n: 1, fn() { clear(); moveParty((C0 + 54) * T, FOOT); david.facing = 1; snapCamera(); } }, { keys: [], n: 10 }, { n: 1, fn: clear }, { keys: [], n: 2, snap: true },
  { keys: ["ArrowUp"], n: 2 }, { keys: [], n: 30 }, { keys: [], n: 2, snap: true }, { keys: [], n: 60 }, { n: 1, fn() { clear(); log("log broken " + sx.cuts[0].broken); } }, { keys: [], n: 2, snap: true },
  { n: 1, fn() { clear(); moveParty((C0 + 72) * T, FOOT); david.facing = 1; snapCamera(); } }, { keys: [], n: 10 }, { n: 1, fn: clear }, { keys: [], n: 2, snap: true },
  { keys: ["ArrowUp"], n: 2 }, { keys: [], n: 90 }, { n: 1, fn() { clear(); log("thorn broken " + sx.cuts[1].broken); } },
  { n: 1, fn() { clear(); moveParty((C0 + 92) * T, FOOT); david.facing = 1; snapCamera(); } }, { keys: [], n: 10 }, { n: 1, fn: clear }, { keys: [], n: 2, snap: true },
  { keys: ["ArrowUp"], n: 2 }, { keys: [], n: 90 }, { n: 1, fn() { clear(); log("wall broken " + sx.cuts[2].broken); } }, { keys: ["ArrowRight"], n: 60 }, { n: 1, fn() { clear(); log("past the wall: col " + Math.round(david.x / T - C0)); } }, { keys: [], n: 2, snap: true },
  { n: 1, fn() { region.save.taken = region.save.taken.filter(k => !ids.includes(k)); regionWrite(); } }]);
