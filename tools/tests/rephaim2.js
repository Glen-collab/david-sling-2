// (12-04) Rephaim with real keys: the sword on the captain while he's open; his lunge on the shield, and jumped; David down:
// the captain's whole again; and the stage's gate goes on to the valley once the stronghold's won
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const snap = { keys: [], n: 1, snap: true };
const X = (id, k) => (roomById(id).c0 + k) * T, put = (id, k) => { david.x = X(id, k); david.y = GR * T; david.vx = 0; snapCamera(); };
const clean = () => { region.save.taken = region.save.taken.filter(k => !/^j[rx]_/.test(k)); regionWrite(); };
const lunge = () => { const c = rph.cap; david.inv = 0; david.hearts = david.maxHearts; david.vx = 0; david.x = X("grove", 80); david.facing = 1; c.x = david.x + 230; c.dir = -1; c.st = "lunge"; c.t = 0; c.dur = 0.62; c.hit = false; c.next = 99; rph.march = 0; rph.h0 = david.hearts; };
testRun([
  { n: 1, fn() { clean(); ["jr_taunt", "jr_course", "jr_leap", "jr_street", "jr_end", "jr_came", "jr_ask1", "jr_perazim", "jr_ask2", "jr_marched"].forEach(k => regionAdd("taken", k)); region.jscene = null; region.script.length = 0; hb.cine = null; dialog.t = 0; region.wait = 0; rphMen(); for (const b of region.beasts) if (b.room === "grove" && !b.need) b.dead = true; regionGo(X("grove", 76), 1); } },
  { keys: [], n: 40, fn() { for (const b of region.beasts) if (b.room === "grove" && !b.need) b.dead = true; put("grove", 80); log("cap " + !!rph.cap + " " + region.room.id); } },
  { n: 1, fn() { const c = rph.cap; c.x = david.x + 70; c.st = "open"; c.t = 0; c.dur = 9; c.next = 99; david.facing = 1; rph.h0 = c.hp; } },
  ...Array.from({ length: 4 }, () => [{ keys: ["KeyX"], n: 2 }, { keys: [], n: 16 }]).flat(), { n: 1, fn() { log("sword: hp " + rph.h0 + " -> " + rph.cap.hp + " st " + rph.cap.st); } }, snap,
  { n: 1, fn: lunge }, { keys: ["KeyG"], n: 16, fn() { log("shield " + david.shield + " hurt " + (david.hearts < rph.h0) + " st " + rph.cap.st); } }, snap,
  { n: 1, fn: lunge }, { keys: ["KeyZ"], n: 16, fn() { log("jumped: y " + Math.round(GR * T - david.y) + " hurt " + (david.hearts < rph.h0)); } }, { keys: [], n: 20 },
  { n: 1, fn() { rph.cap.hp = 5; david.inv = 0; david.hearts = 0.01; hurtDavid(david.x); } }, { keys: [], n: 20, fn() { log("David down: captain " + (rph.cap ? rph.cap.hp : "gone") + " half " + jrHas("jr_half")); } }, { keys: [], n: 60, fn() { log("back at " + region.room.id + " " + (david.x / T - region.room.c0).toFixed(1)); } },
  { n: 1, fn() { david.deadT = 0; david.hearts = david.maxHearts; region.script.length = 0; dialog.t = 0; regionGo(X("citadel", 50), 1); } }, { keys: [], n: 40 }, { keys: ["ArrowUp"], n: 2 }, { keys: [], n: 40, fn() { log("the gate, stronghold won: to " + region.room.id); } },
  { n: 1, fn() { region.save.explored = REGION.rooms.map(r => r.id); bookOpen(0); } }, { keys: [], n: 3 }, snap,
  { n: 1, fn() { region.mapOpen = false; clean(); } }, { keys: [], n: 2 },
]);
