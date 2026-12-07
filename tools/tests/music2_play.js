// (12-07) the music really moves: unlocked, a few seconds in this room, then the crawl's harp
startSetup = () => {}; setup.active = false; helpT = 0;
testRun([{ keys: [], n: 5 }, { n: 1, fn() { audioUnlocked = true; } }, { keys: [], n: 120 }, { n: 1, fn() {
  TEST_ERRORS.push("INFO room " + region.room.id + " wants " + music2Pick() + ", vols " + JSON.stringify(Object.fromEntries(Object.entries(m2.vols).map(([k, v]) => [k, +v.toFixed(2)]))) + " day " + dayVol.toFixed(2));
  regionCrawlStart(); } }, { keys: [], n: 40 }, { n: 1, fn() { TEST_ERRORS.push("INFO crawl harp " + (m2.crawl ? m2.crawl.src.split("/").pop() : "none") + " hushed " + regionHushed()); } }]);
