// (Glen 12-11) the armor-bearer in the water (?room=river|pool|backway|flooded|deep): treading at the top, swimming under, the leap out
startSetup = () => {}; setup.active = false;
const log = m => TEST_ERRORS.push("INFO " + m);
const rid = new URLSearchParams(location.search).get("room") || "river";
const rm = roomById(rid), key = (k, on) => { keys[k] = on; };
const keep = () => { if (dialog.t > 0) { dialog.hold = false; dialog.t = 0; } david.hearts = david.maxHearts; if (typeof r4 !== "undefined") r4.breath = 99; if (typeof g5 !== "undefined") g5.breath = 99; };
const X = (rm.c0 + 40) * T;
testRun([
  { n: 3, fn() { regionGo ? 0 : 0; } },
  ...Array.from({ length: 6 }, () => ({ keys: [], n: 10, fn: keep })),
  { n: 2, fn() { david.x = X - 80; david.y = rm.water + 300; if (!p2.on) p2Join(true); p2.who = new URLSearchParams(location.search).get("who") || "armorbearer"; p2.x = X; p2.y = rm.water + 200; p2.vy = 0; p2.inv = 0; snapCamera(); } },
  { keys: [], n: 60, fn: keep }, { keys: [], n: 1, snap: true, fn() { log(rid + " still: swim " + JSON.stringify(p2.swim && { tread: p2.swim.tread }) + " y-water " + Math.round(p2.y - rm.water)); } },
  { keys: ["Numpad8"], n: 50, fn: keep }, { keys: [], n: 30, fn() { keep(); david.x = p2.x + 70; david.y = rm.water + 40; } }, { keys: [], n: 1, snap: true, fn() { log("up, then still: tread " + (p2.swim && p2.swim.tread) + " y-water " + Math.round(p2.y - rm.water)); } },
  { keys: ["Numpad5", "Numpad6"], n: 25, fn: keep },
  { keys: ["Numpad6"], n: 1, snap: true, fn() { log("under: tread " + (p2.swim && p2.swim.tread) + " y-water " + Math.round(p2.y - rm.water) + " x " + Math.round(p2.x - X)); } },
  { keys: ["Numpad8"], n: 50, fn: keep }, { keys: [], n: 20, fn() { log("back up: y-water " + Math.round(p2.y - rm.water)); } }, { keys: ["Numpad0"], n: 1 },
  { keys: [], n: 12 }, { keys: [], n: 1, fn() { log("leap: swim " + !!p2.swim + " vy " + Math.round(p2.vy) + " y-water " + Math.round(p2.y - rm.water)); } },
  { keys: [], n: 40 }, { keys: [], n: 1, snap: true, fn() { log("after the leap: swim " + !!p2.swim + " y-water " + Math.round(p2.y - rm.water) + " onGround " + p2.onGround); } },
]);
