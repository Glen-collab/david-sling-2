// (12-06) the films that aren't after a crawl: Ziklag (W7.crawlKey), Rephaim (rphGo), the Hebron anointing (hbJudah)
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const steps = [{ n: 1, fn() { region.crawl = null; region.jscene = null; } }, { keys: [], n: 5 }];
if (REGION.key === "w7") steps.push({ n: 1, fn() { regionAfterCrawl("ziklag"); log("ziklag film " + preFilm.opts.src); preFilm.end(); } });
if (REGION.key === "jerusalem") steps.push({ n: 1, fn() { window.RPH_FILMS = true; rphGo(); log("rephaim film " + preFilm.active + " " + preFilm.opts.src); preFilm.end(); } }, { keys: [], n: 30, fn() { log("room " + region.room.id); } });
if (REGION.key === "hebron") steps.push({ n: 1, fn() { window.HB_FILMS = true; hb.cine = null; region.script.length = 0; dialog.t = 0; regionGo(hbRoomX("hebron", 30), 1, () => { david.y = GR * T; snapCamera(); }); } }, { keys: [], n: 20 },
  { n: 1, fn() { hbJudah(); } }, { keys: [], n: 400, fn() { if (dialog.t > 0) dialog.t = 0; } }, { n: 1, fn() { log("hebron film " + preFilm.active + " " + (preFilm.opts && preFilm.opts.src)); preFilm.end(); } }, { keys: [], n: 10, fn() { log("elder " + hb.elder.spr); } });
testRun(steps);
