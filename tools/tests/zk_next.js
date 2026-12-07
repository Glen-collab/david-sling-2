// (12-07, Glen stuck in Ziklag: "No one here says anything") at each point in the story, what the people say, room by room
startSetup = () => {}; setup.active = false; helpT = 0;
const STEPS = [[], ["z7_sent"], ["z7_sent", "z7_burned", "z7_stones", "z7_pursue"], ["z7_sent", "z7_burned", "z7_stones", "z7_pursue", "z7_besor", "z7_bread"],
  ["z7_sent", "z7_burned", "z7_stones", "z7_pursue", "z7_besor", "z7_bread", "z7_fig_cake", "z7_raisins", "z7_egypt"], ["z7_sent", "z7_burned", "z7_stones", "z7_pursue", "z7_besor", "z7_egypt", "z7_won"]];
testRun([{ keys: [], n: 5 }, { n: 1, fn() {
  for (const st of STEPS) { region.save.taken = region.save.taken.filter(k => !/^z7_/.test(k)).concat(st); for (const f of zk.fires) f.out = st.includes("z7_pursue") && st.length > 4;
    const out = [];
    for (const id of ZK_ROOMS) { region.room = REGION.rooms.find(q => q.id === id);
      const t = region.talkers.find(o => o.p.room === id && (!o.p.show || o.p.show())); if (t) out.push(id + ": " + (typeof t.lines === "function" ? t.lines() : t.lines)[0].join(": ")); }
    TEST_ERRORS.push("INFO [" + (st.slice(-1)[0] || "start") + "]  " + out.join("  |  ")); }
} }]);
