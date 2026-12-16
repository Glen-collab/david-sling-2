// (Glen 12-16) his new spear picture in the harp room: Saul's spear in flight, and the ones stuck in the wall
startSetup = () => {}; setup.active = false; region.save.jAt = 9;
const log = m => TEST_ERRORS.push("INFO " + m);
const C = id => roomById(id).c0, hr = region.harp;
region.save.taken = region.save.taken.filter(id => !["g_harp_done", "g_harp_wall"].includes(id));
const fly = k => ({ keys: [], n: 1, snap: true, fn() { hr.phase = "play"; hr.calm = 0.1; dialog.t = 0; hr.spear = { x: hr.wallX + (hr.saulX - 70 - hr.wallX) * k, y: GR * T - 52, hit: true }; log(`wall ${Math.round(hr.wallX)} saul ${Math.round(hr.saulX)} spear ${Math.round(hr.spear.x)}`); } });
testRun([
  { keys: [], n: 3, fn() { setState("idle"); moveParty((C("harp") + 12) * T, 16 * T); snapCamera(); } },
  { keys: [], n: 60 }, { keys: [], n: 3, fn() { moveParty(hr.wallX + 420, 16 * T); hr.stuck = [GR * T - 52, GR * T - 86]; snapCamera(); } }, { keys: [], n: 10 },
  fly(0.85), fly(0.5), fly(0.15),
  { keys: [], n: 1, snap: true, fn() { hr.spear = null; } },
]);
