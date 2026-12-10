// (12-10) Glen's new men of Judah and elders at the gate: standing, then cheering / bowing once David is anointed
startSetup = () => {}; setup.active = false; helpT = 0;
const clean = () => { region.save.taken = region.save.taken.filter(k => !/^hb_/.test(k)); regionWrite(); };
const at = (room, col) => () => { const r = roomById(room); moveParty((r.c0 + col) * T, GR * T); snapCamera(); region.script.length = 0; dialog.t = 0; hb.cine = null; region.jscene = null; };
testRun([{ n: 1, fn() { clean(); regionAdd("taken", "hb_ask"); at("hebron", 40)(); } }, { keys: [], n: 10 }, { n: 1, fn: at("hebron", 40) }, { keys: [], n: 3, snap: true },
  { n: 1, fn: at("hebron", 56) }, { keys: [], n: 3, snap: true },
  { n: 1, fn() { hbCheer(hb.judah); } }, { keys: [], n: 90 }, { keys: [], n: 1, snap: true }, { keys: [], n: 300 }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { ["hb_judah", "hb_pool", "hb_chase", "hb_grave", "hb_feasted"].forEach(k => regionAdd("taken", k)); at("gate", 38)(); } }, { keys: [], n: 10 }, { n: 1, fn: at("gate", 38) }, { keys: [], n: 3, snap: true },
  { n: 1, fn() { hbCheer(hb.elders); } }, { keys: [], n: 360 }, { keys: [], n: 1, snap: true }, { n: 1, fn: clean }]);
