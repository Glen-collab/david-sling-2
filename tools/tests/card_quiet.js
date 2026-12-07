// (12-07) the map and card screen (Select) is quiet too: stage music, birds and the cave's dripping go out under it
startSetup = () => {}; setup.active = false; helpT = 0;
const all = new Set(); const play0 = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { all.add(this); return play0.call(this); };
const loud = () => [...new Set([...all, ...volumed])].filter(a => !a.paused && !a.ended && !a.muted && a.volume > 0.001).map(a => (a.currentSrc || a.src).split("/").pop().split("?")[0]);
testRun([{ keys: [], n: 5 }, { n: 1, fn() { audioUnlocked = true; dialog.t = 0; david.x = (roomById(window.CQ || REGION.rooms[0].id).c0 + 8) * T; } }, { keys: [], n: 150 },
  { n: 1, fn() { TEST_ERRORS.push("INFO " + REGION.key + " before: " + loud().join(" ")); bookOpen(0); } }, { keys: [], n: 120 },
  { n: 1, fn() { TEST_ERRORS.push("INFO   on the map/card: " + (loud().join(" ") || "silent")); bookClose(); } }, { keys: [], n: 120 },
  { n: 1, fn() { TEST_ERRORS.push("INFO   back in play: " + loud().join(" ")); } }]);
