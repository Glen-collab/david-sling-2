// (12-07) the card page, a few found
startSetup = () => {}; setup.active = false; helpT = 0;
testRun([{ keys: [], n: 10 }, { n: 1, fn() { const L = REGION.card; for (const k in L) if (L[k][0]) regionAdd("taken", L[k][0][0]); bookOpen(1); } }, { keys: [], n: 20 }, { keys: [], n: 1, snap: true }]);
