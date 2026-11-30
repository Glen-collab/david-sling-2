// (11-30, Glen: "hiding behind the castle top of the wall ... hurl rocks and spears and bows and arrows down ... fade out
//  when hit"; the spearman at attention on the ground) the gate's Jebusites: each mid-throw, one fading
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const snap = { keys: [], n: 2, snap: true };
const C = () => roomById("citadel").c0;
const foe = kind => jr.foes.filter(f => f.room === "citadel" && f.kind === kind);
testRun([
  { n: 1, fn() { region.save.taken = region.save.taken.filter(k => !/^j[rx]_/.test(k)); ["jr_taunt", "jr_course", "jr_leap", "jr_street"].forEach(k => regionAdd("taken", k));
    region.script.length = 0; hb.cine = null; dialog.t = 0; region.wait = 0; jrZionFoes(roomById("zion").c0);
    regionGo((C() + 6) * T, 1, () => { david.y = GR * T; snapCamera(); }); } },
  { keys: [], n: 50 }, { n: 1, fn() { region.script.length = 0; dialog.t = 0; region.wait = 0; david.x = (C() + 10) * T; snapCamera(); jr.battle = true; } },
  // all of them up at once, part way through: the slinger, the archer, the wall spear; the ground spearman winding up
  { n: 1, fn() { const ups = [["sling", 0, 0.5], ["arch", 0, 0.8], ["wspear", 0, 0.7], ["gspear", 0, 0.7]];
    for (const [k, i, t] of ups) { const f = foe(k)[i]; f.st = "up"; f.t = t * (k === "gspear" ? JR.ZION.G_RISE : JR.ZION.RISE); f.face = -1; f.wait = 99; }
    for (const f of jr.foes) if (f.st !== "up") f.wait = 99; } },
  { keys: [], n: 1 }, snap,
  // the camera on the right half: the 2nd slinger and archer up; the first ground spearman's spear in the air
  { n: 1, fn() { david.x = (C() + 34) * T; snapCamera(); for (const [k, i] of [["sling", 1], ["arch", 1]]) { const f = foe(k)[i]; f.st = "up"; f.t = JR.ZION.RISE * 0.9; f.face = -1; }
    const g = foe("gspear")[1]; g.st = "up"; g.t = JR.ZION.G_RISE * 0.99; g.face = -1; } },
  { keys: [], n: 4 }, snap,
  // hit for the last time: fading where he stands
  { n: 1, fn() { for (const f of jr.foes) if (f.room === "citadel") { f.st = "hide"; f.wait = 99; }
    const g = foe("gspear")[1]; g.hp = 0; g.gone = 0.4; const s = foe("sling")[1]; s.st = "up"; s.t = 0.8; s.hp = 0; s.gone = 0.3; } },
  { keys: [], n: 1 }, snap,
  { n: 1, fn() { log("shots " + jr.shots.map(s => s.kind).join(",") + " | " + jr.foes.filter(f => f.room === "citadel").map(f => f.kind + ":" + f.hp + ":" + f.st).join(" "));
    region.save.taken = region.save.taken.filter(k => !/^j[rx]_/.test(k)); regionWrite(); } },
]);
