// (12-04) the gate that comes down: roll under the low gap and he's out (on to the Wilderness); walk into it and he's
//  stopped; too late and it's shut (back to the street's start)
startSetup = () => {}; setup.active = false;
const log = m => TEST_ERRORS.push("INFO " + m), say = m => log(m);
const at = (dx, shut, roll) => () => { const d = david; Object.assign(k4.run, { t: k4.run.close * shut, shut, gap: null, done: false, fail: 0, potT: 99 }); k4.pots.length = k4.throwers.length = 0; k4.grabbers.forEach(g => g.state = "miss"); d.x = k4.runGate + dx; d.y = FOOT; d.vx = 450; d.facing = 1; snapCamera(); };
const press = (k, on) => () => { keys[k] = on; };
const steps = [{ n: 1, fn() { region.save.taken = region.save.taken.filter(x => x !== "k4_escaped"); regionAdd("taken", "k4_ephod"); moveParty(roomById("escape").c0 * T + 3 * T, FOOT); snapCamera(); } }, { n: 120 },
  // 1: nearly down, he walks into it
  { n: 1, fn: at(-120, 0.8) }, { n: 40 }, { n: 1, fn() { say("walk: x " + Math.round(david.x - k4.runGate) + " done " + k4.run.done + " gap " + Math.round(k4.run.gap)); } },
  // 2: nearly down, he rolls
  { n: 1, fn: at(-150, 0.8) }, { n: 1, fn: press("ArrowDown", true) }, { n: 1, fn: press("KeyZ", true) }, { n: 2, fn: press("KeyZ", false) },
  { n: 14, snap: true }, { n: 1, fn() { keys.ArrowDown = false; say("roll: x " + Math.round(david.x - k4.runGate) + " done " + k4.run.done + " auto " + regionAutoRun()); } },
  { n: 40, snap: true }, { n: 1, fn() { say("after: x " + Math.round(david.x - k4.runGate) + " gap " + Math.round(k4.run.gap) + " room " + region.room.id); } },
  { n: 150 }, { n: 1, fn() { say("later: room " + region.room.id + " escaped " + regionHas("taken", "k4_escaped")); } }, { n: 1, snap: true },
];
testRun(steps);
