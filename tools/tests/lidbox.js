// (12-01) Glen: "the outline of the square box those rocks are in" underwater. At each rock lid, swimming beside it
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const steps = [{ n: 1, fn() { region.crawl = null; dialog.t = 0; for (const id of ["river", "flooded", "deep"]) roomById(id).dark = 0; log("lids " + r4.lids.map(l => `${l.room} ${(l.x0 / T - roomById(l.room).c0).toFixed(0)}-${(l.x1 / T - roomById(l.room).c0).toFixed(0)}`).join(" | ")); } }, { keys: [], n: 10 }];
for (const i of [0, 1]) steps.push({ n: 2, fn() { const l = r4.lids[i]; if (!l) return; const r = roomById(l.room); regionGo(l.x0 - 140, 1, () => { david.y = r.water + 200; region.beasts.length = 0; snapCamera(); }); } }, { keys: [], n: 30 }, { keys: [], n: 1, snap: true });
testRun(steps);
