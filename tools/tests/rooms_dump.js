startSetup = () => {}; setup.active = false; helpT = 0;
testRun([{ keys: [], n: 5 }, { n: 1, fn() { TEST_ERRORS.push("INFO " + REGION.key + ": " + REGION.rooms.map(r => r.id + (r.cave ? "[c]" : "") + (r.dark ? "[d" + r.dark + "]" : "") + (r.night ? "[n]" : "")).join(" ")); } }]);
