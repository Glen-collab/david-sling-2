// World 9: Jerusalem (2 Samuel 5:6-10; Joshua 15:63). Its own stage ("#9-15", saved as "jerusalem", Glen 11-27: "make these
// their own individual worlds"); loaded after hebron.js and before region.js, which takes JER as its REGION. It borrows
// Hebron's helpers (hbPerson, HB_SAY, hbCine) for its people and cut scenes, none of its rooms.
//   Below Jerusalem (the Jebusites laugh from the walls, 5:6; "let him go up to the watercourse", 5:8) -> the Gorge (the
//   Leap of Faith, leap.js's test stage brought in: a bridge no one can see, found only by walking out on it; Glen 11-25:
//   "let's have it not show up and then after he throws sand on it and it shows up in the cut scene, then we see it")
//   -> the Watercourse (up the shaft into the city, the water rising behind him) -> the Stronghold of Zion (5:7, 9-10).
// Glen 11-25: the leap "before he enters the water shaft"; "use existing [art] now". The valley of Rephaim
//   (5:17-25) is rephaim.js; then the ark (6).

const JR = {
  WALK: 150,                   // (Glen's fortress wall: the wall-walk behind its battlements, px down from its top; the Jebusites stand there)
  WALL_Y: 236,                 // (px above the ground line: where the Jebusites stand on the wall's battlements)
  GORGE: [24, 22],
  COURSE_GROUND: { IMG: "w8/hebron/chase/near.png", K: 0.62 },        // (Glen 11-27: "have the ground still ... it will look like he is floating": its bottom at the screen's)
  COURSE_AT: 21,               // (Under the Stronghold: the column of the watercourse's mouth in Glen's painting, where David sees it)
  WALL: { AT: 20, BOT: 30, ON: 16 },   // (Glen's wall: its left end's column, its bottom below the ground line (px), how far down from its top edge the Jebusites stand)
  CLIFF: { K: 0.7, LIP_L: 520, LIP_R: 60, TOP: 56, PAD: 70 },   // (his two cliffs: their scale, where each one's lip is in its picture (px), how far down the top is the ground)
  SHAFT_ART: { far: "w8/jerusalem/shaft/far.jpg", pillar: "w8/jerusalem/shaft/pillar.png", near: "w8/jerusalem/shaft/near.png" },
  SHAFT: { PILLAR_K: 0.8, PILLAR_IN: 106, DIM: 0.22 },   // (the pillars' scale, how far in from the room's sides; the cave dimmed so the ledges stand out)             // (the gorge: its first column, how wide; the hidden bridge spans all of it)
  BRIDGE: { K: 1, UP: 6, IN: 90 },     // (the bridge (Glen's rock): its scale, and how far its top stands above the ground line, px)
  REVEAL_IN: 6,                // (px: a stone is there only once his middle is this far out over it, and only to a WALK)
  FALL_FADE: 0.9,              // (s: the dark after a fall)
  END_AT: 4,                   // (columns past the bridge: Glen's sand toss plays)
  GLOW_T: 2.2,                 // (s: the bridge glows gold as the film ends)
  // the watercourse: the water starts rising once he's off the floor; it catches him if it's this far over his feet
  WATER: { RATE: 65, START: 90, LAG: 1.2, CATCH: 60, FADE: 0.9 },
  // (Glen 11-27: "too many blocks ... I stayed in the middle and just double jumped the whole time"; "I like the falling
  //  rocks idea. Reminds me of Donkey Kong") the watercourse: three sheer climbs up the pillars (each too tall to jump),
  //  short runs of ledges between them; Jebusites at the top throw rocks that roll down the ledges and drop off their ends
  //  (a stone breaks one); drive them off with the sling to get out at the top. LEDGES: [size, x (px from the room's
  //  left), surface y]; FACES: [x0, x1, top, bottom] (px): the climbs (the pillars' inner faces; bottom: down to where
  //  the pillar stops him as a wall (jrPillars), none where the tiles are solid; from: no lower than this does its climb
  //  start, its own ledge: not straight up a pillar from the floor or the first ledge, past the rest)
  CLIMB: {
    LEDGES: [["l", 0, 140], ["m", 360, 70], ["m", 630, 0], ["m", 884, -70],
             ["l", 1025, -540], ["m", 760, -600], ["m", 480, -660], ["m", 216, -720],
             ["l", 0, -1170], ["l", 360, -1240], ["l", 790, -1240]],
    MID: 6, TOP: 9, JEB: 10,   // (which ledge: halfway (where the water starts you again), the way out, the Jebusites')
    FACES: [[0, 216, 140], [1080, 1296, -540, 0, -70], [0, 216, -1170, 140, -720]],   // (on the tiles: the pillars solid down by the floor)
    JEB_AT: [40, 210], JEB_HP: 3, JEB_K: 0.93, THROW_LEAD: 0.7,   // (the two Jebusites on their ledge (px in from its left), stones each, their size)
    // (Glen 11-27: "These guys look mini ... the mouth of the tunnel as another layer so it looks like rocks are being
    //  thrown down the hole? We don't need to see people there ... David will go behind the new mouth hole and to the
    //  next room") the Jebusites unseen: their rocks come out of his tunnel mouth (drawn in front of David), and from
    //  either top ledge he walks in behind it, into the city. X: its middle (px from the room's left), Y: its foot line,
    //  SPAN: how near its middle he goes in, OUT: where along it the rocks come out (px from its middle, to each side),
    //  DROP: how high over the top ledges they come out (behind his rim). IMG: his "shaft far mouth_overlay", the cave's
    //  top with the opening cut out: drawn over the far picture, in front of David
    MOUTH: { IMG: "w8/jerusalem/shaft/mouth.png", X: 710, Y: -1240, SPAN: 110, OUT: 30, DROP: 110, CUT: [-1410, -1345] },
    // (CUT: only his rim's top is in front, fading out between these y's: over David's head on the top ledges; its sides,
    //  down over the third pillar and its ledge, stay behind, as in the far picture)
    ROCK: { EVERY: 2.3, FIRST: 1.2, R: 17, ROLL: 210, GRAV: 1500, THROW_VX: 130, THROW_VY: -260 },
  },
  // (Glen 11-27: "Isn't there a battle or something when we get to Zion?") the stronghold taken (1 Chronicles 11:6):
  //  Jebusite spearmen in the street (the wall's guards, the skirmisher's ways: sling or sword, and he runs), archers on
  //  the roofs (the shield turns their arrows; hit them as they rise to draw), slingers on the citadel wall at the end
  //  (the same). All driven off: the stronghold is David's. Columns from the room's left
  ZION: {
    SPEAR: [[16, 4], [23, 3], [30, 3]], SPEAR_HP: 3, SPEAR_K: 0.8,
    // (Glen 12-04: his mud-brick houses, "to replace those other ones that looked fake": tools/cut_houses.py) [column,
    //  which, px from its top down to the roof you'd stand on (null: a sloped roof, none)]; an archer behind the flat ones
    HOUSES: [[10, 1, 16], [19, 2, null], [28, 3, 24], [37, 4, null], [46, 5, 26]],
    ARCHERS: [10, 28], ARCH_HP: 2, ARCH_K: 0.9, ARCH_Y: 14, ARCH_UP: 40,   // (Glen 11-30 "need to move up higher"; 12-04 "they look like they are cut in half instead of on the house": standing on the roof, px of him over it)
     // (his clip (waist-up): its foot this far under the roof line)
    // (Glen 11-27: "After the stronghold of Zion the wall is mid range so the guys on top look large ... then we go to the
    //  wall which looks like the 'below jerusalem' wall again and fight guys on the ground and on the wall there, then at
    //  the gate David hits the up arrow and it goes to the cut scene") the gate of the stronghold: his fortress wall up
    //  close; slingers on its wall-walk (waist-up over the cornice at COVER), spearmen in front of it; GATE: its doors'
    //  columns, where Up goes in
    //  (Glen 11-30: "hiding behind the castle top of the wall so we don't see their legs and they just hurl rocks and
    //  spears and bows and arrows down ... instead of having them run away lets just have them fade out when hit")
    //  WALL: [column, kind] on the wall-walk: "sling", "arch", "wspear" (his three clips); GROUND: his spearman at
    //  attention, who throws ("This standing at attention one can go on the ground")
    CITADEL: { GROUND: [17, 31], WALL: [[12, "sling"], [22.1, "arch"], [28.3, "wspear"], [38.5, "sling"], [43.6, "arch"]],   // (at his crenels)
      COVER: 122, MERLON: 150, GATE: [46, 56] },   // (COVER: their belts; MERLON: the wall-walk, the battlements drawn back over them down to it)
    SLING_HP: 2, DOWN: 190,   // (DOWN: px they sink behind cover between shots: all of him out of sight)
    JEB_K: 1.0, WAIST: 112,   // (his clips' size (David's is 1); WAIST: sheet px from his feet up to his belt, under the cover line)
    GSPEAR_HP: 3, G_NEAR: 11, G_WAIT: [1.4, 2.4], G_RISE: 1.5,   // (the ground spearman: tiles: he throws when you're this near; s between; s to throw)
    FADE: 0.8,                 // (s: hit for the last time, he fades where he stands)
    HIDE: [1.6, 2.6], RISE: 1.1, NEAR: 15,   // (s down behind cover between shots; s up drawing/whirling (hit him then); tiles: in range)
    SHOT: { ARROW: 620, STONE: 520, SPEAR: 540, GRAV_A: 420, GRAV_S: 700, GRAV_P: 360, BLOCK: 46 },
  },
};
const jr = { found: {}, stand: null, fade: 0, falls: 0, shown: null, ended: false, film: false, water: null, cp: null, top: null, mid: null, jeb: [],
  ledges: [], rocks: [], throwers: [], rockT: 0, rockSide: 0, foes: [], shots: [], battle: false, won: false };
