// (11-30) secrets.js: Goliath's sword's swing at a cracked wall, frame by frame; then walking through it
startSetup = () => {}; setup.active = false;
const log = m => TEST_ERRORS.push("INFO " + m);
const clear = () => { dialog.t = 0; region.script.length = 0; region.wait = 0; };
let C0 = 0;
testRun([{ n: 1, fn() { region.crawl = null; } }, { keys: [], n: 30 },
  { n: 1, fn() { clear(); region.save.taken = region.save.taken.filter(k => k !== "sxt_wall"); region.beasts.length = 0; g5.guards.length = 0; critters.length = 0;
    C0 = roomById("wild").c0; rCut("sxt_wall", "wild", C0 + 104, "wall"); moveParty((C0 + 102) * T, FOOT); david.facing = 1; snapCamera(); } }, { keys: [], n: 20 }, { n: 1, fn: clear }, { keys: [], n: 2, snap: true },
  { keys: ["ArrowUp"], n: 2 }, { keys: [], n: 12 }, { keys: [], n: 1, snap: true }, { keys: [], n: 14 }, { keys: [], n: 1, snap: true }, { keys: [], n: 50 },
  { n: 1, fn() { clear(); log("wall broken " + sx.cuts[0].broken + " smash " + !!sx.smash); } }, { keys: ["ArrowRight"], n: 60 }, { n: 1, fn() { clear(); log("past: col " + Math.round(david.x / T - C0)); } }, { keys: [], n: 2, snap: true },
  { n: 1, fn() { region.save.taken = region.save.taken.filter(k => k !== "sxt_wall"); regionWrite(); } }]);
