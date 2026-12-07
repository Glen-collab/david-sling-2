// (12-07) a beaten Philistine leaves Glen's shield and spear lying where he dropped them
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
testRun([{ keys: [], n: 20 }, { n: 1, fn() { region.crawl = null; hb.cine = null; dialog.t = 0; ["jr_came", "jr_ask1"].forEach(k => regionAdd("taken", k)); region.script.length = 0; region.wait = 0; rphMen();
    const c0 = roomById("rephaim").c0; david.x = (c0 + 22) * T; david.y = GR * T; david.facing = 1; snapCamera();
    const b = region.beasts.find(b => b.room === "rephaim" && !b.ly); b.x = david.x + 150; b.y = GR * T; b.state = "run"; philHit(b, { x: b.x, y: b.y - 60, charged: true, vx: 500 }); log("state " + b.state + " gear " + (ITEM.phil_gear_drop && ITEM.phil_gear_drop.naturalWidth)); } },
  { keys: [], n: 14 }, { keys: [], n: 1, snap: true }, { keys: [], n: 40 }, { keys: [], n: 1, snap: true }]);