const jrHas = id => hbHas(id);
const JR_ROOMS = ["jvalley", "jcourse", "gorge", "shaft", "zion", "citadel"];

// (Glen 11-27: "Let's start Hebron in only Hebron levels, and start Jerusalem in only Jerusalem levels"; "make these
//  their own individual worlds") World 9, its own stage ("#9-15") and its own save: the walls to the ark
const JER = {
  key: "jerusalem", name: "Jerusalem", start: "jvalley", strCap: HEB.strCap,
  carry: [...HEB.carry, "hebron"],   // (what he earned before, Hebron's too)
  steps: [], entries: [], ownPage: false,
  verse: ["Your mercy reaches to the heavens", "Your truth reaches to the skies", "Be exalted, O God, above the heavens", "Let Your glory fill the earth"],   // (12-07: the song's Outro, kept for Jerusalem: SONG_PSALM57.md)
  rooms: [
  // (Glen 11-27: "fortress_wall" with the door, its floor painted in for David to run on) the room his wall's width
  { id: "jvalley", name: "Below Jerusalem", w: 64, bg: "w4_1", mx: 0, my: 4, mw: 2,
    get right() { return jrHas("jr_taunt") ? "jcourse" : null; },
    far: "w8/jerusalem/jvalley/far", fort: "w8/jerusalem/jvalley/fortress_wall.png" },   // (drawn at the ground line: jrValleyWall)
  // (Glen 11-27: "I like this pic because we can see the watercourse in there ... David noticing the water course") his
  //  one painting of the stronghold from below, the watercourse's mouth in the rock under it: not repeated
  { id: "jcourse", name: "Under the Stronghold", w: 60, bg: "w4_1", mx: 2, my: 4, mw: 1, left: "jvalley",
    get right() { return jrHas("jr_course") ? "gorge" : null; },
    art: "w8/jerusalem/course.jpg", ground: null },   // (his ground strip from below the walls laid over its foot: jrCourseGround)
  { id: "gorge", name: "The Gorge Below the City", w: 80, bg: "w4_1", mx: 3, my: 4, mw: 2, left: "jcourse",
    get right() { return jr.ended || jrHas("jr_leap") ? "shaft" : null; },
    far: "w8/jerusalem/gorge/far", floor: "w8/jerusalem/gorge/near.png" },   // (Glen 11-26: his rocky edge as the floor (the gorge cut out of it), his two cliffs at its edges: jrCliffs)
  { id: "shaft", name: "The Watercourse", w: 36, up: 44, inL: 7, bg: "w4_1", mx: 5, my: 2, mw: 1, mh: 3, left: "gorge",
    shaft: true, ground: "pebbles" },   // (Glen 11-26: his cave looking up, stone pillars at its sides, roots at its foot: jrShaftBack)
  { id: "zion", name: "The Stronghold of Zion", w: 60, bg: "w4_1", mx: 6, my: 2, mw: 2,
    get right() { return jrHas("jr_street") ? "citadel" : null; },   // (the street fight first)
    far: "w8/jerusalem/zion/far", mid: "w8/jerusalem/zion/mid.png", midY: 386, near: "w8/jerusalem/zion/near.png", nearK: 0.8 },   // (Glen 11-26, Gemini)
  { id: "citadel", name: "The Gate of the Stronghold", w: 64, bg: "w4_1", mx: 8, my: 2, mw: 2, left: "zion",
    far: "w8/jerusalem/zion/far", fort: "w8/jerusalem/jvalley/fortress_wall.png" },   // (his fortress wall up close, its gate: jrValleyWall)
  ],
  spreads: [
  { id: "js_zion", when: "jx_zion", title: "Jerusalem",
    entry: ["The Jebusites laughed at us from their walls: even the blind and the lame could keep us out. The way in was hidden, under the ground, and I could only find it one step at a time. Now the stronghold of Zion is the LORD's city, and mine to keep for Him.", "2 Samuel 5:6-10"],
    psalm: { ref: "Psalm 122", text: "I was glad when they said to me, “Let’s go to the LORD’s house!” Our feet are standing within your gates, Jerusalem! (122:1-2)" } },
  // (Glen 11-25: his two clips "for the end of the game") the ark comes into the city: his last page
  { id: "js_ark", when: "jx_ark", title: "The Ark Comes Home", final: true,
    entry: ["The ark of the LORD has come into Jerusalem, with shouting and the sound of the trumpet, and I danced before the LORD with all my might. Through the caves and the long years of running, He kept every promise. My heart is steadfast.", "2 Samuel 6:12-15"],
    psalm: { ref: "Psalm 24", text: "Lift up your heads, you gates! Be lifted up, you everlasting doors, and the King of glory will come in. (24:7)" } },
  ],
};
HEB.pitPic = "w8/jerusalem/gorge_pit.png";   // (Glen 11-27: his dark pit down Hebron's pits too)

// Jerusalem's hooks (Hebron's helpers for its people, cut scenes and words; none of its rooms)
Object.assign(JER, {
  build: R => { for (const k of ["people", "follow", "tribes", "foods", "table"]) hb[k].length = 0; hb.cine = null; hb.lament = null; hb.carry = null; hb.grave = null; hb.crown = false; jrBuild(R); },
  holdDavid: d => hbHold(d), drawDavid: (d, x, y) => hbDrawDavid(d, x, y),
  enter: r => { hbEnter(r); jrEnter(r); },
  update: (dt, r) => { hbUpdate(dt, r); jrUpdate(dt, r); },
  draw: camX => { hbDraw(camX); jrDraw(camX); },
  drawFront: camX => { hbDrawFront(camX); jrDrawFront(camX); },
  drawOver: () => { jrDrawOver(); hbDrawOver(); },
  backdrop: (r, camX) => !!r.shaft && jrShaftBack(r, camX),   // (the watercourse: Glen's tall cave)
  afterMid: (r, camX) => jrAfterMid(r, camX),
  stoneHits: s => jrStoneHits(s) || jrFoeHit(s),
  // (Glen 11-27: "I see sediment on the floor of the watercourse": the ground's tiles showed where his floor's end fades)
  //  the watercourse's floor laid a few tiles wider than the room, its ends off past the pillars
  floor: (r, camX) => r.fort ? jrValleyWall(r, camX) : r.shaft ? r4Floor(Object.assign(Object.create(r), { c0: r.c0 - 4, w: r.w + 8 }), camX) : !!r.ground && r4Floor(r, camX),
  pitFall: () => jrPitFall(),
  pitPic: "w8/jerusalem/gorge_pit.png",   // (Glen 11-27: his dark pit: region.js drawPitPic)
});

