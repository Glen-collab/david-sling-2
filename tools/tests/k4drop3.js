// (12-04) back from the Wilderness: the gate's up, the near wall see-through while he's behind it
startSetup = () => {}; setup.active = false;
const steps = [{ n: 1, fn() { regionAdd("taken", "k4_ephod"); regionAdd("taken", "k4_escaped"); moveParty(roomById("hills").c0 * T + 5 * T, FOOT); snapCamera(); } }, { n: 30 },
  { n: 1, fn() { moveParty(roomById("escape").c0 * T + 222 * T, FOOT); david.facing = -1; snapCamera(); } }, { n: 60, snap: true },
  { n: 1, fn() { david.x = k4.runGate - 40; snapCamera(); } }, { n: 10, snap: true }];
testRun(steps);
