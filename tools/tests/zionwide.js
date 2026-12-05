// (12-04) the stronghold, the whole way along (Glen: "a picture of the stronghold from far away"): the street of Zion and
//  the gate, won (no foes), a shot every screen; the camera's x logged for stitching
startSetup = () => {}; setup.active = false; helpT = 0; REGION.drawDavid = () => true;   // (David not in it)
const log = m => TEST_ERRORS.push("INFO " + m);
const steps = [{ n: 1, fn() { ["jr_taunt", "jr_course", "jr_leap", "jr_street", "jr_end"].forEach(k => regionAdd("taken", k)); region.script.length = 0; hb.cine = null; dialog.t = 0;
  regionGo(roomById("zion").c0 * T + 3 * T, 1, () => { david.y = GR * T; snapCamera(); }); } }, { n: 60 }];
const c0 = () => roomById("zion").c0 * T, c1 = () => (roomById("citadel").c0 + 64) * T;
for (let i = 0; i < 5; i++) {
  const go = () => { region.script.length = 0; hb.cine = null; dialog.t = 0; toastTime = 0; david.facing = 1; const x0 = Math.min(c0() + i * 1100, c1() - W); david.x = x0 + W * 0.4 - 80; david.y = GR * T; snapCamera(); camX = x0; };
  steps.push({ n: 30, fn: go }, { n: 1, fn() { go(); log("cam " + Math.round(camX - c0())); } }, { n: 1, fn: go, snap: true });
}
steps.push({ n: 1, fn() { region.save.taken = region.save.taken.filter(k => !/^j[rx]_/.test(k)); regionWrite(); } });
testRun(steps);
