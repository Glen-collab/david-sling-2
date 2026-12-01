// (12-01) reference shots for Glen: each room's pit with its ground, to paint matching pit edges
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const seen = new Set(), pick = region.holes.filter(h => !seen.has(h.room) && seen.add(h.room));
const steps = [{ n: 1, fn() { region.crawl = null; for (const r of REGION.rooms) if (r.dark) r.dark = 0; log("rooms with pits: " + pick.map(h => h.room).join(", ")); } }, { keys: [], n: 10 }];
for (const h of pick) steps.push({ n: 2, fn() { regionGo(h.x0 - 5 * T, 1, () => { david.y = GR * T; region.beasts.length = 0; snapCamera(); }); dialog.t = 0; } }, { keys: [], n: 45, fn() { dialog.t = 0; toastTime = 0; } }, { keys: [], n: 1, snap: true, fn() { log("shot: " + h.room); } });
testRun(steps);
