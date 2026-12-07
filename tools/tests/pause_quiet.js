// (12-07, Glen: "see if the music goes silent during pausing as well as background noises. We had to do all of that in
//  David 1") in each room named (window.PQ_ROOMS, or the first, a cave and a night room): sounds on, then Start; after a
//  second in the pause menu, anything still playing is listed. Then Resume: the room's music comes back.
startSetup = () => {}; setup.active = false; helpT = 0;
const all = new Set(); const play0 = HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play = function () { all.add(this); return play0.call(this); };
const name = a => (a.currentSrc || a.src || "?").split("/").pop().split("?")[0] + (a.loop ? "(loop)" : "");
const loud = () => [...new Set([...all, ...volumed])].filter(a => !a.paused && !a.ended && !a.muted && a.volume > 0.001).map(name);
const pick = () => { const R = REGION.rooms, f = (fn) => R.find(fn); return [...new Set([R[0], f(r => r.cave && !(r.dark >= 0.6)), f(r => r.dark >= 0.6 || r.dark === true), f(r => r.night)].filter(Boolean).map(r => r.id))]; };
const steps = [{ keys: [], n: 5 }, { n: 1, fn() { audioUnlocked = true; window.PQ = window.PQ_ROOMS || pick(); window.PQi = 0; dialog.t = 0; } }];
for (let i = 0; i < 4; i++) steps.push(
  { n: 1, fn() { const id = PQ[i]; if (!id) return; region.trans = null; david.x = (roomById(id).c0 + 8) * T; david.y = GR * T; dialog.t = 0; dialog.hold = false; } },
  { keys: [], n: 150 },
  { n: 1, fn() { if (!PQ[i]) return; window.PQbefore = loud(); } },
  { keys: ["Enter"], n: 2 }, { keys: [], n: 40 },
  { n: 1, fn() { if (!PQ[i]) return; const l = loud(); TEST_ERRORS.push("INFO " + REGION.key + "/" + region.room.id + " menu=" + Menu.active + "  playing before: " + PQbefore.join(" ") + "  |  IN PAUSE: " + (l.join(" ") || "silent")); } },
  { keys: ["Enter"], n: 2 }, { n: 1, fn() { if (Menu.active) Menu.close(); } }, { keys: [], n: 90 },
  { n: 1, fn() { if (!PQ[i]) return; TEST_ERRORS.push("INFO   after resume: " + (loud().join(" ") || "silent")); } });
testRun(steps);