// ---------------------------------------------------------------------------------------------------------------------
function jrBuild(R) {
  // (Glen 11-27: back in after the end "it just ends ... nothing to do. David is just there with another guy") once the
  //  stronghold is won, Jerusalem plays again from the walls: its story flags off (jx_: what stays won, the map's tick
  //  and the Journal's pages), back to the valley
  { const S = region.save;
    if ((S.taken || []).includes("jr_ark")) {   // (all of it won, the ark in; 12-04: Rephaim comes after the stronghold, so jr_end alone carries on from there)
      for (const [a, b] of [["jr_end", "jx_zion"], ["jr_ark", "jx_ark"]]) if (S.taken.includes(a) && !S.taken.includes(b)) S.taken.push(b);
      S.taken = S.taken.filter(k => !/^jr_/.test(k));
      if (!S.atRoom || JR_ROOMS.includes(S.atRoom)) { S.atRoom = "jvalley"; S.atOff = 3; S.at = 0; }
      regionWrite();
    } }
  jr.found = {}; jr.stand = null; jr.shown = null; jr.ended = false; jr.water = null; jr.cp = null; jr.jeb.length = 0;
  const P = hbPerson;
  ["w8/jerusalem/jvalley/wall.png", "w8/jerusalem/jvalley/fortress_wall.png", "w8/jerusalem/gorge/bridge.png", "w8/jerusalem/gorge/cliff_l.png", "w8/jerusalem/gorge/cliff_r.png", "w8/jerusalem/gorge_pit.png"].forEach(roomImg);   // (drawn by jrAfterMid, not as a room layer)
  // -- Below Jerusalem: the walls, the Jebusites on them
  let c = R("jvalley");
  { const rm = "jvalley", X = k => (c + k) * T;
    ground(c, c + 63);
    for (const [k, spr, dir] of [[30, "jeb_laugh", -1], [36, "jeb_laugh", -1], [44, "jeb_idle", -1], [52, "jeb_idle", -1]]) {   // (Glen's Jebusites, 12-06)
      const p = P(rm, spr, X(k), dir, null, JR.CLIMB.JEB_K); p.y = JR.WALK; jr.jeb.push(p);
    }
  }
  // -- Under the Stronghold: his painting; David sees the watercourse
  c = R("jcourse");
  ground(c, c + 59);
  // -- The Gorge: the Leap of Faith. No bridge you can see
  c = R("gorge");
  { const rm = "gorge", [g0, gw] = JR.GORGE;
    ground(c, c + 79);
    rHole(rm, c + g0, gw).pad = JR.CLIFF.PAD;   // (his dark drawn wider, its ends under the cliffs: no hard stop)
    region.props = region.props.filter(p => !(p.room === rm && /^p_(left|right)$/.test(p.n)));   // (Glen 11-26: his cliffs are its edges, not the pit kit)
    jr.g0 = c + g0; jr.g1 = c + g0 + gw - 1;
    if (jrHas("jr_leap")) for (let k = jr.g0; k <= jr.g1; k++) jrStone(k, true);   // (crossed before: the sand still shows it)
  }
  // -- The Watercourse: up the shaft, ledges zigzagging to the top
  c = R("shaft");
  { const rm = "shaft"; Object.assign(KIT, R4_KIT);   // (World 4's ledges: adullam.js adds them only in its own build)
    ground(c, c + 35);
    ["w4/floor_pebbles.png", ...Object.values(JR.SHAFT_ART)].forEach(roomImg);
    const C = JR.CLIMB, x0 = c * T;
    jr.ledges = C.LEDGES.map(([size, x, y]) => r4L(rm, "pale", size, x0 + x, y));
    jr.mid = jr.ledges[C.MID]; jr.top = jr.ledges[C.TOP];
    platAt(c + 29, jr.ledges[3].y, 1); platAt(c + 6, jr.ledges[7].y, 1);   // (their ends right up to the faces: he stands at the pillar, not off the end)
    for (const [a, b, top, , from] of C.FACES) region.walls.push({ room: rm, x0: x0 + a, x1: x0 + b, top, from, need: "wallClimb" });
    const solid = (k, w, r0) => { block(c + k, r0, w, GR - r0, 6); for (let i = 0; i < w; i++) for (let q = r0; q < GR; q++) artSolid.add((c + k + i) + "," + q); };
    solid(0, 6, Math.ceil(C.FACES[0][2] / T)); solid(30, 6, 0);   // (the pillars, solid where they stand on the floor)
    const jl = jr.ledges[C.JEB];
    const M = C.MOUTH; roomImg(M.IMG);
    jr.throwers = [-1, 1].map((dir, i) => ({ x: x0 + M.X + dir * M.OUT, y: M.Y - M.DROP, hp: 1, flash: 0, t: i * 0.7, throwT: 0, gone: 0, dir, unseen: true }));   // (out of the mouth, each way in turn)
    jr.rocks = []; jr.rockT = C.ROCK.FIRST; jr.windup = null;
  }
  // -- The Gate of the Stronghold: his wall up close (its foes: jrZionFoes)
  ground(R("citadel"), R("citadel") + 63);
  // -- The Stronghold of Zion
  c = R("zion");
  { const rm = "zion", X = k => (c + k) * T;
    ground(c, c + 59);
    campfire(c + 4, GR - 1);   // an olive press (the save point)
    const Z = JR.ZION;
    P(rm, "abishai_idle", X(2), 1); jr.joab = P(rm, "joab_idle", X(11), 1, null, 1);   // (Glen's Joab, 12-06)
    for (const [k, n, roof] of Z.HOUSES) { const h = "w4_mudhouse_" + n; KIT[h] = KIT[h] || W4_HOUSE[n - 1]; kitImg(h); rDeco(rm, h, c + k);
      if (roof != null) platAt(c + k - 3, jrRoofY(k), 7); }   // (a flat roof to stand on)
    jrZionFoes(c);
  }
}
// Glen's houses' sizes (assets/rooms/w4/kit/kit.json), and where a house's flat roof is (px), by its column
const W4_HOUSE = [{ w: 322, h: 230 }, { w: 348, h: 267 }, { w: 312, h: 354 }, { w: 388, h: 261 }, { w: 291, h: 389 }];
function jrRoofY(k) { const [, n, roof] = JR.ZION.HOUSES.find(h => h[0] === k); return FOOT - W4_HOUSE[n - 1].h + roof; }
// the battle's men (not once the stronghold's been taken): the spearmen (region.js's skirmishers), the archers, the slingers
function jrZionFoes(c) {
  const X = k => (c + k) * T, Z = JR.ZION, C = Z.CITADEL, cc = roomById("citadel").c0, XC = k => (cc + k) * T;
  region.beasts = region.beasts.filter(b => !((b.room === "zion" || b.room === "citadel") && b.kind === "phil"));
  region.philTold = region.philFled = true;   // (not the Philistines' words)
  // (Glen 11-30) his spearman at attention, on the ground: he throws his spear when you come near
  const spear = (rm, x) => jr.foes.push({ room: rm, kind: "gspear", x, y: GR * T, hp: Z.GSPEAR_HP, st: "hide", t: 0, wait: 0.15 + Math.random() * 0.6, pace: 0.8 + Math.random() * 0.45, t0: Math.random() * 4, flash: 0, gone: 0 });
  jr.foes = []; jr.shots = []; jr.battle = false; jr.battleOn = false; jr.won = jrHas("jr_end"); jr.inGate = false;
  if (jr.won) return;
  if (!jrHas("jr_street")) {   // the street: spearmen, archers over the roofs
    for (const [k] of Z.SPEAR) spear("zion", X(k));
    for (const k of Z.ARCHERS) jr.foes.push({ room: "zion", kind: "arch", x: X(k) + T / 2, y: jrRoofY(k) - Z.ARCH_UP, cut: jrRoofY(k), hp: Z.ARCH_HP, st: "hide", t: Math.random(), flash: 0, gone: 0 });
  }
  // the gate: spearmen in front of the wall; slingers, archers and spear throwers behind its top
  for (const k of C.GROUND) spear("citadel", XC(k));
  for (const [k, kind] of C.WALL) jr.foes.push({ room: "citadel", kind, x: XC(k), y: C.COVER, hp: kind === "arch" ? Z.ARCH_HP : Z.SLING_HP, st: "hide", t: Math.random() * 1.5, flash: 0, gone: 0 });
}
// a stone of the bridge: there to stand on (seen: the sand has shown it)
function jrStone(c, seen = false) {
  if (jr.found[c] === undefined) { jr.found[c] = seen ? JR.GLOW_T : -1; platAt(c, GR * T, 1); }
  else if (seen && jr.found[c] < 0) jr.found[c] = 0;
}
const jrGround = c => isSolid(c, GR) || jr.found[c] !== undefined;

