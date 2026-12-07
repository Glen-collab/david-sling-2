// (12-07) the sheep in the thicket: hidden behind the bush, its head out; two stones (or a sword stroke) free it
startSetup = () => {}; sx.told.lamb_thicket = sx.told.thicket_hit = true; setup.active = false; helpT = 0;
const tLamb = () => sx.lambs.find(o => o.kind === "thicket" && o.room === region.room.id);
testRun([{ keys: [], n: 5 }, { n: 1, fn() { const o = sx.lambs.find(q => q.kind === "thicket"); david.x = o.x0 - 330; david.y = GR * T; david.facing = 1; dialog.t = 0; } },
  { keys: [], n: 30 }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { const o = tLamb(), B = sxBushBox(o); TEST_ERRORS.push("INFO lamb " + o.state + " box " + JSON.stringify(B)); dialog.t = 0; dialog.hold = false; stones.push({ x: o.x0 - 20, y: B.y0 + 40, vx: 900, vy: 0, life: 0.5 }); } },
  { keys: [], n: 4 }, { n: 1, fn() { const o = tLamb(); TEST_ERRORS.push("INFO after one stone: " + o.state + " hits " + o.hits + " cool " + o.cool + " t " + o.t.toFixed(2) + " stones " + stones.length); dialog.t = 0; dialog.hold = false; stones.push({ x: o.x0 - 20, y: sxBushBox(o).y0 + 40, vx: 900, vy: 0, life: 0.5 }); } },
  { keys: [], n: 4 }, { n: 1, fn() { TEST_ERRORS.push("INFO after two: " + tLamb().state); } }, { keys: [], n: 40 }, { keys: [], n: 1, snap: true },
  { keys: [], n: 90 }, { n: 1, fn() { TEST_ERRORS.push("INFO then: " + tLamb().state + ", found waiting: " + region.relics.filter(f => f.need === tLamb().id).length); } }, { keys: [], n: 1, snap: true }]);
