// the story scenes from a clean save: the women's song (town), Jonathan's covenant (halls), Michal (halls, after the harp room).
// Shots: 1 women running in, 2 the song, 3 Saul's line, 4 Saul walking off, 5 Jonathan's first line, 6 his gifts,
// 7 the two-shot, 8 after (the toast), 9 Michal.
startSetup = () => {}; region.save.jAt = 9;   // (no Journal scene: tests/journal.js covers it)
 setup.active = false;
const log = m => TEST_ERRORS.push("INFO " + m);
const A = () => { dialog.hold = false; dialog.t = 0; };   // press A on a line
const C = id => roomById(id).c0;
const put = (id, c, f = 1) => ({ n: 2, fn() { A(); region.climb = null; setState("idle"); moveParty((C(id) + c) * T + T / 2, 16 * T); david.facing = f; snapCamera(); } });
const said = () => dialog.t > 0 ? dialog.who : "-";
testRun([
  { n: 1, fn() { region.save.taken = region.save.taken.filter(id => !["g_song", "g_jonathan", "g_michal", "g_harp_done"].includes(id)); storyBuild(C);
      log("sword before Jonathan: " + regionSword()); } },
  put("town", 14), { keys: ["ArrowRight"], n: 70 }, { keys: [], n: 25 }, { n: 60 },
  { n: 1, fn() { A(); } }, { n: 50 },
  { n: 1, fn() { A(); } }, { n: 18, snap: true, fn() { log("fading: saul " + region.story.saul.mode + " t " + region.story.saul.t.toFixed(2)); } },
  { n: 40, snap: true, fn() { log("after: saul " + region.story.saul.mode); } }]);
