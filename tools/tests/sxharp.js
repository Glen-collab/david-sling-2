// (12-01) secrets.js: the harp on the left shoulder (Q). "?harp=lamb#9-10": Ziph's lamb up on the rock, called down,
// its Truth; resting (strength back). "?harp=calm#9-8": bats in the Bat Roost, calmed. "?harp=thicket#9-12": Carmel's
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const clear = () => { dialog.t = 0; region.script.length = 0; region.wait = 0; };
const MODE = new URLSearchParams(location.search).get("harp") || "lamb";
const st = () => `state ${david.state} harp ${!!david.harp} hearts ${Math.round(david.hearts)}/${david.maxHearts}`;
const lambLog = () => sx.lambs.map(o => `${o.room} ${o.kind} ${o.state} x ${Math.round(o.x / T - roomById(o.room).c0)} y ${Math.round(o.y)}`).join(" | ");
const harpOn = [{ keys: ["KeyQ"], n: 1 }, { keys: [], n: 1 }];
let steps;
if (MODE === "calm") {
  steps = [{ n: 1, fn() { clear(); const b = region.beasts.find(q => q.room === "roost" && q.kind === "bat2"); log("bat " + !!b + " state " + (b && b.state)); moveParty(b.x + 160, sxSurfBelow(Math.floor((b.x + 160) / T), b.y - 10)); snapCamera(); } },
    { keys: [], n: 20 }, { n: 1, fn() { clear(); log("by the bat: " + st()); } }, ...harpOn, { keys: [], n: 70 },
    { n: 1, fn() { const bs = region.beasts.filter(q => q.room === "roost" && q.kind === "bat2"); log("playing: " + st() + " | bats calm " + bs.map(b => (b.calm || 0).toFixed(1)).join(",") + " | " + toastText); } }, { keys: [], n: 1, snap: true }];
} else {
  steps = [{ n: 1, fn() { clear(); const o = sx.lambs[0]; log("lambs: " + lambLog()); moveParty(o.x0 + (MODE === "lamb" ? -5 * T : -8 * T), GR * T); david.facing = 1; snapCamera(); region.beasts.length = 0; critters.length = 0; } },
    { keys: [], n: 30 }, { n: 1, fn() { clear(); log("near: " + st() + " | " + toastText); } }, { keys: [], n: 1, snap: true },
    { n: 1, fn() { david.hearts = 20; } }, ...harpOn, { keys: [], n: 20 }, { n: 1, fn() { log("sat: " + st() + " | " + lambLog()); } }, { keys: [], n: 1, snap: true },
    { keys: [], n: 60 }, { n: 1, fn() { const d = david; log("rest check: press " + fires.some(f => Math.abs(f.x - d.x) < 260 && Math.abs(f.y - d.y) < 80) + " danger " + region.beasts.filter(b => b.room === region.room.id && !b.dead && !beastAway(b) && Math.abs(b.x - d.x) < 420).map(b => b.kind).join(",") + " restT " + sx.restT.toFixed(2) + " harpT " + sx.harpT.toFixed(2) + " HPU " + HPU); } }, { n: 1, fn() { log("after 2s: " + st() + " | " + lambLog() + " | " + toastText); } }, { keys: [], n: 1, snap: true },
    ...[1,2,3,4,5,6].map(() => ({ keys: [], n: 20, fn() { log("  restT " + sx.restT.toFixed(2) + " harpT " + sx.harpT.toFixed(2) + " hearts " + david.hearts); } })), { n: 1, fn() { const o = sx.lambs[0], f = region.relics.find(q => q.need === o.id); log("after 6s: " + st() + " | " + lambLog() + " | find " + (f && `${f.kind} x ${Math.round(f.x / T - roomById(o.room).c0)} ready ${f.readyT}`)); } },
    { keys: ["ArrowRight"], n: 2 }, { keys: [], n: 30 }, { n: 1, fn() { const o = sx.lambs[0], f = region.relics.find(q => q.need === o.id); if (f) { moveParty(f.x, f.y); snapCamera(); } } }, { keys: [], n: 20 },
    { n: 1, fn() { const o = sx.lambs[0], f = region.relics.find(q => q.need === o.id); log("its Truth taken " + (f && regionHas("taken", f.id))); clear(); } }, { keys: [], n: 1, snap: true },
    // resting: away from everything, hurt, sit and play
    { n: 1, fn() { clear(); if (typeof z5 !== "undefined") { z5.guards.length = 0; z5.lookouts.length = 0; z5.caughtT = 0; } dialog.hold = false; if (region.mapOpen) bookClose(); if (david.harp) { david.harp = false; setState("idle"); } david.hearts = 20; moveParty(david.x + 6 * T, GR * T); snapCamera(); } }, { keys: [], n: 40 }, { n: 1, fn() { clear(); log("before: " + st() + " map " + region.mapOpen + " dialog " + dialog.t + " held " + dialogHeld() + " script " + region.script.length + " wait " + region.wait + " ground " + david.onGround); } },
    { keys: ["KeyQ"], n: 1, fn() { log("  q1: " + st() + " holds: " + ["w9HoldDavid", "leapHoldDavid", "p2HoldDavid", "drillHold", "updateHarpDuel", "updateSceneDavid"].map(n => n + "=" + (typeof window[n] === "function" ? !!window[n](david, 0) : "-")).join(" ") + " cave " + caveDavid(david, 0) + " code " + updateCodeEntry(david, 0) + " regionHold " + (REGION.holdDavid ? !!REGION.holdDavid(david, 0) : "-")); } }, { keys: ["KeyQ"], n: 1, fn() { log("  q2: " + st() + " l " + input.now.l + " script " + region.script.length + " wait " + region.wait.toFixed(2) + " climb " + !!region.climb + " pose " + !!region.pose + " x " + Math.round(david.x / T - region.room.c0) + " room " + region.room.id); } }, { keys: [], n: 1, fn() { log("  q3: " + st()); } }, { keys: [], n: 10 }, { n: 1, fn() { log("pressed: " + st() + " carrying " + !!david.carrying + " armored " + ARMORED() + " broken " + (typeof harpBroken === "function" && harpBroken()) + " w7 " + (typeof w7Select === "function") + " blocked " + sxHarpBlocked() + " vx " + david.vx + " lastL " + (input.now.l) + " harpAuto " + david.harpAuto); } }, { keys: [], n: 140 }, { n: 1, fn() { log("rested 5s: " + st()); } },
    { n: 1, fn() { david.harp = false; setState("idle"); beast("rat2", region.room.id, Math.floor(david.x / T) + 4, { range: 4 * T, state: "walk" }); david.hearts = 20; } }, { keys: [], n: 5 },
    ...harpOn, { keys: [], n: 90 }, { n: 1, fn() { log("rat beside him (calmed first?): " + st() + " | rat calm " + (region.beasts[region.beasts.length - 1].calm || 0).toFixed(1) + " | " + toastText); } }, { keys: [], n: 1, snap: true },
    { n: 1, fn() { region.save.taken = region.save.taken.filter(k => !/_lamb_|_truth_/.test(k) || /^r4_/.test(k)); regionWrite(); } }];
}
testRun([{ n: 1, fn() { region.crawl = null; } }, { keys: [], n: 10 }, ...steps]);
