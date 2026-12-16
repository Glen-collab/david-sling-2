// (Glen 12-16) Abishai's new step-and-thrust (abishai_lunge, from Part Three): pictures through the thrust, both ways,
//  and the hit on a Jebusite while the spear is out
STAGE_INFO.p2 = ["armorbearer", "jonathan", "abishai", "benaiah", "asahel"];
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const C = () => roomById("citadel").c0;
let X0, jeb;
const quiet = () => { region.script.length = 0; dialog.t = 0; region.wait = 0; jr.battle = false; david.hearts = david.maxHearts; };
const place = face => () => { quiet(); if (!p2.on) p2Join(true); p2.who = "abishai"; p2.act = null; p2.x = X0; p2.y = GR * T; p2.vx = 0; p2.onGround = true; p2.facing = face; p2.inv = 0; p2.hitT = 0;
  jr.foes = jr.foes.filter(f => f.room !== "citadel"); jeb = { room: "citadel", kind: "gspear", x: X0 + face * 120, y: GR * T, hp: 9, st: "hide", t: 0, wait: 99, pace: 1, t0: 0, flash: 0, gone: 0, cool: 0 }; jr.foes.push(jeb); snapCamera(); };
const info = tag => () => { const a = p2.act; log(`${tag}: frame ${a ? Math.floor(Math.min(0.999, a.t / a.m.time) * SPR[a.m.sheet].frames) : "-"}, moved ${Math.round(p2.x - X0)}, Jebusite took ${9 - jeb.hp}`); };
const run = face => [{ n: 1, fn: place(face) }, { keys: [], n: 3, snap: true },
  { keys: ["NumpadDecimal"], n: 2 }, ...[1,2,3,4,5,6,7].map(i => ({ keys: [], n: 2, fn: info("s" + i), snap: true })),
  { keys: [], n: 20, fn: info("after"), snap: true }];
testRun([
  { n: 1, fn() { region.save.taken = region.save.taken.filter(k => !/^j[rx]_/.test(k)); ["jr_taunt", "jr_course", "jr_leap", "jr_street"].forEach(k => regionAdd("taken", k));
    quiet(); hb.cine = null; jrZionFoes(roomById("zion").c0); regionGo((C() + 6) * T, 1, () => { david.y = GR * T; snapCamera(); }); } },
  { keys: [], n: 50 }, { n: 1, fn() { quiet(); X0 = (C() + 14) * T; david.x = X0 - 300; snapCamera(); } },
  ...run(1), ...run(-1),
]);
