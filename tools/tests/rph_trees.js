// (12-07) trees in front of David: the valley's start, and the grove where he waits
startSetup = () => {}; setup.active = false; helpT = 0;
testRun([{ keys: [], n: 20 }, { n: 1, fn() { region.crawl = null; hb.cine = null; dialog.t = 0; regionAdd("taken", "jr_came"); region.script.length = 0; region.wait = 0;
    david.x = (roomById("rephaim").c0 + 9) * T; david.y = GR * T; snapCamera(); } }, { keys: [], n: 10 }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { ["jr_ask1", "jr_perazim", "jr_ask2"].forEach(k => regionAdd("taken", k)); regionGo(hbRoomX("grove", 15), 1); } }, { keys: [], n: 40 }, { keys: [], n: 1, snap: true }]);
