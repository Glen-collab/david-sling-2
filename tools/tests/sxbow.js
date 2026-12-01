// (12-01) secrets.js: Jonathan's bow in Adullam's tall caves. What's placed (fruit up high, coils, ladders); then the
// Long Climb: shoot the figs down (they land on the ledge under them, pick them up), shoot the coiled rope loose, swing
// out on it to its ledge; the Roost's rope ladder (its knot); the shaft to the camp's rope (dropped from the top).
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const clear = () => { dialog.t = 0; region.script.length = 0; region.wait = 0; };
const col = (rm, x) => (x / T - roomById(rm).c0).toFixed(1);
const at = (rm, k, y) => ({ n: 1, fn() { clear(); region.beasts.length = 0; critters.length = 0; moveParty((roomById(rm).c0 + k) * T, y); snapCamera(); } });
const surf = (rm, k, row) => sxSurfBelow(roomById(rm).c0 + k, (row - 1) * T);
const shootUp = (dir) => [{ keys: [dir > 0 ? "ArrowRight" : "ArrowLeft"], n: 1 }, { keys: [], n: 2 }, { keys: ["ArrowUp"], n: 4 }, { keys: ["ArrowUp", "KeyB"], n: 1 }, { keys: ["ArrowUp"], n: 30 }, { keys: [], n: 2 }];
const W_ = () => `col ${col(region.room.id, david.x)} y ${Math.round(david.y)} ground ${david.onGround} swing ${!!r3.swing}`;
testRun([{ n: 1, fn() { region.crawl = null; arrowSet(6); } }, { keys: [], n: 10 }, { n: 1, fn() {
    for (const h of sx.hangs) log(`hang ${h.room} col ${col(h.room, h.x)} fruit y ${Math.round(h.y)} lands ${Math.round(h.land)} (${(h.y - h.land) / T | 0} rows) ${h.state}`);
    for (const o of sx.coils) log(`coil ${o.room} col ${col(o.room, o.x)} y ${o.y} len ${o.len}`);
    for (const o of r3.ladders) log(`${o.kind} ${o.room} col ${col(o.room, o.x)} top ${Math.round(o.top)} ${o.state} kick ${!!o.kick}`);
    for (const f of region.relics.filter(f => f.need && /hang|bread/.test(f.id + f.art))) log(`find ${f.id} ${f.art || f.kind} need ${f.need}`);
  } },
  // the Long Climb: the figs over the top ledge
  { n: 1, fn() { const h = sx.hangs.find(q => q.room === "climb"); moveParty(h.x - 60, h.land); snapCamera(); clear(); david.facing = 1; } }, { keys: [], n: 20 },
  { n: 1, fn() { log("under the figs: " + W_() + " aim " + (sxBowAim(david, 1) ?? "none")); } }, { keys: [], n: 1, snap: true },
  ...shootUp(1), { keys: [], n: 40 },
  { n: 1, fn() { const h = sx.hangs.find(q => q.room === "climb"); log(`figs ${h.state} y ${Math.round(h.y)} arrows ${arrowCount()} hearts ${david.hearts}`); david.hearts = 20; } }, { keys: [], n: 1, snap: true },
  { keys: ["ArrowRight"], n: 4 }, { keys: ["ArrowLeft"], n: 4 }, { keys: [], n: 20 }, { n: 1, fn() { clear(); log("after walking over them: hearts " + david.hearts + " | " + toastText); } },
  // the coil: from the top ledge, shoot it, then swing out left to the ledge
  { n: 1, fn() { const c0 = roomById("climb").c0; moveParty((c0 + 26) * T, surf("climb", 26, -47)); snapCamera(); clear(); david.facing = -1; } }, { keys: [], n: 20 },
  { n: 1, fn() { log("on the ledge under it: " + W_() + " aim " + (sxBowAim(david, -1) ?? "none") + " camY " + Math.round(camY)); } }, { keys: ["ArrowUp"], n: 45 }, { n: 1, fn() { log("looking up: camY " + Math.round(camY) + " coil on screen y " + Math.round(sx.coils[0].y + 40 - camY)); } }, { keys: ["ArrowUp"], n: 1, snap: true },
  { keys: ["ArrowUp", "KeyB"], n: 1 }, { keys: ["ArrowUp"], n: 1, fn() { log("fired: arrows " + arrowCount() + " stones " + stones.map(s => `${col("climb", s.x)},${Math.round(s.y)} v${Math.round(s.vx)},${Math.round(s.vy)}`).join(" ")); } },
  ...[1, 2, 3, 4, 5, 6, 8, 10, 12].map(() => ({ keys: ["ArrowUp"], n: 2, fn() { log("  " + stones.map(s => `${col("climb", s.x)},${Math.round(s.y)} life ${s.life.toFixed(2)}`).join(" ") + " coil at " + col("climb", sx.coils[0].x) + "," + (sx.coils[0].y + 40)); } })),
  { keys: [], n: 30 }, { n: 1, fn() { log("coil down " + sx.coils[0].down + " swings " + r3.swings.length + " | " + toastText); clear(); } }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { const q = r3.swings[0]; moveParty(q.ax + 40, q.ay + q.len - 20 + 104); david.onGround = false; david.vx = -200; david.vy = 0; } }, { keys: [], n: 3 },
  { n: 1, fn() { log("grabbed: " + W_()); } },
  { keys: ["ArrowLeft"], n: 40 }, { keys: ["ArrowRight"], n: 40 }, { keys: ["ArrowLeft"], n: 40 }, { keys: ["ArrowRight"], n: 40 }, { keys: ["ArrowLeft"], n: 30 }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { log("swinging: " + W_() + " ang " + r3.swings[0].ang.toFixed(2)); } },
  { keys: ["ArrowLeft", "KeyZ"], n: 1 }, { keys: ["ArrowLeft"], n: 5 }, { keys: ["ArrowLeft", "KeyZ"], n: 1 }, { keys: ["ArrowLeft"], n: 6 }, { keys: [], n: 30 },
  { n: 1, fn() { log("let go, landed: " + W_() + " | " + toastText); } }, { keys: [], n: 1, snap: true },
  // the Roost's rope ladder: its knot, from the ledge under it
  { n: 1, fn() { r3.swing = null; const o = r3.ladders.find(q => q.room === "roost"); moveParty(o.x - 2 * T, surf("roost", 19, -12)); snapCamera(); clear(); david.facing = 1; } }, { keys: [], n: 20 },
  { n: 1, fn() { log("under the ladder: " + W_() + " aim " + (sxBowAim(david, 1) ?? "none")); } },
  ...shootUp(1), { keys: [], n: 30 }, { n: 1, fn() { const o = r3.ladders.find(q => q.room === "roost"); log("roost rope " + o.state + " | " + toastText); clear(); } }, { keys: [], n: 1, snap: true },
  // the shaft to the camp: at the top, the rope drops
  { n: 1, fn() { const o = r3.ladders.find(q => q.room === "campshaft"); moveParty(o.x - 50, o.top); snapCamera(); clear(); } }, { keys: [], n: 30 },
  { n: 1, fn() { const o = r3.ladders.find(q => q.room === "campshaft"); log("campshaft rope " + o.state + " | " + toastText); clear(); } }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { region.save.taken = region.save.taken.filter(k => !/^sxadullam_(hang|coil|ladder|rope)|_hang_|_f$/.test(k)); regionWrite(); } }]);
