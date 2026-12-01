// (12-01) Nob: no sword (21:8) till Goliath's
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
testRun([{ n: 1, fn() { region.crawl = null; dialog.t = 0; region.script.length = 0; skills.delete("heavySword"); } }, { keys: [], n: 20 },
  { keys: ["KeyV"], n: 1 }, { keys: [], n: 3, fn() { log("before: heavySword " + hasSkill("heavySword") + " regionSword " + regionSword() + " swordT " + david.swordT + " | " + toastText); } }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { skills.add("heavySword"); } }, { keys: ["KeyV"], n: 1 }, { keys: [], n: 3, fn() { log("after: regionSword " + regionSword() + " swordT " + david.swordT); } }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { skills.delete("heavySword"); } }]);
