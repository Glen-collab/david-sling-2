// (12-01) Goliath's yard: the owl flies head first
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
testRun([{ n: 1, fn() { region.crawl = null; dialog.t = 0; } }, { keys: [], n: 10 },
  { n: 2, fn() { const b = region.beasts.find(q => q.kind === "owl"); regionGo(b.x + 200, -1, () => { david.y = b.y; david.vy = 0; snapCamera(); }); } }, { keys: [], n: 20 },
  { n: 1, fn() { const b = region.beasts.find(q => q.kind === "owl"); log("cool " + b.cool + " room " + region.room.id + " owlroom " + b.room + " dy " + Math.round(david.y - b.y)); b.cool = 0; b.state = "fly"; b.t = 0; b.facing = 1; } }, { keys: [], n: 8 }, { keys: [], n: 1, snap: true }, { keys: [], n: 25, fn() { const b = region.beasts.find(q => q.kind === "owl"); log("owl " + b.state + " facing " + b.facing + " vx " + Math.round(b.vx || 0) + " x-d " + Math.round(b.x - david.x)); } }, { keys: [], n: 1, snap: true },
  { keys: [], n: 20, fn() { const b = region.beasts.find(q => q.kind === "owl"); log("owl " + b.state + " facing " + b.facing + " vx " + Math.round(b.vx || 0)); } }, { keys: [], n: 1, snap: true }]);
