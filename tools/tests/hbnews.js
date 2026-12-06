// (12-06) after Hebron's crawl: the Ziklag scene (the man with Saul's crown; David tears his clothes and weeps), then play
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const steps = [{ n: 1, fn() { region.jscene = null; regionCrawlStart(); region.crawl.t = 999; } }, { keys: [], n: 2, fn() { log("scene " + !!region.cine); } }];
let at = 0;
for (const s of [3.5, 7, 10.5, 14.5, 19, 23.5, 28]) { steps.push({ keys: [], n: Math.round((s - at) * 30) }, { keys: [], n: 1, snap: true }); at = s; }
steps.push({ keys: [], n: 240 }, { keys: [], n: 1, snap: true, fn() { log("after: scene " + !!region.cine + " film " + preFilm.active); } });
testRun(steps);
