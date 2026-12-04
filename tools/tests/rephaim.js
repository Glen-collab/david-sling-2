// (12-04) the valley of Rephaim, start to end: ask, the first battle, ask again, the shield wall, round behind, too soon, the
// marching, the captain (his shield, open after a lunge), won, the Journal page, on to the ark
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const snap = { keys: [], n: 1, snap: true };
const X = (id, k) => (roomById(id).c0 + k) * T, put = (id, k) => { david.x = X(id, k); david.y = GR * T; david.vx = 0; snapCamera(); };
const drain = { n: 1, fn() { let i = 0; while (region.script.length && i++ < 60) { const s = region.script.shift(); if (s.fn) s.fn(); } dialog.t = 0; region.wait = 0; } };
const where = () => region.room.id + " " + (david.x / T - region.room.c0).toFixed(1);
const has = k => jrHas(k);
const clean = () => { region.save.taken = region.save.taken.filter(k => !/^j[rx]_/.test(k)); regionWrite(); };
const hitCap = (n, o = {}) => { for (let i = 0; i < n && rph.cap; i++) { rph.cap.cool = 0; if (o.open !== 0 && rph.cap.st === "guard" && o.force) rph.cap.st = "open"; rphHit({ x: rph.cap.x, y: rph.cap.y - 60, vx: -rph.cap.dir * 500, life: 1, ...o }); } };
testRun([
  { n: 1, fn() { clean(); ["jr_taunt", "jr_course", "jr_leap", "jr_street", "jr_end"].forEach(k => regionAdd("taken", k)); rphMen(); region.jscene = null; region.script.length = 0; hb.cine = null; dialog.t = 0; region.wait = 0; rphGo(); } },
  { keys: [], n: 60 }, snap, drain, { keys: [], n: 3, fn() { log("came " + has("jr_came") + " " + where()); put("rephaim", 25); } },
  { keys: [], n: 3, fn() { log("not asked, held at " + where()); put("rephaim", 12); } }, { keys: [], n: 20 }, snap,
  { keys: ["ArrowUp"], n: 2 }, { keys: [], n: 70, fn() { log("kneel " + !!rph.kneel); } }, snap, drain, { keys: [], n: 3, fn() { log("ask1 " + has("jr_ask1")); put("rephaim", 20); } },
  { keys: [], n: 12 }, snap, { n: 1, fn() { log("phils " + jrSpears("rephaim").length); for (const b of region.beasts) if (b.room === "rephaim") { b.state = "flee"; b.t = 0; b.fleeDir = 1; } } },
  { keys: [], n: 5 }, drain, { keys: [], n: 40, fn() { log("perazim " + has("jr_perazim") + " " + where()); } },
  { n: 1, fn() { put("rephaim", 13); } }, { keys: ["ArrowUp"], n: 2 }, { keys: [], n: 3 }, drain, { keys: [], n: 3, fn() { log("ask2 " + has("jr_ask2")); put("rephaim", 21); } },
  { keys: [], n: 3 }, snap, { n: 1, fn() { put("rephaim", 23); } }, { keys: [], n: 2, fn() { log("at the shields: sent to " + where()); put("rephaim", 1); } },
  { keys: ["ArrowLeft"], n: 40 }, { keys: [], n: 20, fn() { log("round behind: " + where() + " rear " + jrSpears("grove").length); put("grove", 15); } }, { keys: [], n: 175 }, snap,
  { n: 1, fn() { put("grove", 26); } }, { keys: [], n: 2, fn() { log("too soon: " + where() + " wait " + rph.wait.toFixed(1) + " marched " + has("jr_marched")); } },
  { keys: [], n: 560, fn() { log("marched " + has("jr_marched") + " wait " + rph.wait.toFixed(1)); } }, 
  { n: 1, fn() { rph.march = 5; put("grove", 24); } }, { keys: [], n: 6 }, snap,
  { n: 1, fn() { const b = region.beasts.find(b => b.rout && !beastAway(b)); log("rear hp " + b.hp); for (const q of region.beasts) if ((q.rout && !q.need)) q.dead = true; put("grove", 76); } }, { keys: [], n: 10 }, snap,
  { n: 1, fn() { const c = rph.cap; c.dir = -1; c.st = "guard"; rph.march = 0; c.hp = 14; hitCap(3); log("on his shield hp " + c.hp); c.st = "open"; c.t = 0; c.dur = 9; hitCap(5); log("open, 5 hits: hp " + c.hp); } },
  { n: 1, fn() { const c = rph.cap; david.inv = 0; david.hearts = david.maxHearts; c.x = david.x + 260; c.dir = -1; c.st = "wind"; c.t = 0; c.dur = 0.3; c.next = 99; rph.h0 = david.hearts; } }, { keys: [], n: 14 }, snap,
  { keys: [], n: 20, fn() { log("lunge hurt " + (david.hearts < rph.h0) + " st " + rph.cap.st); } },
  { n: 1, fn() { rph.cap.st = "open"; rph.cap.t = 0; rph.cap.dur = 9; hitCap(6, { force: 1 }); } }, { keys: [], n: 10, fn() { log("half: help " + rph.capHelp + " hp " + rph.cap.hp + " men " + region.beasts.filter(b => b.need === "jr_half" && !beastAway(b)).length); } }, snap,
  { n: 1, fn() { rph.cap.st = "open"; rph.cap.t = 0; hitCap(12, { force: 1 }); log("won " + has("jr_rephaim") + " " + rph.cap.st); } }, { keys: [], n: 25 }, snap,
  { n: 1, fn() { let i = 0; while (region.script.length && !region.jscene && i++ < 20) { const s = region.script.shift(); if (s.fn) s.fn(); } dialog.t = 0; region.wait = 0; log("journal " + (region.jscene ? region.jscene.pages[region.jscene.view].id : "none") + " left " + region.script.length); if (region.jscene) region.jscene.t = 99; } },
  { keys: [], n: 2 }, snap, { n: 1, fn() { region.jscene = null; } }, { keys: [], n: 60 }, { n: 1, fn() { log("ark: " + (dialog.say || "").slice(0, 50)); } }, 
  { n: 1, fn() { region.script.length = 0; dialog.t = 0; region.wait = 0; bookOpen(0); } }, { keys: [], n: 3 }, snap,
  { n: 1, fn() { clean(); } },
]);
