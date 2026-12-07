// (12-07) every bullet on David's card can be got: each hidden find on this place's list is placed (region.relics), and
//  each story moment is one the code sets (tools/card_check.py checks those). Run on each place's stage.
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
testRun([{ keys: [], n: 10 }, { n: 1, fn() {
  const ids = new Set(region.relics.map(r => r.id)), list = REGION.card || Object.fromEntries(CARD.map(t => [t.name, t.from]));
  const all = [].concat(...Object.values(list)), finds = all.filter(([id]) => /(_truth_|_stone_|_pom_|_oil_|_key$|^sx)/.test(id));
  const missing = finds.filter(([id]) => !ids.has(id)).map(([id]) => id);
  log(REGION.key + ": " + all.length + " bullets, " + finds.length + " finds" + (missing.length ? ", MISSING " + missing.join(" ") : ", all placed"));
  log(REGION.key + " truths here: " + [...ids].filter(i => /truth/.test(i)).join(" "));
} }]);
