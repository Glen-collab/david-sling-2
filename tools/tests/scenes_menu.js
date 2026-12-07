// (12-07) the pause menu's Scenes: Part Two's films, the ones reached open, the list scrolling; one plays
startSetup = () => {}; setup.active = false; helpT = 0;
testRun([{ keys: [], n: 5 }, { n: 1, fn() { for (const f of ["crawl", "jr_leap", "jr_came"]) regionAdd("taken", f);
    localStorage.setItem(slotKey("david2FilmsSeen"), JSON.stringify(["film_opening", "film_gibeah", "film_adullam"])); dialog.t = 0; } },
  { keys: ["Enter"], n: 2 }, { keys: [], n: 10 }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { const it = Menu.items(); TEST_ERRORS.push("INFO pause items: " + it.map(m => m.label + (m.off ? "(off)" : "")).join(" / ")); Menu.go("scenes"); } },
  { keys: [], n: 5 }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { Menu.sel = 15; } }, { keys: [], n: 3 }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { const it = Menu.items(); TEST_ERRORS.push("INFO open: " + it.filter(m => !m.off).map(m => m.label).join(" / ")); Menu.playScene(sceneList()[15]); } },
  { keys: [], n: 40 }, { n: 1, fn() { TEST_ERRORS.push("INFO playing " + (Menu.playing && Menu.playing.label) + " t=" + Menu.clip.currentTime.toFixed(1) + " err=" + (Menu.clip.error ? Menu.clip.error.code : "none")); } }]);
