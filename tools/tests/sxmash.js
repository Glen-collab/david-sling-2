// (12-01) secrets.js: "test your might" at Goliath's sword's: a wall (the long mash) and thorns (the short one),
// lazy (no mashing: how many swings) and hard (mash A and B: gold, one swing)
startSetup = () => {}; setup.active = false; skills.add("heavySword");   // (a fresh save has none: 12-01, Nob gives it)
const log = m => TEST_ERRORS.push("INFO " + m);
const clear = () => { dialog.t = 0; region.script.length = 0; region.wait = 0; };
let C0 = 0;
const mashN = n => { const s = []; for (let i = 0; i < n; i++) s.push({ keys: [i % 2 ? "KeyX" : "KeyZ"], n: 1 }, { keys: [], n: 1 }); return s; };
const setCut = (id, kind) => ({ n: 1, fn() { clear(); region.save.taken = region.save.taken.filter(k => !k.startsWith("sxt_")); sx.cuts.length = 0; region.beasts.length = 0; if (typeof g5 !== "undefined") g5.guards.length = 0; critters.length = 0;
  C0 = roomById("wild").c0; rCut(id, "wild", C0 + 104, kind); moveParty((C0 + 102) * T, FOOT); david.facing = 1; snapCamera(); } });
const report = tag => ({ n: 1, fn() { const o = sx.cuts[0]; log(`${tag}: ${o.kind} hp ${Math.round(o.hp)} broken ${o.broken} smash ${sx.smash && sx.smash.phase}`); } });
const swing = (presses, snapAt = -1) => { const s = [{ keys: ["ArrowUp"], n: 1 }, { keys: [], n: 1 }];
  const m = mashN(presses); if (snapAt >= 0) m.splice(snapAt * 2, 0, { keys: [], n: 1, snap: true }); s.push(...m, { keys: [], n: 260 - presses * 2 }); return s; };
testRun([{ n: 1, fn() { region.crawl = null; } }, { keys: [], n: 30 },
  setCut("sxt_wall", "wall"), { keys: [], n: 20 }, { n: 1, fn: clear },
  ...swing(0), report("wall, no mash, 1 swing"),
  ...swing(20, 18), report("wall, half mash"),
  setCut("sxt_wall2", "wall"), { keys: [], n: 10 }, { n: 1, fn: clear },
  ...swing(70, 60), report("wall, hard mash"), { keys: [], n: 1, snap: true },
  setCut("sxt_thorn", "thorn"), { keys: [], n: 10 }, { n: 1, fn: clear },
  ...swing(0), report("thorn, no mash, 1 swing"), { keys: [], n: 1, snap: true },
  ...swing(0), report("thorn, no mash, 2 swings"),
  setCut("sxt_log", "log"), { keys: [], n: 10 }, { n: 1, fn: clear },
  ...swing(14, 10), report("log, quick mash"), { keys: [], n: 1, snap: true },
  { n: 1, fn() { region.save.taken = region.save.taken.filter(k => !k.startsWith("sxt_")); regionWrite(); } }]);
