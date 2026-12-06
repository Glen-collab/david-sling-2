// (12-06) the end of the chase with Glen's clip: Abner's back to Asahel, Asahel runs up, Abner flips and drives the back
// end of the spear in (abner_thrust); Asahel struck down; the dark
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const clean = () => { region.save.taken = region.save.taken.filter(k => !/^hb_/.test(k)); regionWrite(); };
const lv = l => HB.CHASE_H[l] || GR * T;
const at = (k, l = 0) => { const r = roomById("chase"); moveParty((r.c0 + k) * T, lv(l)); david.vy = 0; snapCamera(); };
const where = () => "david x " + Math.round(david.x) + " abner x " + Math.round(hb.abner.x) + " spr " + hb.abner.spr + " look " + hb.abner.look + " auto " + !!hb.auto + " blow " + !!hb.blow + " dark " + !!hb.dark;
const drain = { n: 1, fn() { let i = 0; while (region.script.length && i++ < 80) { const s = region.script.shift(); if (s.fn) s.fn(); } dialog.t = 0; region.wait = 0; region.jscene = null; } };
const sayOff = { keys: [], n: 1, fn() { if (dialog.t > 0) dialog.t = 0; } };
const steps = [{ n: 1, fn() { clean(); ["hb_ask", "hb_judah", "hb_pool"].forEach(k => regionAdd("taken", k)); at(8); } }, { n: 1, fn() { region.jscene = null; } }, { keys: [], n: 20 }, drain,
  { n: 1, fn() { hb.abner.x = hbRoomX("chase", 158); hb.abner.st = "run"; hb.abner.warned = 2; hb.abner.back = 2; at(150, 2); } }, { keys: [], n: 10 },
  { keys: ["ArrowRight"], n: 14 }, { keys: [], n: 20 }, { keys: [], n: 60 }, sayOff, { keys: [], n: 15 }, sayOff, { keys: [], n: 15 }, sayOff,
  ...Array.from({ length: 10 }, (_, i) => [{ keys: [], n: 19 }, { n: 1, snap: true, fn() { log(i + ": " + where()); } }]).flat(),
  { n: 1, fn() { region.script.length = 0; hb.cine = null; hb.dark = null; hb.fallen = false; hb.blow = hb.auto = null; } }, { n: 1, fn: clean }];
testRun(steps);