function jrEnter(r) {
  if (r.id === "gorge" && !jrHas("jr_leap")) hbTell("gorge", "The watercourse is across the gorge (right). There's no bridge.");
  if (r.id === "shaft" && !jrHas("jr_end")) hbTell("shaft", "Up the watercourse, into the city! Climb fast: the water rises behind you.");
}

function jrUpdate(dt, r) {
  const d = david, free = hbFree();
  for (const k in jr.found) if (jr.found[k] >= 0) jr.found[k] += dt;
  if (jr.fade > 0) jr.fade = Math.max(0, jr.fade - dt);
  // Below Jerusalem: the Jebusites laugh (5:6); David: the watercourse (5:8)
  if (r.id === "jvalley" && !jrHas("jr_taunt") && free && !hb.cine) jrTaunt();
  if (r.id === "jcourse" && !jrHas("jr_course") && !jr.coursing && free && !hb.cine && d.x > (r.c0 + JR.COURSE_AT - 4) * T) jrCourse();
  if (r.id === "gorge") jrGorge(dt, d, free);
  if (r.id === "shaft") jrShaft(dt, d, free);
  // (Glen 11-27: "what do I do at this room? I killed everyone?") back at Zion's olive press, the battle not won: it
  //  starts again (it only started coming up out of the watercourse, so the archers stayed down and it couldn't be won)
  if (r.id === "zion" && !jrHas("jr_street") && !jr.won && !jr.battleOn && !jr.battle && !region.trans && free && !hb.cine && !region.script.length) jrZionBattle();
  if (r.id === "citadel" && !jr.won && !jr.battle && !region.trans && free) { jr.battle = jr.battleOn = true;
    hbTell("citadel", "Jebusites on the wall, and spearmen at the gate! Your shield (G) toward them; hit the ones on the wall as they rise."); }
  if ((r.id === "zion" || r.id === "citadel") && !jr.won) jrBattle(dt, d);
  else if (r.id === "citadel") for (const f of jr.foes) if (f.hp <= 0) f.gone += dt;   // (the last ones still fade once it's won)
  // the gate, once they've all run: Up at it, and in (5:7)
  if (r.id === "citadel" && jr.won && !jrHas("jr_end") && !jr.inGate && free && d.onGround) {
    const [g0, g1] = JR.ZION.CITADEL.GATE, at = d.x > (r.c0 + g0) * T && d.x < (r.c0 + g1) * T;
    if (at && pressed("up")) { jr.inGate = true; jrZion(); }
  }
  if (r.id === "citadel" && jrHas("jr_end") && free && !region.trans && d.onGround && pressed("up")   // (won, and left before the valley: Up at the gate again)
    && d.x > (r.c0 + JR.ZION.CITADEL.GATE[0]) * T && d.x < (r.c0 + JR.ZION.CITADEL.GATE[1]) * T) rphGo();
}

function jrTaunt() {
  rPlay([
    hbCine("Jerusalem", "The city of the Jebusites"),
    { fn() { david.vx = 0; david.facing = 1; } }, { wait: 2 },
    HB_SAY("", "The king and his men went to Jerusalem against the Jebusites, the inhabitants of the land, who spoke to David, saying, “The blind and the lame will keep you out of here,” thinking, “David can’t come in here.” (2 Samuel 5:6)"),
    { fn() { for (const p of jr.jeb) if (p.spr === "jeb_idle") p.spr = "jeb_laugh"; } }, { wait: 1.2 },
    { fn() { regionAdd("taken", "jr_taunt"); hb.cine = null; toast("The gate is shut. There must be another way in (right)."); } },
  ]);
}

// Under the Stronghold: David sees the water coming out of the rock under the walls (2 Samuel 5:8)
function jrCourse() {
  jr.coursing = true;
  rPlay([
    { fn() { david.vx = 0; david.facing = 1; } }, { wait: 1 },
    HB_SAY("", "Under the walls of the stronghold, water runs out of the rock: the watercourse, the city's way down to its spring."),
    HB_SAY("David", "“Whoever strikes the Jebusites, let him go up to the watercourse…” (2 Samuel 5:8)"),
    { fn() { regionAdd("taken", "jr_course"); toast("Up the watercourse, into the city! The way to it is down through the gorge (right)."); } },
  ]);
}

// ---- the Gorge: the Leap of Faith (leap.js's rules, in a room) --------------------------------------------------------
function jrGorge(dt, d, free) {
  if (jrHas("jr_leap") && !jr.ended) jr.ended = true;
  // Glen's film the first time he comes to the edge: the walk out, the look down, the first step
  if (!jr.film && !jr.ended && free && d.x > (jr.g0 - 3) * T) {
    jr.film = true; d.vx = 0;
    if (!/simgame/.test(location.pathname) || window.JR_FILMS) preFilm.start({ src: "../assets/video/leap_film.mp4", words: [[0.8, 4.4, "The Leap of Faith"]] }, () => toast("Step out in faith. Walk, don't leap."));
    else toast("Step out in faith. Walk, don't leap.");
  }
  if (!d.onGround || d.deadT > 0) return;
  if (d.y > GR * T + 10) { jrFall(); return; }
  // where a fall puts him back: a whole tile of ground ahead and behind
  if (jrGround(Math.floor((d.x + T) / T)) && jrGround(Math.floor((d.x - T) / T))) jr.stand = { x: d.x, y: d.y };
  // walking out: the next stone is there (unseen) once his middle is over it; running or leaping finds nothing
  const c = Math.floor((d.x - d.facing * JR.REVEAL_IN) / T);
  const walking = Math.abs(d.vx) > 20 && Math.abs(d.vx) <= TUNE.WALK_SPEED + 5 && Math.sign(d.vx) === d.facing;
  if (walking && c >= jr.g0 && c <= jr.g1 && jr.found[c] === undefined && jrGround(c - d.facing)) { jrStone(c); }   // (Glen 11-27: no sound on the crossing)
  // across: Glen's sand toss shows the whole bridge
  if (!jr.ended && d.x > (jr.g1 + JR.END_AT) * T) {
    jr.ended = true; d.vx = 0;
    const shown = () => {
      for (let k = jr.g0; k <= jr.g1; k++) jrStone(k, true);
      regionAdd("taken", "jr_leap");
      rPlay([HB_SAY("", "“You have enlarged my steps under me, my feet have not slipped.” (Psalm 18:36)"),
        { fn() { toast("The watercourse (right): up into the city."); } }]);
    };
    if (!/simgame/.test(location.pathname) || window.JR_FILMS) preFilm.start({ src: "../assets/video/leap_end.mp4" }, shown); else shown();
  }
}
function jrFall() {
  const d = david, s = jr.stand || { x: (jr.g0 - 2) * T, y: GR * T };
  d.x = s.x; d.y = s.y; d.vx = d.vy = 0; d.fallTop = null; setState("idle"); snapCamera();
  jr.fade = JR.FALL_FADE;
  toast(jr.falls++ === 0 ? "Not by leaping. Walk straight out, one step at a time." : "Step out in faith.");
}
function jrPitFall() {
  const r = region.room;
  if (r && r.id === "gorge") { jrFall(); return true; }
  return false;
}

