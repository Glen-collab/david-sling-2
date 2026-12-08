// (Glen 12-07) the goat path's way in: not in the pit, not on top of a hiding rock
startSetup = () => {}; setup.active = false; helpT = 0;
const GOAT_AT = +(location.search.match(/at=(\d+)/) || [0, 64])[1];
testRun([{ n: 1, fn() { const r = roomById("hills"); moveParty((r.c0 + GOAT_AT) * T, FOOT); david.facing = 1; snapCamera(); dialog.t = 0;
    const p = region.paths.find(q => q.to === "goatpath" || q.room === "hills"); TEST_ERRORS.push("INFO path " + JSON.stringify(p).slice(0, 160) + " | hides " + z5.hides.filter(h => h.room === "hills").map(h => ((h.x0 / T - r.c0).toFixed(1) + "-" + (h.x1 / T - r.c0).toFixed(1))).join(" ")); } },
  { keys: [], n: 15, snap: true }]);
