// (Glen 12-16) his new spear picture for the Jebusites' thrown spears at the citadel, flying both ways
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const C = () => roomById("citadel").c0;
testRun([
  { n: 1, fn() { region.save.taken = region.save.taken.filter(k => !/^j[rx]_/.test(k)); ["jr_taunt", "jr_course", "jr_leap", "jr_street"].forEach(k => regionAdd("taken", k));
    region.script.length = 0; hb.cine = null; dialog.t = 0; region.wait = 0; jrZionFoes(roomById("zion").c0);
    regionGo((C() + 6) * T, 1, () => { david.y = GR * T; snapCamera(); }); } },
  { keys: [], n: 50 }, { n: 1, fn() { region.script.length = 0; dialog.t = 0; region.wait = 0; david.x = (C() + 14) * T; snapCamera(); for (const f of jr.foes) f.wait = 99; jr.battle = false; } },
  { n: 1, fn() { jr.shots.length = 0; const X = david.x, Y = GR * T - 300;
    jr.shots.push({ kind: "spear", x: X + 260, y: Y, vx: -520, vy: 160, g: 0, t: 0 }, { kind: "spear", x: X - 260, y: Y, vx: 520, vy: 160, g: 0, t: 0 },
      { kind: "spear", x: X + 120, y: Y - 120, vx: -300, vy: 420, g: 0, t: 0 }); } },
  { keys: [], n: 1, snap: true, fn() { log("shots " + jr.shots.length); } },
]);
