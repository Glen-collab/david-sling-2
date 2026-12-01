// (12-01) Keilah: the up arrow over the prayer rock at Hereth
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
testRun([{ n: 1, fn() { region.crawl = null; dialog.t = 0; region.script.length = 0; region.save.taken = region.save.taken.filter(k => k !== "k4_asked"); } }, { keys: [], n: 10 },
  { n: 2, fn() { const o = k4.rocks.find(q => q.id === "hereth"); regionGo(o.x - 250, 1, () => { david.y = GR * T; snapCamera(); }); dialog.t = 0; region.script.length = 0; } }, { keys: [], n: 30, fn() { dialog.t = 0; } }, { keys: [], n: 1, snap: true }]);
