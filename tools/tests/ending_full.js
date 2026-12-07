// (12-07) the end of Part Two: the road out of the last card starts it; epilogue, The End, the credits (cast, journey), the last page
window.END_FULL = true; startSetup = () => {}; setup.active = false; helpT = 0;
testRun([{ keys: [], n: 10 }, { n: 1, fn() {
    regionAdd("taken", "jx_ark"); regionAdd("taken", "jr_ark");
    if (window.END_FULL) { for (const k in CARD_BY_KEY) for (const l of Object.values(CARD_BY_KEY[k])) for (const [id] of l) regionAdd("taken", id); }
    region.trans = { t: 9, leave: true }; } },
  { keys: [], n: 3 }, { n: 1, fn() { TEST_ERRORS.push("INFO active " + ending2.active + " " + ending2.phase + " " + JSON.stringify(ending2.journey)); } },
  { keys: [], n: 90 }, { keys: [], n: 1, snap: true },                                   // epilogue 1
  { n: 1, fn() { ending2.i = 3; ending2.pt = 3; } }, { keys: [], n: 1, snap: true },      // the covenant
  { n: 1, fn() { ending2.phase = "end"; ending2.pt = 2; } }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { ending2.phase = "roll"; ending2.pt = 3; ending2.y = H - 200; } }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { ending2.y = H - 200 - 1240; ending2.pt = 10; } }, { keys: [], n: 1, snap: true },   // the cast
  { n: 1, fn() { ending2.y = H - 200 - 2400; ending2.pt = 30; } }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { ending2.y = ending2.end() + 380; ending2.pt = 60; } }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { ending2.phase = "full"; ending2.pt = 3; } }, { keys: [], n: 1, snap: true },
]);
