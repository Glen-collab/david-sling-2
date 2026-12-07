// (12-07, Glen: "see if every world has a cut scene for entry into the world ... I want it opening each world") the
//  crawl, then what follows it: the world's film (and that the film loads and plays) or its scene. window.WO_KEY: a
//  second stop's crawl (Ziklag)
startSetup = () => {}; setup.active = false; helpT = 0;
testRun([{ keys: [], n: 5 }, { n: 1, fn() { audioUnlocked = true; regionCrawlStart(window.WO_KEY || REGION.key); } },
  { keys: [], n: 60 }, { keys: [], n: 1, snap: true }, { keys: ["KeyZ"], n: 2 }, { keys: [], n: 3 },
  { n: 1, fn() { const v = preFilm.video || preFilm.v || preFilm.el;
    window.WO = { film: preFilm.active, src: preFilm.active ? ((preFilm.opts && preFilm.opts.src) || (v && v.src) || "?") : "", scene: !!region.cine }; } },
  { keys: [], n: 60 }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { const v = [...document.querySelectorAll("video")].concat(Object.values(preFilm).filter(x => x instanceof HTMLVideoElement))[0];
    TEST_ERRORS.push("INFO " + (window.WO_KEY || REGION.key) + ": crawl " + (CRAWLS[window.WO_KEY || REGION.key] || []).length + " lines -> " +
      (WO.film ? "FILM " + String(WO.src).split("/").pop().split("?")[0] : WO.scene ? "SCENE (" + (REGION.scenes ? Object.keys(REGION.scenes).join() : "") + ")" : "NOTHING") +
      (v ? "  video t=" + v.currentTime.toFixed(1) + " of " + (v.duration || 0).toFixed(1) + " err=" + (v.error ? v.error.code : "none") : "")); } }]);
