// (12-06) each world's film starts when its crawl ends (REGION_FILMS / REGION.scenes)
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
testRun([{ n: 1, fn() { region.jscene = null; regionCrawlStart(); region.crawl.t = 999; } },
  { keys: [], n: 3, fn() { log(REGION.key + ": scene " + !!region.cine + " film " + preFilm.active + " " + (preFilm.active ? preFilm.opts.src : "")); } }]);
