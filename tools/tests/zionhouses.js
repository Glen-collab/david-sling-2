// (12-04) the street of Zion's houses (Glen's mud-brick ones): along the street, the archers on their roofs
startSetup = () => {}; setup.active = false; helpT = 0;
const Z = () => roomById("zion").c0;
const at = k => () => { region.script.length = 0; hb.cine = null; dialog.t = 0; region.wait = 0; david.x = (Z() + k) * T; david.y = GR * T; snapCamera();
  for (const f of jr.foes) { f.wait = 99; if (f.kind === "arch") { f.st = "up"; f.t = JR.ZION.RISE * 0.8; } } };
testRun([
  { n: 1, fn() { region.save.taken = region.save.taken.filter(k => !/^j[rx]_/.test(k)); ["jr_taunt", "jr_course", "jr_leap"].forEach(k => regionAdd("taken", k));
    region.script.length = 0; hb.cine = null; dialog.t = 0; region.wait = 0; jr.battleOn = true; regionGo((Z() + 6) * T, 1, () => { david.y = GR * T; snapCamera(); }); } },
  { n: 50 }, { n: 1, fn() { jrZionFoes(Z()); jr.battle = jr.battleOn = true; } },
  { n: 30, fn: at(10) }, { n: 3, fn: at(10), snap: true }, { n: 1, fn: at(32) }, { n: 3, fn: at(32), snap: true },
  { n: 1, fn() { region.save.taken = region.save.taken.filter(k => !/^j[rx]_/.test(k)); regionWrite(); } },
]);
