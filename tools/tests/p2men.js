// (Glen 12-11) the mighty men as Player 2 in the story worlds; a man stands aside from his scene while he's played; Asahel gone after the chase
startSetup = () => {}; setup.active = false;
const log = m => TEST_ERRORS.push("INFO " + m);
const seen = n => { const L = [typeof h7 !== "undefined" && h7.people, typeof c6 !== "undefined" && c6.people, typeof g5 !== "undefined" && g5.people, typeof hb !== "undefined" && hb.people].filter(Boolean).flat();
  return L.filter(p => p.spr === n).map(p => !p.show || p.show()).join(","); };
localStorage.removeItem(P2_KEY); p2.on = false; p2.rejoined = true;
testRun([
  { keys: [], n: 20 },
  { keys: [], n: 1, fn() { p2Join(true); log(LEVEL_NAME + " roster " + p2Roster().join(",") + " who " + p2.who + " | abishai_idle shown " + seen("abishai_idle")); } },
  { keys: [], n: 1, fn() { p2Switch(); log("switched: " + p2.who + " | abishai_idle shown " + seen("abishai_idle") + " | asahel_idle shown " + seen("asahel_idle")); } },
  { keys: [], n: 1, fn() { p2Switch(); p2Switch(); log("now " + p2.who); } },
  { keys: [], n: 1, fn() { if (LEVEL_NAME === "9-14") region.save.taken.push("hb_chase"); log("dead? " + p2AsahelDead()); } },
  { keys: [], n: 5 }, { keys: [], n: 1, fn() { log("end who " + p2.who + " roster " + p2Roster().join(",") + " saved " + p2Saved() + " toast " + JSON.stringify(toastText)); } },
]);
