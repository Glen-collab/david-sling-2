// (12-01) Keilah: Abiathar comes up the street to David to talk (22:20-23), then back to his place
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const A = () => { dialog.hold = false; dialog.t = 0; };
const ab = () => k4.abiathar;
const st = () => `abiathar x-d ${Math.round(ab().x - david.x)} on screen ${Math.round(ab().x - camX)} spr ${ab().spr} dir ${ab().dir} to ${ab().to && Math.round(ab().to)} | said ${dialog.t > 0 ? dialog.who : "-"}`;
testRun([{ n: 1, fn() { region.crawl = null; region.save.taken = region.save.taken.filter(k => !/^k4_(abiathar|saul|ephod)/.test(k)); regionAdd("taken", "k4_floors"); } }, { keys: [], n: 10 },
  { n: 2, fn() { const r = roomById("town"); regionGo((r.c0 + 3) * T, 1, () => { david.y = GR * T; snapCamera(); }); } }, { keys: [], n: 40, fn() { log("walking in: " + st()); } }, { keys: [], n: 1, snap: true },
  { keys: [], n: 60, fn() { log("talking: " + st()); } }, { keys: [], n: 1, snap: true },
  ...[1, 2, 3].map(() => ({ n: 40, fn() { log("  " + st()); A(); } })),
  { keys: [], n: 1, snap: true, fn() { log("going back: " + st()); } },
  { n: 1, fn() { region.save.taken = region.save.taken.filter(k => !/^k4_(abiathar|saul|ephod|floors)/.test(k)); regionWrite(); } }]);
