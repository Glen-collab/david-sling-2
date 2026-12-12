// (Glen 12-11) the armor-bearer on a rock face (?wall=index into region.walls): up the face, the pull-over, on top, back down
STAGE_INFO.p2 = ["armorbearer", "jonathan", "abishai", "benaiah", "asahel"];   // anyone can be tried here (?who=)
startSetup = () => {}; setup.active = false;
const log = m => TEST_ERRORS.push("INFO " + m);
const keep = () => { if (dialog.t > 0) { dialog.hold = false; dialog.t = 0; } david.hearts = david.maxHearts; };
const q = new URLSearchParams(location.search), wi = +(q.get("wall") || 0), side = +(q.get("side") || 1);
let w, fx, w0;
const st = () => `wall ${!!p2.wall}${p2.wall ? " over " + p2.wall.over : ""} y-top ${Math.round(p2.y - w.top)} x-face ${Math.round(p2.x - fx)} ground ${p2.onGround}`;
testRun([
  { n: 3 }, ...Array.from({ length: 6 }, () => ({ keys: [], n: 10, fn: keep })),
  { n: 2, fn() { if (w0 = region.walls[wi], w0.need) learnSkill(w0.need); w = region.walls[wi]; fx = side > 0 ? w.x0 : w.x1; log("wall " + wi + " room " + w.room + " h " + Math.round(GR * T - w.top));
      david.x = fx - side * 160; david.y = GR * T; if (!p2.on) p2Join(true); p2.who = q.get("who") || "armorbearer"; p2.x = fx - side * 40; p2.y = GR * T; p2.onGround = true; p2.inv = 0; p2.facing = side; snapCamera(); } },
  { keys: [], n: 10, fn: keep },
  { keys: ["Numpad8"], n: 20, fn() { keep(); log("climbing: " + st() + " need " + w.need + " has " + (w.need ? hasSkill(w.need) : "-") + " room " + (roomAt(p2.x)||{}).id + " who " + p2.who + " on " + p2.on + " region " + REGION_ON + " held " + held2("up")); } }, { keys: ["Numpad8"], n: 1, snap: true },
  { keys: ["Numpad8"], n: 15, fn() { log("a: " + st()); } }, { keys: ["Numpad8"], n: 1, snap: true },
  { keys: ["Numpad8"], n: 10, fn() { log("b: " + st()); } }, { keys: [], n: 1, snap: true },
  { keys: ["Numpad8"], n: 10, fn() { log("c: " + st()); } }, { keys: [], n: 1, snap: true },
  ...Array.from({ length: 5 }, (_, i) => [{ keys: [], n: 14, fn() { log("over " + i + ": " + st() + (p2.wall && p2.wall.over ? " frame " + p2Over(P2C()).fi : "")); } }, { keys: [], n: 1, snap: true }]).flat(),
  { keys: [], n: 40, fn() { log("on top: " + st()); } }, { keys: [], n: 1, snap: true },
]);
