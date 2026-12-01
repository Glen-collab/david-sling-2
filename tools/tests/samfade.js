// (12-01) Samuel, after "Come up to Naioth": turns, a few steps, fades out
startSetup = () => {}; setup.active = false; R2.SIGHT = R2.SIGHT_LOW = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const A = () => { dialog.hold = false; dialog.t = 0; };
testRun([{ n: 1, fn() { region.crawl = null; } }, { keys: [], n: 10 },
  { n: 3, fn() { A(); for (const r of REGION.rooms) regionAdd("explored", r.id); region.save.taken = region.save.taken.filter(k => k !== "r2_samuel"); r2.story.samuel = "ramah";
      regionGo(r2.samX - 300, 1, () => { david.y = GR * T; snapCamera(); }); } },
  { keys: [], n: 30 }, { keys: ["ArrowRight"], n: 30 }, { keys: [], n: 20, fn() { log("scene: script " + region.script.length + " samuel " + r2.story.samuel); } },
  ...[1, 2].map(() => ({ n: 30, fn: A })),
  { keys: [], n: 18, snap: true, fn() { log("fading: " + r2.story.samuel + " t " + (r2.samT || 0).toFixed(2)); } },
  { keys: [], n: 40, snap: true, fn() { log("after: " + r2.story.samuel); } }]);
