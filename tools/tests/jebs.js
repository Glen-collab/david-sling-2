// (12-06) Glen's Jebusites: laughing on the walls below Jerusalem; winding up and throwing at the top of the watercourse
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const hush = { n: 1, fn() { region.script = []; dialog.t = 0; hb.cine = null; region.wait = 0; toastTime = 0; } };
const steps = [{ n: 1, fn() { region.save.taken = region.save.taken.filter(k => !/^(jr|hb)_/.test(k)); ["hb_ask", "hb_judah", "hb_pool", "hb_chase", "hb_grave", "hb_feasted", "hb_end", "jr_taunt", "jr_leap"].forEach(k => regionAdd("taken", k)); hb.cine = null; learnSkill("wallClimb"); learnSkill("leap"); } },
  { n: 1, fn() { const r = roomById("jvalley"); regionGo((r.c0 + 34) * T, 1, () => { david.y = GR * T; snapCamera(); }); } }, { keys: [], n: 40 }, hush, { keys: [], n: 10 },
  { n: 1, snap: true, fn() { log("wall: " + jr.jeb.map(p => p.spr).join(",")); } },
  { n: 1, fn() { const r = roomById("shaft"); regionGo(r.c0 * T + 300, 1, () => { david.y = GR * T; snapCamera(); }); } }, { keys: [], n: 40 }, hush,
  { n: 1, fn() { const t = jr.throwers[0]; for (const o of jr.throwers) o.unseen = false; david.x = t.x + 120; david.y = t.y; david.vy = 0; region.climb = null; snapCamera(); log("thrower y " + Math.round(t.y) + " camY " + Math.round(camY || 0)); } }];
const pin = () => { const t = jr.throwers[0]; david.x = t.x + 140; david.y = t.y; david.vy = 0; david.onGround = true; region.climb = null; snapCamera(); };
for (let i = 0; i < 12; i++) steps.push(...Array.from({ length: 5 }, () => ({ keys: [], n: 1, fn: pin })), { n: 1, snap: true, fn() { log(i + ": throwT " + jr.throwers.map(t => t.throwT.toFixed(2)).join("/") + " rocks " + jr.rocks.length + " rockT " + jr.rockT.toFixed(2)); } });
testRun(steps);