// ---- the Watercourse: the water rises ---------------------------------------------------------------------------------
// (Glen 11-27: "I climb those four and I can't go any higher") the pillars above the floor's tiles stop him like a wall,
//  so he's at the face to climb it (walking on, he'd step off the ledge into the pillar, past the face)
function jrPillars(d) {
  if (region.climb) return;
  const x0 = region.room.c0 * T, hw = BODY_W / 2; let at = false;
  for (const [a, b, top, bot] of JR.CLIMB.FACES) {
    if (d.y <= top + 2 || d.y > (bot === undefined ? GR * T : bot) + 2) continue;   // (no bottom: down to the floor)
    if (a === 0) { if (d.x < x0 + b + hw) { d.x = x0 + b + hw; if (d.vx < 0) d.vx = 0; at = true; } }
    else if (d.x > x0 + a - hw) { d.x = x0 + a - hw; if (d.vx > 0) d.vx = 0; at = true; }
  }
  if (at && d.onGround && !jr.faceTold) { jr.faceTold = true;
    toast(hasSkill("wallClimb") ? "Press Up at the pillar to climb it." : "Too sheer to climb without the wall climb (Ein Gedi's ibex)."); }
}
function jrShaft(dt, d, free) {
  jrPillars(d);
  if (jrHas("jr_end")) return;
  const W_ = JR.WATER;
  if (!jr.water) jr.water = { y: FOOT + W_.START, on: false, t: 0 };
  const w = jr.water;
  if (!w.on && d.y < FOOT - 80) { w.on = true; w.t = 0; toast("The water is rising!"); }
  if (w.on && free) { w.t += dt; if (w.t > W_.LAG) w.y -= W_.RATE * dt; }
  // halfway up: if the water catches him, he starts again from here
  if (d.onGround && jr.mid && d.y <= jr.mid.y + 2) jr.cp = { x: d.x, y: d.y };
  if (w.on) jrRocks(dt, d, w);
  if (w.on && w.y < d.y - W_.CATCH) {   // caught: back down (no heart lost), the water back down too
    const s = jr.cp || { x: hbRoomX("shaft", 3), y: GR * T };
    region.climb = null; jr.rocks.length = 0; jr.rockT = JR.CLIMB.ROCK.FIRST; jr.windup = null;
    d.x = s.x; d.y = s.y; d.vx = d.vy = 0; d.fallTop = null; setState("idle"); snapCamera();
    w.y = s.y + W_.START; w.t = 0; w.on = !!jr.cp;
    jr.fade = W_.FADE; toast(jr.cp ? "The water caught you! From halfway up again." : "The water caught you! Up again, quickly.");
    return;
  }
  // the top: in behind his tunnel mouth, from either top ledge, into the city
  const M = JR.CLIMB.MOUTH;
  if (free && d.onGround && d.y <= M.Y + 2 && Math.abs(d.x - (region.room.c0 * T + M.X)) < M.SPAN) {
    w.on = false;
    rPlay([{ fn() { regionGo(hbRoomX("zion", 8), 1, () => jrZionBattle()); } }]);
  }
}

// the Jebusites at the top throw rocks down the shaft, in turn: each falls, lands on a ledge and rolls along it the way
//  it was going, off its end and down onto the next, Donkey Kong's barrels; into the water at the bottom. A stone breaks one
function jrRocks(dt, d, w) {
  const R = JR.CLIMB.ROCK, live = jr.throwers.filter(t => t.hp > 0);
  for (const t of jr.throwers) { t.t += dt; t.flash = Math.max(0, t.flash - dt); if (t.cool > 0) t.cool -= dt; if (t.throwT > 0) t.throwT -= dt; if (t.hp <= 0) t.gone += dt; }
  // (Glen's clip, 12-06: jeb_throw) the next one winds up THROW_LEAD s before his rock leaves his hand
  if (live.length && !jr.windup && jr.rockT - dt <= JR.CLIMB.THROW_LEAD) { const t = jr.windup = live[jr.rockSide++ % live.length]; t.throwT = t.throwLen = SPR.jeb_throw ? SPR.jeb_throw.frames * SPR.jeb_throw.ms / 1000 : 0.5; }
  if (live.length && (jr.rockT -= dt) <= 0) {
    jr.rockT = R.EVERY * (live.length === 1 ? 1.3 : 1);
    const t = jr.windup && jr.windup.hp > 0 ? jr.windup : live[jr.rockSide++ % live.length]; jr.windup = null;
    jr.rocks.push({ x: t.x + t.dir * 20, y: t.y - 70, vx: t.dir * R.THROW_VX * (0.8 + Math.random() * 0.4), vy: R.THROW_VY, on: null, spin: 0 });
    sfx("stone_hit", t.x, 0.35, 0.5);
  }
  for (let i = jr.rocks.length - 1; i >= 0; i--) {
    const k = jr.rocks[i];
    if (k.on) {   // rolling along a ledge, then off its end
      k.x += k.vx * dt; k.spin += k.vx * dt / R.R;
      if (k.x < k.on.x - 4 || k.x > k.on.x1 + 4) { k.on = null; k.vy = 0; }
    } else {
      const y0 = k.y; k.vy += R.GRAV * dt; k.x += k.vx * dt; k.y += k.vy * dt; k.spin += k.vx * dt / R.R;
      const L = k.vy > 0 && jr.ledges.find(l => k.x > l.x + 6 && k.x < l.x1 - 6 && y0 <= l.y && k.y >= l.y);
      if (L) { k.on = L; k.y = L.y; k.vx = Math.sign(k.vx || 1) * R.ROLL; sfx("stone_hit", k.x, 0.25, 0.45); }
    }
    const rr = roomById("shaft"), xa = rr.c0 * T + R.R, xb = (rr.c0 + rr.w) * T - R.R;   // (the shaft's sides: back off them)
    if ((k.x < xa && k.vx < 0) || (k.x > xb && k.vx > 0)) { k.vx = -k.vx; k.x = Math.max(xa, Math.min(xb, k.x)); }
    const hy = k.y - R.R;
    if (Math.abs(k.x - d.x) < R.R + 16 && hy > d.y - d.h - R.R && hy < d.y + 4 && d.deadT <= 0) {
      hurtDavid(k.x, "", !!region.climb); jrRockBreak(i); continue;
    }
    if (k.y > w.y + 20 || k.y > FOOT + 400) { jr.rocks.splice(i, 1); continue; }   // (into the water)
  }
}
function jrRockBreak(i) {
  const k = jr.rocks[i]; jr.rocks.splice(i, 1);
  for (let n = 0; n < 7; n++) bits.push({ x: k.x, y: k.y - JR.CLIMB.ROCK.R, vx: Math.random() * 300 - 150, vy: -Math.random() * 280, life: 0.6, color: n % 2 ? "#8a7a68" : "#5e5246" });
}
// (region.js stoneHitsRegion) a stone or an arrow: breaks a rock; hits a Jebusite at the top (3 and he runs)
function jrStoneHits(s) {
  const r = region.room; if (!r || r.id !== "shaft") return false;
  const R = JR.CLIMB.ROCK;
  const i = jr.rocks.findIndex(k => Math.hypot(s.x - k.x, s.y - (k.y - R.R)) < R.R + 10);
  if (i >= 0) { jrRockBreak(i); stoneHit(s, 0.8); return true; }
  for (const t of jr.throwers) {
    if (t.unseen) continue;
    if (t.hp <= 0 || Math.abs(s.x - t.x) > 26 || s.y > t.y || s.y < t.y - 130) continue;
    if (t.cool > 0) return true;   // (a sword stroke is a stone each frame: one stroke, one hit)
    if (typeof p2Weak === "function" && p2Weak(s, t)) return true;
    t.cool = s.sword ? 0.35 : 0; t.hp--; t.flash = 0.3; if (!s.sword) stoneHit(s); sfx("lion_hit", t.x, 0.5, 1.4);
    const left = jr.throwers.filter(q => q.hp > 0).length;
    toast(t.hp > 0 ? `Got him! (${JR.CLIMB.JEB_HP - t.hp} of ${JR.CLIMB.JEB_HP})` : left ? "He drops his rocks and runs! One more." : "They've run! Up and into the city.");
    return true;
  }
  return false;
}

