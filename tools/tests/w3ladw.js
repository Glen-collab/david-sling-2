// (12-01) the rope ladders, 15% narrower: at each one that's down
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const steps = [{ n: 1, fn() { region.crawl = null; dialog.t = 0; for (const o of r3.ladders) { if (o.state !== "down") { o.state = "down"; r3LadderClimb(o); } } log(r3.ladders.map(o => `${o.kind} ${o.room} ${o.state}`).join(" | ")); } }, { keys: [], n: 10 }];
for (const i of [0, 1, 2]) steps.push({ n: 2, fn() { const o = r3.ladders.filter(q => q.kind === "ladder")[i]; if (!o) return; regionGo(o.x - 120, 1, () => { david.y = GR * T; region.beasts.length = 0; snapCamera(); }); } }, { keys: [], n: 40 }, { keys: [], n: 1, snap: true, fn() { log("at " + region.room.id); } });
testRun(steps);
