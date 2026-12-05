// (12-05) every hole in the rooms with Glen's picked pits (REGION.pitFull), one snap each, David off to the left
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const pick = region.holes.filter(h => h.full);
const steps = [{ n: 1, fn() { region.crawl = null; for (const r of REGION.rooms) if (r.dark) r.dark = 0; log("holes: " + pick.map(h => h.room + "@" + h.c + "w" + h.w).join(", ")); } }, { keys: [], n: 10 }];
for (const h of pick) steps.push({ n: 2, fn() { regionGo(h.x0 - 6 * T, 1, () => { david.y = GR * T; region.beasts.length = 0; snapCamera(); }); dialog.t = 0; } },
  { keys: [], n: 45, fn() { dialog.t = 0; toastTime = 0; } },
  { keys: [], n: 1, snap: true, fn() { log(`hole ${h.room} x0 ${Math.round(h.x0 - camX)} w ${h.w}`); } });
testRun(steps);
