// (12-01) Glen: "In crumbling ledges I can't get the fig cake. I can reach it but it does nothing". Jump (and leap) up to it
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const col = x => (x / T - roomById("ledges").c0).toFixed(1);
const HG = () => sx.hangs.find(q => q.room === "ledges");
const F = () => region.relics.find(f => f.need === HG().id);
testRun([{ n: 1, fn() { region.crawl = null; } }, { keys: [], n: 10 },
  { n: 1, fn() { const h = HG(); log(`hang col ${col(h.x)} y ${Math.round(h.y)} land ${Math.round(h.land)} (${((h.land - h.y) / T).toFixed(1)} rows up) find ${F() && F().art}`); moveParty(h.x, h.land); snapCamera(); dialog.t = 0; region.beasts.length = 0; } }, { keys: [], n: 20 },
  { keys: ["KeyZ"], n: 8 }, { keys: [], n: 4 }, { keys: ["KeyZ"], n: 8 }, { keys: [], n: 1, snap: true, fn() { log("jumped: y " + Math.round(david.y) + " top of head " + Math.round(david.y - david.h) + " fruit " + HG().state); } },
  { keys: [], n: 40, fn() { log("after: fruit " + HG().state + " y " + Math.round(HG().y) + " | david y " + Math.round(david.y)); } },
  { keys: ["ArrowLeft"], n: 3 }, { keys: ["ArrowRight"], n: 6 }, { keys: [], n: 20, fn() { log("walked over: taken " + regionHas("taken", F().id) + " | " + toastText); } }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { region.save.taken = region.save.taken.filter(k => !/hang/.test(k)); regionWrite(); } }]);
