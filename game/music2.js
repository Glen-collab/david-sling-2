// ---------------------------------------------------------------------------------------------------------------------
// Part Two's music, world by world and room by room (Glen 12-07: "for each world we need different sounds and music.
// For the deep caves more dark music ... Can I leave that up to you with what we have?"). All from Part One's tracks
// (assets/sounds, assets/audio: SOURCES.md). main.js updateMusic hands the stage music here while a region is on.
// A room's track: its own (rooms), else deep (a cave darker than DEEP), else cave, else night, else the world's day.
// The crawls have their own: a steady harp (crawl_harp, Part One's "Rhythmic Harp") that fades as the film comes in.
// To change one: put another track's name in its place (a name in assets/sounds, or "audio/name" for assets/audio).
// ---------------------------------------------------------------------------------------------------------------------
const MUSIC2 = {
  CRAWL: "crawl_harp", CRAWL_VOL: 0.45, CRAWL_FADE: 2.5,   // s it takes to fade out after the crawl
  DEEP: 0.6,               // a cave room this dark (room.dark) or darker takes the world's deep track
  CAVE_AMB: 0.25,          // the cave's dripping under the music, in cave rooms (the hills' birds go quiet there)
  GAIN: { theme_arete: 1.6, theme_capital: 1.35, "audio/harp_saul": 1.15 },   // (the quieter files, up to the others)
  // rooms with a roof over them (no birds), and rooms underground that aren't marked caves (no birds, the cave's dripping)
  INDOORS: { gibeah: ["halls", "harp"], nobgath: ["tribes", "court"] },
  UNDER: { jerusalem: ["jcourse", "shaft"] },
  worlds: {
    gibeah:   { day: "music_w4_gold", cave: "music_cave", deep: "theme_dream", rooms: { tower: "theme_wishes", deep: "theme_dream" } },                 // "The Shadow in the Gold": Saul's court
    ramah:    { day: "music_w1_hills", night: "theme_wishes", cave: "music_cave",                                                   // Samuel's Ramah: "Morning on the Hills"
                rooms: { rooftops: "theme_sleuth", gibgate: "theme_sleuth", field: "theme_sleuth", road: "theme_sleuth" } },        // creeping out of Gibeah by night
    nobgath:  { day: "music_day_b", cave: "music_cave",                                                                             // Nob, the priests' town: Harp's Dance
                rooms: { gathroad: "theme_capital", grove: "theme_capital", gath: "theme_capital", streets: "theme_capital", court: "theme_capital",
                         goliath: "theme_capital", giantyard: "theme_wraith" } },                                                   // Gath, the Philistine city
    adullam:  { day: "music_cave", cave: "music_cave", deep: "theme_dream" },                                                       // the deep caves: the darkest theme
    keilah:   { day: "music_w3_march", night: "theme_sleuth" },                                                                     // "Dusty March" to the threshing floors; out by night
    ziph:     { day: "theme_explore", rooms: { thicket: "theme_search", wadi: "theme_search" } },                                   // hunted in the wilderness
    engedi:   { day: "music_w2_rocks", cave: "music_cave", rooms: { inner: "theme_dream" } },                                       // "Beyond the Rocks"; the inner cave, where Saul came in
    carmel:   { day: "music_day_a", rooms: { road: "theme_arete", valley: "theme_arete" } },                                        // shearing time; then David's march on Nabal
    w7:       { day: "music_night",                                                                                                 // Hachilah: Saul's camp asleep
                rooms: { aphek: "theme_capital", road: "theme_capital", ziklag: "audio/harp_saul", negev: "theme_arete", besor: "theme_arete", field: "theme_arete", camp: "theme_arete" } },   // Ziklag burned, then the chase
    hebron:   { day: "music_day_b", rooms: { gibeon: "music_w3_march", chase: "music_w3_march" } },                                 // the king's town; the war with Abner
    jerusalem:{ day: "theme_search", rooms: { jcourse: "theme_dream", shaft: "theme_dream", gorge: "theme_wishes", zion: "theme_wraith", citadel: "theme_wraith",
                rephaim: "music_8_stone", grove: "music_8_stone" } },                                                               // the watercourse, the stronghold, Rephaim
  },
};
const m2 = { tracks: {}, vols: {}, amb: null, ambVol: 0, crawl: null };
function m2Audio(name) {
  if (!m2.tracks[name]) { const src = name.startsWith("audio/") ? `../assets/${name}.mp3` : `../assets/sounds/${name}.mp3`;
    m2.tracks[name] = Object.assign(new Audio(`${src}?v=${window.BUILD || 0}`), { loop: true, volume: 0, _music: true }); m2.vols[name] = 0; }
  return m2.tracks[name];
}
const m2Room = () => (typeof region !== "undefined" && region.room) || {};
const m2In = (L, r) => (L[REGION.key] || []).includes(r.id);
const m2Cave = r => !!r.cave || m2In(MUSIC2.UNDER, r);
function music2Pick() {
  const w = MUSIC2.worlds[REGION.key] || {}, r = m2Room(), dark = typeof r.dark === "number" ? r.dark : r.dark ? 1 : 0;
  if (w.rooms && w.rooms[r.id]) return w.rooms[r.id];
  if (r.cave && dark >= MUSIC2.DEEP && w.deep) return w.deep;
  if (r.cave || dark >= MUSIC2.DEEP) return w.cave || "music_cave";
  if (r.night) return w.night || "music_night";
  return w.day || "music_day_a";
}
const music2Quiet = () => { const r = m2Room(); return !!(m2Cave(r) || r.night || r.dark || m2In(MUSIC2.INDOORS, r)); };   // main.js: no birds in here
function music2Update(dt, level) {   // main.js updateMusic: level 0..1 (0 in a fight, under the Journal, in a film)
  const want = level > 0 ? music2Pick() : null; if (want) m2Audio(want);
  for (const n in m2.tracks) m2.vols[n] = fadeLoop(m2.tracks[n], m2.vols[n], n === want ? level * TUNE.THEME_MUSIC_VOLUME * (MUSIC2.GAIN[n] || 1) : 0, dt, 0.4);
  const cave = m2Cave(m2Room()) && level > 0;
  if (cave && !m2.amb) m2.amb = Object.assign(new Audio(`../assets/sounds/ambience_cave.mp3?v=${window.BUILD || 0}`), { loop: true, volume: 0 });
  if (m2.amb) m2.ambVol = fadeLoop(m2.amb, m2.ambVol, cave ? MUSIC2.CAVE_AMB : 0, dt, 0.3);
}
function music2Crawl(on) {   // region.js regionCrawlFrame: on as the crawl opens, off as it ends (it fades by itself, into the film)
  if (on) { if (m2.crawl || !audioUnlocked) return;
    m2.crawl = Object.assign(new Audio(`../assets/sounds/${MUSIC2.CRAWL}.mp3?v=${window.BUILD || 0}`), { loop: true, volume: 0, _music: true });
    m2.crawl.play().catch(() => {}); const a = m2.crawl, t0 = performance.now();
    a._up = setInterval(() => { a.volume = Math.min(MUSIC2.CRAWL_VOL, (performance.now() - t0) / 1500 * MUSIC2.CRAWL_VOL); if (a.volume >= MUSIC2.CRAWL_VOL) clearInterval(a._up); }, 50); return; }
  const a = m2.crawl; if (!a) return; m2.crawl = null; clearInterval(a._up);
  const v0 = a.volume, t0 = performance.now();
  const iv = setInterval(() => { const k = (performance.now() - t0) / 1000 / MUSIC2.CRAWL_FADE; a.volume = Math.max(0, v0 * (1 - k)); if (k >= 1) { clearInterval(iv); a.pause(); } }, 50);
}
