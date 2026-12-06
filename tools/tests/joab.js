// (12-06) Glen's Joab: at the pool of Gibeon (Hebron), and in Zion (Jerusalem) standing, then running after David
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const go = (room, k) => ({ n: 2, fn() { const r = roomById(room); if (!r) { log("no room " + room); return; } regionGo((r.c0 + k) * T, 1, () => { david.y = GR * T; region.beasts.length = 0; snapCamera(); }); dialog.t = 0; region.script.length = 0; hb.cine = null; } });
const steps = [{ n: 1, fn() { region.crawl = null; region.jscene = null; } }, { keys: [], n: 10 }];
if (REGION.key === "hebron") steps.push(go("gibeon", 6), { keys: [], n: 40, fn() { dialog.t = 0; region.script.length = 0; hb.cine = null; } }, { keys: [], n: 1, snap: true, fn() { log("joab " + hb.joab.spr + " x " + Math.round(hb.joab.x - camX)); } });
else steps.push(go("zion", 6), { keys: [], n: 40, fn() { dialog.t = 0; region.script.length = 0; hb.cine = null; } }, { keys: [], n: 1, snap: true, fn() { log("joab " + jr.joab.spr); } },
  { n: 1, fn() { jr.battle = true; jr.joab.spr = "joab_run"; david.x += 500; snapCamera(); } }, { keys: [], n: 30, fn() { dialog.t = 0; } }, { keys: [], n: 1, snap: true, fn() { log("joab " + jr.joab.spr + " x " + Math.round(jr.joab.x - camX)); } });
testRun(steps);
