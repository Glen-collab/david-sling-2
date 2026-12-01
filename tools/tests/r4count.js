// (12-01) Adullam's head count: the men gathered, then "go to Gad"
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
testRun([{ n: 1, fn() { region.crawl = null; dialog.t = 0; } }, { keys: [], n: 20, fn() { log("start: " + REGION.goal()); } }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { regionAdd("taken", "r4_man_0"); regionAdd("taken", "r4_man_3"); regionAdd("taken", "r4_man_5"); } }, { keys: [], n: 5, fn() { log("three: " + REGION.goal()); } }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { for (let i = 0; i < 8; i++) regionAdd("taken", "r4_man_" + i); } }, { keys: [], n: 5, fn() { log("all: " + REGION.goal()); } }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { region.save.taken = region.save.taken.filter(k => !/^r4_man_/.test(k)); regionWrite(); } }]);
