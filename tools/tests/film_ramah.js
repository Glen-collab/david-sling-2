// (12-06) World 2: the window film after the crawl; then Glen's Samuel film when David comes to Samuel, his words after it
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
testRun([{ n: 1, fn() { region.jscene = null; regionCrawlStart(); region.crawl.t = 999; } },
  { keys: [], n: 3, fn() { preFilm.gateDone = true; log("crawl film " + preFilm.active + " " + preFilm.opts.src); } },
  { keys: [], n: 120 }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { preFilm.end(); window.R2_FILMS = true; r2SamuelScene(); preFilm.gateDone = true; log("samuel film " + preFilm.active + " " + preFilm.opts.src); } },
  { keys: [], n: 150 }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { preFilm.end(); } }, { keys: [], n: 20 }, { keys: [], n: 1, snap: true, fn() { log("after: film " + preFilm.active + " talk " + (dialog.t > 0 || region.script.length > 0)); } }]);
