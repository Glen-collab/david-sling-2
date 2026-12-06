// (12-06) Glen's Gibeah film after the crawl: the crawl ends, the film plays with its words, then play
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const steps = [{ n: 1, fn() { region.jscene = null; regionCrawlStart(); region.crawl.t = 999; } }, { keys: [], n: 3, fn() { preFilm.gateDone = true; log("film " + preFilm.active); } }];
for (const n of [60, 120, 180, 180, 180]) steps.push({ keys: [], n }, { keys: [], n: 1, snap: true, fn() { log("t " + preFilm.clip.currentTime.toFixed(1) + " on " + preFilm.active); } });
steps.push({ keys: [], n: 200 }, { keys: [], n: 1, snap: true, fn() { log("after: film " + preFilm.active); } });
testRun(steps);
