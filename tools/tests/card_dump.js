// (12-07) for CARD_MAP.md: each bullet, and where its find is (room name)
startSetup = () => {}; setup.active = false; helpT = 0;
testRun([{ keys: [], n: 10 }, { n: 1, fn() {
  const list = REGION.card || Object.fromEntries(CARD.map(t => [t.name, t.from])), out = { key: REGION.key, name: REGION.name, traits: {} };
  for (const k in list) out.traits[k] = list[k].map(([id, what]) => { const r = region.relics.find(q => q.id === id), room = r && REGION.rooms.find(m => r.c >= roomById(m.id).c0 && r.c < roomById(m.id).c0 + m.w);
    return [id, what, r ? (room ? room.name : "?") + (r.need ? " (hidden: " + r.need + ")" : "") : ""]; });
  TEST_ERRORS.push("INFO " + JSON.stringify(out)); } }]);
