// (12-01) secrets.js: Adullam's pillars (the watercourse's, up a tall cave's side; a Truth on top). Without the wall
// climb: "not yet"; with it: Up at its foot, up to the top, the Truth. "?pillar=well#9-8" (or climb, roost)
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const clear = () => { dialog.t = 0; region.script.length = 0; region.wait = 0; };
const RM = new URLSearchParams(location.search).get("pillar") || "well";
let P = null;
const HANG = RM !== "well", TOWARD = RM === "well" ? "ArrowLeft" : "ArrowRight";   // (the Long Climb's and the Roost's hang: jump at them, push toward them)
const where = () => `col ${(david.x / T - roomById(RM).c0).toFixed(1)} row ${(david.y / T).toFixed(1)} climb ${region.climb && region.climb.kind} ground ${david.onGround}`;
testRun([{ n: 1, fn() { region.crawl = null; } }, { keys: [], n: 20 }, { n: 1, fn() { clear(); region.beasts.length = 0; critters.length = 0;
    P = sx.pillars.find(o => o.room === RM); const r = roomById(RM);
    log(`pillar ${!!P} wallClimb ${hasSkill("wallClimb")} top row ${P && P.top / T} side ${P && P.side}`);
    const fx = P.side === "L" ? P.x1 + 40 : P.x0 - 40;
    moveParty(fx, P.bot >= GR * T ? GR * T : P.bot + T); david.facing = P.side === "L" ? -1 : 1; snapCamera(); if (P.bot < GR * T) { david.onGround = false; david.vy = -300; } } },
  ...(HANG ? [] : [{ keys: [], n: 30 }]), { n: 1, fn() { clear(); log("at the foot: " + where()); } }, { keys: [], n: 2, snap: true },
  ...(HANG ? [{ keys: [TOWARD], n: 6 }] : [{ keys: ["ArrowUp"], n: 2 }, { keys: [], n: 2 }]), { n: 1, fn() { log("Up: " + where() + " | " + toastText); } }, { keys: [], n: 2, snap: true },
  { keys: ["ArrowUp"], n: 240 }, { n: 1, fn() { log("half way: " + where()); } }, { keys: ["ArrowUp"], n: 1, snap: true },
  { keys: ["ArrowUp"], n: 400 }, { n: 1, fn() { log("up: " + where()); } }, { keys: [], n: 40 }, { n: 1, fn() { clear(); } },
  { keys: [TOWARD], n: 4 }, { keys: [], n: 30 }, { n: 1, fn() { clear(); log("on top: " + where() + " | " + toastText); } }, { keys: [], n: 2, snap: true },
  { keys: ["ArrowUp"], n: 2 }, { keys: [], n: 90 }, { n: 1, fn() { clear(); log("through the crack: in " + region.room.id); } }, { keys: [], n: 2, snap: true },
  { n: 1, fn() { const t = region.relics.find(f => f.id === "r4_truth_" + RM + "high"); log("its Truth " + !!t + (t ? " in " + roomAt(t.x).id : "")); if (t) { moveParty(t.x, t.y); snapCamera(); } } }, { keys: [], n: 20 }, { n: 1, fn() { log("Truth taken " + regionHas("taken", "r4_truth_" + RM + "high")); clear(); } }, { keys: [], n: 2, snap: true },
  { n: 1, fn() { region.save.taken = region.save.taken.filter(k => !k.startsWith("r4_truth_" + RM + "high")); regionWrite(); } }]);
