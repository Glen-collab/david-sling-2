// (12-03) each room's first pit with its edges taken off (just the hole), and where it is on screen: for mocking up
// Glen's GPT pit pictures over the real floors (tools/pit_mockups.py)
startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
const seen = new Set(), pick = region.holes.filter(h => !seen.has(h.room) && seen.add(h.room));
const steps = [{ n: 1, fn() { region.crawl = null; for (const r of REGION.rooms) if (r.dark) r.dark = 0; log("rooms with pits: " + pick.map(h => h.room).join(", ")); } }, { keys: [], n: 10 }];
const strip = () => { for (let i = region.props.length; i--;) if (/pit|^p_left|^p_right/.test(region.props[i].n)) region.props.splice(i, 1); };
for (const h of pick) steps.push({ n: 2, fn() { regionGo(h.x0 - 8 * T, 1, () => { david.y = GR * T; region.beasts.length = 0; snapCamera(); }); dialog.t = 0; } },
  { keys: [], n: 45, fn() { dialog.t = 0; toastTime = 0; strip(); } },
  { keys: [], n: 1, snap: true, fn() { log(`hole ${REGION.key} ${h.room} x0 ${Math.round(h.x0 - camX)} x1 ${Math.round(h.x1 - camX)} gr ${GR * T} camY ${Math.round(camY || 0)} w ${h.w}`); } });
testRun(steps);
