// (12-07) Play David 2 opens on the bare page: the title screen, not a stage
testRun([{ keys: [], n: 90 }, { keys: [], n: 1, snap: true }, { n: 1, fn() { TEST_ERRORS.push("INFO menu " + (typeof Menu !== "undefined" && Menu.active) + " hash '" + location.hash + "' stage " + STAGE_HASH); } }]);
