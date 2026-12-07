// (12-07) Glen's spot: the Egyptian found and fed, back in Ziklag with the fires out: the nudge, then a man says where
startSetup = () => {}; setup.active = false; helpT = 0;
testRun([{ keys: [], n: 5 }, { n: 1, fn() { for (const f of ["z7_sent", "z7_burned", "z7_stones", "z7_pursue", "z7_besor", "z7_bread", "z7_fig_cake", "z7_raisins", "z7_egypt", "crawl_ziklag"]) regionAdd("taken", f);
    for (const f of zk.fires) f.out = true; dialog.t = 0; region.script.length = 0;
    const c = roomById("ziklag").c0; region.trans = null; david.x = (c + 20) * T; david.y = GR * T; david.facing = 1; } },
  { keys: [], n: 70 }, { keys: [], n: 1, snap: true }, { n: 1, fn() { TEST_ERRORS.push("INFO toast: " + toastText); } },
  { keys: ["ArrowUp"], n: 2 }, { keys: [], n: 20 }, { keys: [], n: 1, snap: true }, { n: 1, fn() { TEST_ERRORS.push("INFO said: " + (dialog.text || dialog.lines || JSON.stringify(dialog).slice(0, 200))); } }]);
