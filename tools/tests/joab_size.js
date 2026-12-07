// (12-07) Joab beside David: a head taller now
startSetup = () => {}; setup.active = false; helpT = 0;
testRun([{ n: 1, fn() { region.crawl = null; region.cine = null; if (preFilm.active) preFilm.active = false; david.x = jr.joab.x + 90; david.y = GR * T; david.facing = -1; } },
  { keys: [], n: 40 }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { TEST_ERRORS.push("INFO joab k " + TUNE.SPRITE_SIZE.joab_idle + " at " + Math.round(jr.joab.x) + " david " + Math.round(david.x)); } }]);
