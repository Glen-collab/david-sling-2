// (12-07) the song page, done: Glen's song (or the place's own psalm) and the psalm David wrote there
startSetup = () => {}; setup.active = false; helpT = 0;
testRun([{ keys: [], n: 10 }, { n: 1, fn() { regionAdd("taken", "g_exit_open"); bookOpen(1); } }, { keys: [], n: 20 }, { keys: [], n: 1, snap: true }]);
