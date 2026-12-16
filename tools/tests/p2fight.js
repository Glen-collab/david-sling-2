// (Glen 12-16) Player 2 fights: each man's B (Jonathan's X too) on a Jebusite spearman and on a Philistine, at the
//  citadel gate; Abishai steps into his thrust; the armor-bearer picks up stones (B) and throws them (B): on the big ones
//  only one in P2.WEAK_EVERY counts
STAGE_INFO.p2 = ["armorbearer", "jonathan", "abishai", "benaiah", "asahel"];
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const C = () => roomById("citadel").c0;
let X0, jeb, phil;
const quiet = () => { region.script.length = 0; dialog.t = 0; region.wait = 0; jr.battle = false; david.hearts = david.maxHearts; };
const place = who => () => { quiet(); if (!p2.on) p2Join(true); p2.who = who; p2.act = null; p2.x = X0; p2.y = GR * T; p2.vx = 0; p2.onGround = true; p2.facing = 1; p2.inv = 9; p2.hitT = 0;
  jr.foes = jr.foes.filter(f => f.room !== "citadel"); jeb = { room: "citadel", kind: "gspear", x: X0 + 120, y: GR * T, hp: 9, st: "hide", t: 0, wait: 99, pace: 1, t0: 0, flash: 0, gone: 0, cool: 0 }; jr.foes.push(jeb);
  region.beasts = region.beasts.filter(b => b.kind !== "phil"); rPhil("citadel", Math.floor((X0 + 125) / T)); phil = region.beasts[region.beasts.length - 1]; phil.hp = 99; phil.state = "hold"; snapCamera(); };
const report = who => () => log(`${who}: Jebusite took ${9 - jeb.hp}, Philistine took ${Math.round((99 - phil.hp) * 10) / 10}, moved ${Math.round(p2.x - X0)}` + (who === "armorbearer" ? `, stones left ${p2.pebbles}` : ""));
const strike = (who, key = "NumpadDecimal") => [{ n: 1, fn: place(who) }, { keys: [key], n: 2 }, { keys: [], n: 50, fn: report(who) }];
testRun([
  { n: 1, fn() { region.save.taken = region.save.taken.filter(k => !/^j[rx]_/.test(k)); ["jr_taunt", "jr_course", "jr_leap", "jr_street"].forEach(k => regionAdd("taken", k));
    quiet(); hb.cine = null; jrZionFoes(roomById("zion").c0); regionGo((C() + 6) * T, 1, () => { david.y = GR * T; snapCamera(); }); } },
  { keys: [], n: 50 }, { n: 1, fn() { quiet(); X0 = (C() + 14) * T; david.x = X0 - 200; snapCamera(); } },
  ...strike("abishai"), { n: 1, fn: place("abishai") }, { keys: ["NumpadDecimal"], n: 2 }, { keys: [], n: 9 }, { keys: [], n: 1, snap: true },
  ...strike("jonathan"), ...strike("benaiah"), { n: 1, fn: place("benaiah") }, { keys: ["Numpad8", "NumpadDecimal"], n: 2 }, { keys: [], n: 60, fn: report("benaiah smash") },
  ...strike("asahel"),
  // the armor-bearer: B picks up, then four throws (the fourth counts on each)
  { n: 1, fn() { place("armorbearer")(); p2.pebbles = 0; } }, { keys: ["NumpadDecimal"], n: 2 }, { keys: [], n: 50, fn() { log("picked up: stones " + p2.pebbles); } },
  { keys: [], n: 1, snap: true },
  ...[1, 2, 3].flatMap(() => [{ keys: ["NumpadDecimal"], n: 2 }, { keys: [], n: 9 }, { keys: [], n: 20 }]),
  { keys: [], n: 1, fn: report("armorbearer 3 stones") },
  { keys: ["NumpadDecimal"], n: 2 }, { keys: [], n: 50 }, { keys: ["NumpadDecimal"], n: 2 }, { keys: [], n: 30, fn: report("armorbearer, 4th stone") },
]);
