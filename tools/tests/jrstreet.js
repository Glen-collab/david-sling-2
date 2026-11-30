// (11-30) the street of Zion with Glen's Jebusites: his spearman at attention on the ground, his archer over a roof
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const snap = { keys: [], n: 2, snap: true };
const Z = () => roomById("zion").c0;
testRun([
  { n: 1, fn() { region.save.taken = region.save.taken.filter(k => !/^j[rx]_/.test(k)); ["jr_taunt", "jr_course", "jr_leap"].forEach(k => regionAdd("taken", k));
    region.script.length = 0; hb.cine = null; dialog.t = 0; region.wait = 0; jr.battleOn = true;
    regionGo((Z() + 6) * T, 1, () => { david.y = GR * T; snapCamera(); }); } },
  { keys: [], n: 50 }, { n: 1, fn() { region.script.length = 0; hb.cine = null; dialog.t = 0; region.wait = 0; jrZionFoes(Z()); jr.battle = jr.battleOn = true; david.x = (Z() + 8) * T; snapCamera();
    for (const f of jr.foes) { f.wait = 99; f.face = -1; }
    const a = jr.foes.find(f => f.room === "zion" && f.kind === "arch"); a.st = "up"; a.t = JR.ZION.RISE * 0.8;
    const g = jr.foes.find(f => f.room === "zion" && f.kind === "gspear"); g.st = "up"; g.t = JR.ZION.G_RISE * 0.6; } },
  { keys: [], n: 1 }, snap,
  // a stone at the ground spearman: three and he fades
  { n: 1, fn() { const g = jr.foes.find(f => f.room === "zion" && f.kind === "gspear"); for (let i = 0; i < 3; i++) { g.cool = 0; jrFoeHit({ x: g.x, y: g.y - 60 }); }
    log("spearman hp " + g.hp + " gone " + g.gone.toFixed(2)); } },
  { keys: [], n: 20 }, snap,
  { n: 1, fn() { const g = jr.foes.find(f => f.room === "zion" && f.kind === "gspear"); log("after: gone " + g.gone.toFixed(2));
    region.save.taken = region.save.taken.filter(k => !/^j[rx]_/.test(k)); regionWrite(); } },
]);
