// (12-07) Nob and Gath's court Truth: there once he's got out of Gath (r3_mad) and comes back
startSetup = () => {}; setup.active = false; helpT = 0;
testRun([{ keys: [], n: 10 }, { n: 1, fn() { regionAdd("taken", "r3_mad"); buildRegion(); TEST_ERRORS.push("INFO court truth after r3_mad: " + region.relics.some(r => r.id === "r3_truth_court") + ", crack: " + region.relics.some(r => r.id === "r3_truth_crack")); } }]);
