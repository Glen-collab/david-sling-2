// (12-07) the captain: runs at David (shield up), the lunge (Glen's clips)
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const st = () => { const c = rph.cap; return c ? c.st + (c.running ? " running" : c.moving ? " walking" : "") + " gap " + ((c.x - david.x) / T).toFixed(1) : "none"; };
const c0 = () => roomById("grove").c0;
testRun([{ keys: [], n: 20 }, { n: 1, fn() { ["jr_came", "jr_ask1", "jr_perazim", "jr_ask2", "jr_marched"].forEach(k => regionAdd("taken", k)); region.script.length = 0; region.wait = 0; hb.cine = null; dialog.t = 0; preFilm.active = false;
    regionGo(hbRoomX("grove", 60), 1); } }, { keys: [], n: 40 },
  { n: 1, fn() { david.x = (c0() + 73) * T; david.vx = 0; snapCamera(); } }, { keys: [], n: 2 },
  { n: 1, fn() { rph.cap.x = (c0() + 100) * T; rph.cap.st = "guard"; rph.cap.t = 0; rph.cap.dur = 9; rph.cap.next = 99; } }, { keys: [], n: 12 },
  { n: 1, fn() { log("1 " + st()); } }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { rph.cap.x = david.x + 6 * T; rph.cap.st = "wind"; rph.cap.t = 0; rph.cap.dur = 0.6; } }, { keys: [], n: 20 }, { n: 1, fn() { log("2 " + st()); } }, { keys: [], n: 1, snap: true },
  { keys: [], n: 6 }, { n: 1, fn() { log("3 " + st()); } }, { keys: [], n: 1, snap: true }]);
