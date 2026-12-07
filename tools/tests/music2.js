// (12-07) each world's music, room by room (music2.js): which track each room would play
startSetup = () => {}; setup.active = false; helpT = 0;
testRun([{ keys: [], n: 5 }, { n: 1, fn() {
  const was = region.room, out = REGION.rooms.map(r => { region.room = r; return r.id + "=" + music2Pick(); }); region.room = was;
  TEST_ERRORS.push("INFO " + REGION.key + ": " + out.join(" "));
  const missing = [...new Set(REGION.rooms.map(r => { region.room = r; return music2Pick(); }))]; region.room = was;
  Promise.all(missing.map(n => fetch((n.startsWith("audio/") ? "../assets/" : "../assets/sounds/") + n + ".mp3", { method: "HEAD" }).then(x => x.ok ? "" : n))).then(b => TEST_ERRORS.push("INFO missing files: " + (b.filter(Boolean).join(" ") || "none")));
} }, { keys: [], n: 30 }]);
