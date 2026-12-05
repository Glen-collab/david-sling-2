// (12-04) Keilah's gate that comes down (Glen's video): David in front of it, under it, behind the near wall, at each stage
startSetup = () => {}; setup.active = false;
{ let tr = region.trans; Object.defineProperty(region, "trans", { configurable: true, get: () => tr, set: v => { if (v && v.leave) return; tr = v; } }); }
const put = (dx, shut, st, gap) => () => { const d = david; k4.run.on = false; k4.run.t = k4.run.close * shut; k4.run.shut = shut; k4.run.gap = gap; k4.run.done = false; helpT = 0; k4.throwers.length = k4.pots.length = 0; k4.run.potT = 99; d.x = k4.runGate + dx; d.y = FOOT; d.vx = d.vy = 0; d.facing = 1; snapCamera(); if (st) d.state = st; for (const k in keys) keys[k] = false; };
const steps = [{ n: 1, fn() { regionAdd("taken", "k4_ephod"); region.save.taken = region.save.taken.filter(x => x !== "k4_escaped"); moveParty(roomById("escape").c0 * T + 3 * T, FOOT); snapCamera(); } }, { n: 200 }];
for (const [dx, sh, st, gap] of [[-300, 0, null, 205], [-100, 0.5, null, 120], [-45, 0.9, "roll", 84], [25, 0.9, "roll", 84], [95, 0.9, null, 84]]) steps.push({ n: 1, fn: put(dx, sh, st, gap) }, { n: 1, fn: put(dx, sh, st, gap), snap: true });
testRun(steps);