// ---- the battle for the stronghold (1 Chronicles 11:6; 2 Samuel 5:8) --------------------------------------------------
function jrZionBattle() {
  if (jr.battleOn) return;   // (once: coming up out of the watercourse, or back at the press)
  jr.battleOn = true;
  rPlay([
    hbCine("The Stronghold of Zion", "The Jebusites' last stand"),
    { fn() { david.vx = 0; david.facing = 1; } }, { wait: 1.5 },
    HB_SAY("", "David said, “Whoever strikes the Jebusites first shall be chief and captain.” Joab the son of Zeruiah went up first, and was made chief. (1 Chronicles 11:6)"),
    { fn() { hb.cine = null; jr.battle = true; jr.joab.spr = "joab_run";
      toast("Take the stronghold! Archers on the roofs: hold your shield (G) toward them. Hit them as they rise."); } },
  ]);
}
const jrSpears = (rm = region.room && region.room.id) => region.beasts.filter(b => b.room === rm && b.kind === "phil" && !b.dead && b.state !== "flee" && b.state !== "drop");
function jrBattle(dt, d) {
  const Z = JR.ZION, S = Z.SHOT;
  if (jr.joab && jr.battle && jr.joab.spr === "joab_idle" && d.x - jr.joab.x > 220) jr.joab.spr = "joab_run";   // (left behind: after him again)
  if (jr.joab && jr.joab.spr === "joab_run") { jr.joab.x = Math.min(jr.joab.x + 300 * dt, d.x - 70); jr.joab.dir = 1; if (jr.joab.x >= d.x - 72) jr.joab.spr = "joab_idle"; }   // (Joab, up with him)
  // (one at a time: only the nearest of them on the wall or roofs shoots, so he's never shot from behind while he holds his
  //  shield to another; Glen 11-30: the spearmen on the ground each throw as soon as he's near, on his own pace, "so they
  //  are not all together like robots")
  const rm = region.room.id, foes = jr.foes.filter(f => f.room === rm);   // (this room's: the street's, or the gate's)
  let first = null;
  for (const f of foes) if (f.hp > 0 && f.y !== null && f.kind !== "gspear" && Math.abs(f.x - d.x) < Z.NEAR * T && (!first || Math.abs(f.x - d.x) < Math.abs(first.x - d.x))) first = f;
  for (const f of foes) {
    f.t += dt; f.flash = Math.max(0, f.flash - dt); f.cool = Math.max(0, (f.cool || 0) - dt); f.loose = Math.max(0, (f.loose || 0) - dt);
    if (f.hp <= 0) { f.gone += dt; continue; }
    if (f.y === null) continue;
    const ground = f.kind === "gspear", near = f === first || (ground && Math.abs(f.x - d.x) < Z.G_NEAR * T), rise = ground ? Z.G_RISE * f.pace : Z.RISE;
    if (f.st === "hide" && f.t > (f.wait || Z.HIDE[0]) && near && jr.battle) { f.st = "up"; f.t = 0; f.face = d.x < f.x ? -1 : 1; }
    else if (f.st === "up" && f.t > rise) {   // he looses, then down again (the spearman: back to attention)
      const k = f.kind, sk = SCALE * Z.JEB_K, hand = ground ? 150 * sk : (165 - Z.WAIST) * sk;
      const sx = f.x + 30 * sk * (f.face || 1), sy = f.y - hand, sp = k === "arch" ? S.ARROW : k === "sling" ? S.STONE : S.SPEAR;
      const dx = d.x - sx, dy = d.y - 50 - sy, L = Math.hypot(dx, dy) || 1, g = k === "arch" ? S.GRAV_A : k === "sling" ? S.GRAV_S : S.GRAV_P;
      const tt = L / sp;   // (aimed with the drop in it)
      jr.shots.push({ kind: k === "arch" ? "arch" : k === "sling" ? "sling" : "spear", x: sx, y: sy, vx: dx / tt, vy: dy / tt - g * tt / 2, g, t: 0 });
      sfx("sling_throw_quick", sx, 0.5, k === "arch" ? 1.4 : k === "sling" ? 1 : 0.7);
      f.st = "hide"; f.t = 0; f.loose = 0.35;
      const [w0, w1] = ground ? Z.G_WAIT : Z.HIDE; f.wait = (w0 + Math.random() * (w1 - w0)) * (ground ? f.pace : 1);
    }
  }
  for (let i = jr.shots.length - 1; i >= 0; i--) {
    const a = jr.shots[i]; a.t += dt; a.vy += a.g * dt; a.x += a.vx * dt; a.y += a.vy * dt;
    if (a.dead) { if (a.t > 0.8 || a.y > FOOT) jr.shots.splice(i, 1); continue; }
    const toD = Math.sign(a.x - d.x);
    if (d.shield && toD === d.facing && Math.abs(a.x - d.x) < S.BLOCK && a.y > d.y - d.h - 20 && a.y < d.y + 4) {   // turned by the shield
      a.dead = true; a.t = 0; a.vx = -a.vx * 0.25; a.vy = -200; sfx("stone_hit", a.x, 0.6, 1.6);
      if (!jr.shieldTold) { jr.shieldTold = true; toast("The shield turns it!"); }
      continue;
    }
    if (Math.abs(a.x - d.x) < 18 && a.y > d.y - d.h && a.y < d.y) { hurtDavid(a.x - a.vx * 0.05); jr.shots.splice(i, 1); continue; }
    if (a.y > FOOT || a.t > 4) jr.shots.splice(i, 1);
  }
  // all of them run: the street, then the gate
  if (jr.battle && foes.every(f => f.hp <= 0) && !jrSpears(rm).length) {
    if (rm === "zion" && !jrHas("jr_street")) { regionAdd("taken", "jr_street"); jr.battle = jr.battleOn = false; jr.shots.length = 0;
      rPlay([{ wait: 1 }, HB_SAY("Joab", "“The street is ours! The rest are at the citadel. After them!”"), { fn() { toast("On to the gate of the stronghold (right)."); } }]); }
    if (rm === "citadel" && !jr.won) { jr.won = true; jr.battle = false; jr.shots.length = 0;
      rPlay([{ wait: 1 }, HB_SAY("Joab", "“They’re gone from the wall! The stronghold is ours! The gate, David!”")]); }
  }
}
function jrFoeHit(s) {
  const r = region.room; if (!r || (r.id !== "zion" && r.id !== "citadel")) return false;
  for (const f of jr.foes) {
    if (f.room !== r.id) continue;
    if (f.hp <= 0 || f.y === null) continue;
    const ground = f.kind === "gspear", sk = SCALE * JR.ZION.JEB_K;
    if (ground ? (Math.abs(s.x - f.x) > 28 * sk + 8 || s.y > f.y + 4 || s.y < f.y - 230 * sk) : (Math.abs(s.x - f.x) > 30 || s.y > (f.cut ?? f.y) - 20 || s.y < f.y - 110)) continue;
    if (f.cool > 0) return true;   // (one sword stroke, one hit)
    if (typeof p2Weak === "function" && p2Weak(s, f)) return true;   // (the armor-bearer's little stones: player2.js)
    if (!ground && f.st !== "up") { if (!s.sword) stoneHit(s, 0.4); if (!jr.coverTold) { jr.coverTold = true; toast("He's down behind cover. Hit him as he rises!"); } return true; }
    f.hp -= s.charged ? 2 : 1; f.flash = 0.3; f.cool = 0.35; if (!s.sword) stoneHit(s); sfx("lion_hit", f.x, 0.5, 1.4);
    if (!ground) { f.st = "hide"; f.t = 0; f.wait = JR.ZION.HIDE[1]; }
    else if (f.st === "up") { f.st = "hide"; f.t = 0; f.wait = JR.ZION.G_WAIT[1]; }   // (knocked out of his throw)
    if (f.hp <= 0) { f.hp = 0; f.gone = 0; }
    toast(f.hp > 0 ? "Got him! Once more." : "Got him! He's gone.");
    return true;
  }
  return false;
}

// ---- the Stronghold of Zion (5:7, 9-10) ------------------------------------------------------------------------------
function jrZion() {
  rPlay([
    hbCine("The Stronghold of Zion", "David's city"),
    { fn() { david.vx = 0; david.facing = 1; } }, { wait: 2 },
    HB_SAY("", "Nevertheless David took the stronghold of Zion. This is David’s city. (2 Samuel 5:7)"),
    HB_SAY("", "David lived in the stronghold, and called it David’s city. David built around from Millo and inward. David grew greater and greater, for the LORD, the God of Armies, was with him. (2 Samuel 5:9-10)"),
    { fn() { regionAdd("taken", "jr_end"); regionAdd("taken", "jx_zion"); regionAdd("taken", "g_exit_open"); hb.cine = null; } }, { wait: 1.2 },
    { fn() { rphGo(); } },   // (12-04: the valley of Rephaim, 5:17-25: rephaim.js; then the ark)
  ]);
}
// ---- the ark comes into the city (6:12-15), the end of the game: Glen's two films, his song under them (the first
//      time it plays in Part Two), carried on into the last Journal page and the card ---------------------------------
function jrArk() {
  rPlay([
    HB_SAY("", "David went and brought up God’s ark from the house of Obed-Edom into David’s city with joy. (2 Samuel 6:12)"),
    { fn() {
      region.wait = 99;   // (held here till the films are done)
      const last = () => { regionAdd("taken", "jr_ark"); regionAdd("taken", "jx_ark"); region.wait = 0; jsceneOpen(true, "js_ark"); };   // (his last page; then the card, and the road)
      if (/simgame/.test(location.pathname) && !window.JR_FILMS) return last();
      songToggle(true);
      preFilm.start({ src: "../assets/video/ark_enter.mp4", words: [[0.6, 5.4, "The ark comes to Jerusalem", "“…with shouting and with the sound of the trumpet.” (2 Samuel 6:15)"]] }, () =>
        preFilm.start({ src: "../assets/video/ark_dance.mp4", words: [[1.0, 6.0, "“David danced before the LORD with all his might.”", "2 Samuel 6:14"]] }, last));
    } },
  ]);
}

