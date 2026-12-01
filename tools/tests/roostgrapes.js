// (12-01) Glen: "I can't get these grapes in the bat roost". Under them, shoot up (bow), then a stone up; where do they land?
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const col = x => (x / T - roomById("roost").c0).toFixed(1);
const HG = () => sx.hangs.find(q => q.room === "roost");
const shootUp = [{ keys: ["ArrowUp"], n: 4 }, { keys: ["ArrowUp", "KeyB"], n: 1 }, { keys: ["ArrowUp"], n: 30 }, { keys: [], n: 2 }];
testRun([{ n: 1, fn() { region.crawl = null; arrowSet(6); if (new URLSearchParams(location.search).has("bow")) skills.add("bow"); } }, { keys: [], n: 10 },
  { n: 1, fn() { const h = HG(); log(`hang col ${col(h.x)} y ${Math.round(h.y)} land ${Math.round(h.land)} state ${h.state} bow ${hasSkill("bow")}`); moveParty(h.x - 20, h.land); snapCamera(); dialog.t = 0; region.beasts.length = 0; david.facing = 1; } }, { keys: [], n: 20 },
  { n: 1, fn() { log("doors near: " + region.doors.filter(o => o.room === "roost").map(o => o.id + "@" + col(o.x) + "," + Math.round(o.y || 0)).join(" ") + " | tunnels " + JSON.stringify(r4.tunnels.filter(o => o.room === "roost").map(o => [o.id, col(o.x), Math.round(o.y)]))); log("under: col " + col(david.x) + " y " + Math.round(david.y) + " ground " + david.onGround + " aim " + sxBowAim(david, 1) + " sling " + sxSlingAim(david, 1)); } }, { keys: [], n: 1, snap: true },
  ...shootUp, { keys: [], n: 30, fn() { log("after arrow: " + HG().state + " y " + Math.round(HG().y) + " arrows " + arrowCount()); } }, { keys: [], n: 1, snap: true },
   { keys: ["ArrowUp"], n: 4 }, { keys: ["ArrowUp", "KeyX"], n: 1 }, ...[1,2,3,4,5,6,7,8].map(() => ({ keys: ["ArrowUp"], n: 3, fn() { log("  stones " + stones.map(s => `${col(s.x)},${Math.round(s.y)} v ${Math.round(s.vx)},${Math.round(s.vy)}`).join(" ") + " aim " + JSON.stringify(sxSlingAim(david.x, david.y - 60)) + " regionAim " + (REGION.slingAim ? JSON.stringify(REGION.slingAim(david.x, david.y - 60)) : "-") + " aimUpSkill " + hasSkill("aimUp")); } })), { keys: [], n: 30, fn() { log("after stone: " + HG().state); } }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { region.save.taken = region.save.taken.filter(k => !/hang/.test(k)); regionWrite(); } }]);
