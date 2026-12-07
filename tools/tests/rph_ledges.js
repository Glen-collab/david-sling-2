// (12-07) the valley's first battle: men up on ledges, leaping down at David as he comes near
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const c0 = () => roomById("rephaim").c0;
const men = () => region.beasts.filter(b => b.room === "rephaim").map(b => Math.round(b.x / T - c0()) + "@" + Math.round(b.y) + ":" + b.state + (b.ly ? "L" : "")).join(" ");
testRun([{ keys: [], n: 20 }, { n: 1, fn() { region.crawl = null; region.cine = null; hb.cine = null; dialog.t = 0; regionAdd("taken", "jr_came"); regionAdd("taken", "jr_ask1"); region.script.length = 0; region.wait = 0; rph.kneel = null; rphMen(); david.x = (c0() + 24) * T; david.y = GR * T; david.facing = 1; snapCamera(); } },
  { keys: [], n: 30 }, { keys: [], n: 1, snap: true, fn() { log("start " + men()); } },
  { keys: ["ArrowRight"], n: 40 }, { keys: [], n: 25 }, { keys: [], n: 1, snap: true, fn() { log("in d" + (david.x / T - c0()).toFixed(1) + " " + men() + " hearts " + david.hearts); } },
  { n: 1, fn() { david.x = (c0() + 52) * T; david.y = GR * T; snapCamera(); } }, { keys: ["ArrowRight"], n: 30 }, { keys: [], n: 30 }, { keys: [], n: 1, snap: true, fn() { log("mid d" + (david.x / T - c0()).toFixed(1) + " " + men()); } }]);