// ---------------------------------------------------------------------------------------------------------------------
// drawing
function jrDraw(camX) {
  const r = region.room; if (r && r.id === "shaft") { jrDrawShaft(camX); return; }
  if (r && (r.id === "zion" || r.id === "citadel")) { jrDrawBattle(camX);
    if (r.id === "citadel" && jr.won && (jrHas("jr_end") || !jr.inGate) && !region.script.length) {   // (Glen 11-30: just the white Up arrow at the gate, as all game)
      const [g0, g1] = JR.ZION.CITADEL.GATE, gx = (r.c0 + (g0 + g1) / 2) * T;
      if (david.x > (r.c0 + g0) * T && david.x < (r.c0 + g1) * T) upHint(gx - camX, GR * T - 240); }
    return; }
  if (r && r.id === "jcourse") { jrCourseGround(r, camX); return; }
  if (!r || r.id !== "gorge") return;
  // the bridge, once the sand has shown it: Glen's own rock (gorge/bridge.png), each stone its slice of it, so the
  //  stones join into one span; gold along its top as the film ends
  //  (Glen 11-27: "longer and behind the cliff edge ... fade at the edges so it melts into the cliff") each end, once
  //  found, runs on IN px under its cliff, fading out; the cliffs drawn after it, over it
  const im = roomImg("w8/jerusalem/gorge/bridge.png"); if (!im || !im.naturalWidth) { jrCliffs(camX); return; }
  const k = JR.BRIDGE.K, y = GR * T - JR.BRIDGE.UP, h = im.naturalHeight * k, sw = T / k, iw = im.naturalWidth, IN = JR.BRIDGE.IN, S = 6;
  const shown = c => jr.found[c] !== undefined && jr.found[c] >= 0;
  const at = x => Math.max(0, ((x - (jr.g0 * T - IN)) / k) % iw);   // (Glen 11-27, his bridge: one span from under the left cliff, not repeated)
  for (const [c, dir] of [[jr.g0, -1], [jr.g1, 1]]) if (shown(c)) {
    const x0 = dir < 0 ? c * T : (c + 1) * T;
    for (let i = 0; i < IN; i += S) {
      const x = dir < 0 ? x0 - i - S : x0 + i; ctx.globalAlpha = 1 - (i + S / 2) / IN;
      const sx = at(x); ctx.drawImage(im, Math.min(sx, iw - S / k), 0, S / k, im.naturalHeight, Math.round(x - camX), y, S + 0.5, h);
    }
    ctx.globalAlpha = 1;
  }
  for (let c = jr.g0; c <= jr.g1; c++) {
    const age = jr.found[c]; if (age === undefined || age < 0) continue;
    const x = c * T - camX; if (x < -T || x > W + T) continue;
    const sx = Math.min(at(c * T), iw - sw);   // (the same place along his bridge as the ends under the cliffs)
    ctx.drawImage(im, sx, 0, sw, im.naturalHeight, Math.round(x), y, T + 1, h);
    if (age < JR.GLOW_T) {   // the golden edge, as in Glen's film
      const g = 1 - age / JR.GLOW_T; ctx.save(); ctx.globalAlpha = g;
      ctx.shadowColor = "#ffb030"; ctx.shadowBlur = 16; ctx.fillStyle = "#ffc45a"; ctx.fillRect(Math.round(x), y + 2, T + 1, 3);
      ctx.globalAlpha = g * 0.3; ctx.shadowBlur = 0; ctx.fillRect(Math.round(x), y + 2, T + 1, h * 0.6); ctx.restore();
    }
  }
  jrCliffs(camX);
}
// the battle in Zion: the archers waist-up over the roofs and the slingers over the citadel's wall (Glen's Philistine
//  archer and slinger clips stand in), only from the roof line or the wall's top up; their arrows and stones
function jrDrawBattle(camX) {
  // (Glen 11-30) his Jebusites: on the wall, all of him behind its top but his waist up (clipped at the cover line),
  //  down out of sight between shots; on the ground, his spearman at attention; the last hit fades him where he stands
  const Z = JR.ZION, k = Z.JEB_K, sk = SCALE * k;
  const SHEET = { arch: "jeb_wall_bow", sling: "jeb_wall_sling", wspear: "jeb_wall_spear" };
  const RELEASE = { arch: 4, sling: 7, wspear: 8 };   // (each sheet's frame where it's let go: shown as he looses)
  for (const f of jr.foes) {
    if (f.y === null || f.room !== (region.room && region.room.id)) continue;
    const a = f.hp > 0 ? 1 : Math.max(0, 1 - f.gone / Z.FADE); if (a <= 0) continue;
    const face = f.st === "up" || f.loose > 0 ? (f.face || 1) : david.x < f.x ? -1 : 1, fl = f.flash > 0 ? "brightness(2.2)" : "";
    if (f.kind === "gspear") {   // the ground: his throw, or at attention
      const H = SPR.jeb_spear_hurl;
      if (f.st === "up" || f.loose > 0) { const n = H ? H.frames : 8, fr = f.loose > 0 ? n - 1 : Math.min(n - 2, Math.floor(f.t / (Z.G_RISE * (f.pace || 1)) * (n - 1)));
        if (f.hp <= 0 && f.fr === undefined) f.fr = fr;
        drawSprite("jeb_spear_hurl", f.hp <= 0 ? f.fr : fr, f.x - camX, f.y, face, k, a, fl); }
      else drawSprite("jeb_spear_idle", Math.floor((f.t + (f.t0 || 0)) * 8 / (f.pace || 1)) % ((SPR.jeb_spear_idle || { frames: 1 }).frames), f.x - camX, f.y, face, k, a, fl);
      continue;
    }
    const nm = SHEET[f.kind], S = SPR[nm]; if (!S) continue;
    const n = S.frames, rel = RELEASE[f.kind];
    let fr = f.st === "up" ? Math.min(rel - 1, Math.floor(f.t / Z.RISE * rel)) : f.loose > 0 ? Math.min(n - 1, rel + Math.floor((0.35 - f.loose) / 0.35 * (n - rel))) : 0;
    if (f.hp <= 0) { if (f.fr === undefined) f.fr = fr; fr = f.fr; }
    // (up: rising in the first quarter second; down again once he's loosed; hit for the last time: stays, fading)
    const down = f.hp <= 0 ? 0 : f.st === "up" ? Math.max(0, 1 - f.t / 0.25) * Z.DOWN : f.loose > 0 ? (1 - f.loose / 0.35) * Z.DOWN * 0.6 : Z.DOWN;
    if (down >= Z.DOWN) continue;
    const cut = f.room === "citadel" ? Z.CITADEL.MERLON : f.cut ?? f.y;   // (behind the wall's top: the battlements go back over him)
    ctx.save(); ctx.beginPath(); ctx.rect(f.x - camX - 260, cut - 500, 520, 500); ctx.clip();
    drawSprite(nm, fr, f.x - camX, f.y + Z.WAIST * sk + down, face, k, a, fl);
    ctx.restore();
  }
  const r = region.room, im = r && r.fort && roomImg(r.fort), M = Z.CITADEL.MERLON;
  if (r && r.id === "citadel" && im && im.naturalWidth) ctx.drawImage(im, 0, 0, im.naturalWidth, M, Math.round(r.c0 * T - camX), 0, im.naturalWidth, M);
  for (const s_ of jr.shots) {
    const x = s_.x - camX;
    if (s_.kind === "arch") {
      const ang = Math.atan2(s_.vy, s_.vx); ctx.save(); ctx.translate(x, s_.y); ctx.rotate(ang);
      ctx.strokeStyle = "#5a3a1c"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(12, 0); ctx.stroke();
      ctx.fillStyle = "#9aa0a6"; ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(10, -4); ctx.lineTo(10, 4); ctx.fill();
      ctx.fillStyle = "#e8dcc4"; ctx.fillRect(-24, -4, 7, 3); ctx.fillRect(-24, 1, 7, 3); ctx.restore();
    } else if (s_.kind === "spear") {   // his spear: a long shaft, the point leading
      const ang = Math.atan2(s_.vy, s_.vx); if (drawThrownSpear(x + Math.cos(ang) * 30, s_.y + Math.sin(ang) * 30, ang, 88)) continue;   // (Glen's spear picture, 12-16)
      ctx.save(); ctx.translate(x, s_.y); ctx.rotate(ang);
      ctx.strokeStyle = "#6b4a28"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-58, 0); ctx.lineTo(16, 0); ctx.stroke();
      ctx.fillStyle = "#a8aeb4"; ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(14, -5); ctx.lineTo(14, 5); ctx.fill(); ctx.restore();
    } else { ctx.fillStyle = "#6e665c"; ctx.beginPath(); ctx.arc(x, s_.y, 6, 0, Math.PI * 2); ctx.fill(); }
  }
}
// Under the Stronghold: real ground over the painting's foot, so he walks on it, not on the picture
function jrCourseGround(r, camX) {
  const G = JR.COURSE_GROUND, im = roomImg(G.IMG); if (!im || !im.naturalWidth) return;
  const w = im.naturalWidth * G.K, h = im.naturalHeight * G.K, x0 = r.c0 * T - camX, x1 = x0 + r.w * T;
  ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, x1 - x0, H); ctx.clip();
  for (let x = x0; x < x1; x += w - 1) if (x + w > 0 && x < W) ctx.drawImage(im, Math.round(x), H - h, Math.ceil(w), h);
  ctx.restore();
}
// the watercourse: the Jebusites at the top (Gath's guards stand in), and their rocks
function jrDrawShaft(camX) {
  const C = JR.CLIMB, R = C.ROCK;
  for (const t of jr.throwers) {
    if (t.unseen) continue;
    const a = t.hp > 0 ? 1 : Math.max(0, 1 - t.gone / 1.2); if (a <= 0) continue;
    const spr = t.hp <= 0 || t.throwT > 0 ? "jeb_throw" : "jeb_idle", S = SPR[spr];   // (Glen's Jebusites, 12-06; knocked off: the throw's last, stepping frame)
    const f = !S ? 0 : t.hp <= 0 ? S.frames - 1 : t.throwT > 0 ? Math.min(S.frames - 1, Math.floor((t.throwLen - t.throwT) * 1000 / S.ms)) : frameOf(spr, t.t), x = t.x - camX + (t.hp <= 0 ? t.dir * t.gone * 160 : 0);
    drawSprite(spr, f, x, t.y + 4, t.hp <= 0 ? t.dir : t.dir, C.JEB_K, a, t.flash > 0 ? "brightness(2.2)" : "");
  }
  const im = ITEM.boulder_grey;
  for (const k of jr.rocks) {
    const x = k.x - camX, y = k.y - R.R;
    ctx.save(); ctx.translate(x, y); ctx.rotate(k.spin);
    if (im && im.naturalWidth) ctx.drawImage(im, -R.R * 1.1, -R.R * 1.1, R.R * 2.2, R.R * 2.2);
    else { ctx.fillStyle = "#7a6c5e"; ctx.beginPath(); ctx.arc(0, 0, R.R, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
}
// (Glen 11-26) his wall, once (the Jebusites on its top edge), and his two cliffs at the gorge's edges
let jrWallTop = null;   // (the wall's top edge down each column, once it's loaded)
function jrWallTops(im) {
  if (jrWallTop) return;
  const c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = im.naturalHeight; const g = c.getContext("2d"); g.drawImage(im, 0, 0);
  const a = g.getImageData(0, 0, c.width, c.height).data; jrWallTop = [];
  for (let x = 0; x < c.width; x++) { let y = 0; while (y < c.height && a[(y * c.width + x) * 4 + 3] < 128) y++; jrWallTop.push(y); }
}
function jrAfterMid(r, camX) {}   // (Glen 11-27: no far citadel wall at Zion's end now: the gate is its own room)
// (Glen 11-27) Below Jerusalem: his fortress wall and its gate, its dirt road the floor (over the ground's tiles,
//  under the Jebusites and David); the sky behind it the far picture
function jrValleyWall(r, camX) {
  const im = roomImg(r.fort); if (!im || !im.naturalWidth) return false;
  ctx.drawImage(im, Math.round(r.c0 * T - camX), 0, im.naturalWidth, H);
  return true;
}
function jrCliffs(camX) {   // (over the ground's tiles and the dark of the gorge, under the bridge)
  {
    const C = JR.CLIFF, L = roomImg("w8/jerusalem/gorge/cliff_l.png"), R = roomImg("w8/jerusalem/gorge/cliff_r.png"), y = GR * T - C.TOP * C.K;
    if (L && L.naturalWidth) ctx.drawImage(L, Math.round(jr.g0 * T - C.LIP_L * C.K - camX), Math.round(y), L.naturalWidth * C.K, L.naturalHeight * C.K);
    if (R && R.naturalWidth) ctx.drawImage(R, Math.round((jr.g1 + 1) * T - C.LIP_R * C.K - camX), Math.round(y), R.naturalWidth * C.K, R.naturalHeight * C.K);
  }
}
// the watercourse: his cave looking up (the room's whole height), his stone pillars up its sides, his roots at its foot
function jrShaftBack(r, camX) {
  const A = JR.SHAFT_ART, S = JR.SHAFT, rx = r.c0 * T - camX, rw = r.w * T, top = -(r.up || 0) * T;
  ctx.fillStyle = "#0b0907"; ctx.fillRect(0, camY, W, H);
  const far = roomImg(A.far); if (far && far.naturalWidth) ctx.drawImage(far, Math.round(rx), top, rw, H - top);
  const pi = roomImg(A.pillar);
  if (pi && pi.naturalWidth) { const w = pi.naturalWidth * S.PILLAR_K, h = pi.naturalHeight * S.PILLAR_K;
    for (const x of [rx + S.PILLAR_IN - w / 2, rx + rw - S.PILLAR_IN - w / 2]) for (let y = H - h; y > top - h; y -= h - 2) ctx.drawImage(pi, Math.round(x), Math.round(y), w, h); }
  const ne = roomImg(A.near); if (ne && ne.naturalWidth) ctx.drawImage(ne, Math.round(rx), H - ne.naturalHeight * rw / ne.naturalWidth, rw, ne.naturalHeight * rw / ne.naturalWidth);
  ctx.fillStyle = `rgba(8,6,4,${S.DIM})`; ctx.fillRect(0, camY, W, H);
  return true;
}
function jrDrawFront(camX) {
  const r = region.room; if (r && r.id === "shaft") jrMouth(r, camX);
  const w = jr.water; if (!r || r.id !== "shaft" || !w || jrHas("jr_end")) return;
  const now = performance.now() / 1000, top = w.y;
  if (top > camY + H + 20) return;
  ctx.save();
  ctx.fillStyle = "rgba(38,86,104,0.62)"; ctx.fillRect(0, top, W, camY + H - top + 40);
  ctx.strokeStyle = "rgba(190,225,235,0.75)"; ctx.lineWidth = 3; ctx.beginPath();
  for (let x = 0; x <= W; x += 12) { const yy = top + Math.sin(x / 40 + now * 3) * 4; x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); }
  ctx.stroke(); ctx.restore();
}
function jrMouth(r, camX) {   // Glen's tunnel mouth at the top of the shaft, over David (he goes in behind it)
  const M = JR.CLIMB.MOUTH, im = roomImg(M.IMG); if (!im || !im.naturalWidth) return;
  const rw = r.w * T, k = rw / im.naturalWidth, x = Math.round(r.c0 * T - camX), top = -(r.up || 0) * T;   // (on the far picture: the same place and scale (jrShaftBack))
  const [a, b] = M.CUT, S = 5, row = y => (y - top) / k;
  ctx.drawImage(im, 0, 0, im.naturalWidth, row(a), x, top, rw, a - top);
  ctx.save();
  for (let y = a; y < b; y += S) { ctx.globalAlpha = 1 - (y - a + S / 2) / (b - a); ctx.drawImage(im, 0, row(y), im.naturalWidth, S / k, x, y, rw, S); }
  ctx.restore();
}
function jrDrawOver() {
  if (jr.fade > 0) { ctx.fillStyle = `rgba(0,0,0,${Math.min(1, jr.fade / JR.FALL_FADE * 1.4)})`; ctx.fillRect(0, 0, W, H); }
}
