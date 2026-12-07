// (12-07) David's card in Jerusalem: its own list (JER.card), filled as the story goes
startSetup = () => {}; setup.active = false; helpT = 0;
testRun([{ keys: [], n: 20 }, { n: 1, fn() { region.crawl = null; hb.cine = null; dialog.t = 0; region.script.length = 0; preFilm.active = false;
    ["jr_leap", "jr_ask1", "jr_course", "jr_marched"].forEach(k => regionAdd("taken", k)); bookOpen(1); } }, { keys: [], n: 20 }, { keys: [], n: 1, snap: true }]);
