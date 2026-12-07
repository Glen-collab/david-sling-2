// World 9, the last battle: the valley of Rephaim (2 Samuel 5:17-25). Two rooms on Jerusalem's stage, between the stronghold
// and the ark (jerusalem.js jrZion -> rphGo -> ... -> jrArk); loaded after jerusalem.js and before region.js.
//   The Valley of Rephaim: ask the LORD (Up by Abiathar): "Go up" (5:19). The Philistines are driven off, "like the breach of
//   waters" (5:20). They come up yet again (5:22). Ask again: "You shall not go up. Circle around behind them" (5:23).
//   Straight at their shields doesn't work; the way is left, round behind them.
//   The Mulberry Trees: behind their backs. Wait for "the sound of marching in the tops of the mulberry trees" (5:24). A wind
//   comes first (only wind): going early, they hear him, and he's back in the trees (no heart lost). At the marching: go. The
//   LORD has gone out before him, so one hit and they run; then their captain, whose shield stops everything but when he's
//   lunged, or while the marching passes over.
// Glen 12-04: "you can build the final boss if we have the backgrounds": his Rephaim pictures (11-26); the men are his Gath
//   guards and Philistines. The flags are all jr_ (Jerusalem plays again once it's won: jrBuild).

const RPH = {
  ABI: 13,                         // (the valley: Abiathar's column; David kneels KNEEL px to his left)
  KNEEL: 130, ASK_NEAR: 120,
  FIRST: [[26, 4], [44, 5], [62, 5]],   // (the first battle: the Philistines on the ground: columns and posts)
  // (Glen 12-07: "they were just in a line ... pretty easy. Philistines attacking from different ledges and heights")
  //  rock ledges across the valley [column, top px, tiles wide], and a man up on each, who leaps down at David as he comes
  //  near [column, top px, tiles near]; one on the high ledge waits till he's right under it
  LEDGES: [[30, 470, 4], [38, 390, 4], [47, 470, 4], [55, 310, 4], [63, 430, 4], [70, 350, 4]],
  HIGH: [[32, 470, 6], [40, 390, 7], [57, 310, 3], [65, 430, 6], [72, 350, 8]],
  WALL: [28, 30.4, 32.8, 35.2, 37.6], WALL_STOP: 22,               // (the second: their line of shields, and how near he gets)
  LINE: 24,                       // (the trees: past this column before the marching, they hear him)
  REAR: [36, 40, 45, 50, 55, 60],   // (their rear guard, pacing: past LINE they'd see him)
  WIND: [[5, 2.6], [12, 3]], MARCH_AT: 18,   // (s of waiting: each wind [when, how long]; the marching)
  EARLY_BACK: 5,                  // (s the wait goes back when he's gone early)
  STEP: 0.42,                     // (s between the marching's footfalls)
  CAP: { AT: 86, WAKE: 72, X: [66, 106], HP: 14, K: 1.12, WALK: 70, RUN: 300, RUN_FAR: 7, GUARD: [1.5, 2.3], WIND: 0.6, LUNGE: 520, LUNGE_T: 0.62, OPEN: 1.25, TAKES: 3,   // (TAKES: hits an opening, then his shield's up again)
   
    MARCH: [7, 3], HELP: [71, 102] },   // (MARCH: s between, and how long, the marching over the trees; HELP: two men who run in at half)
  // (Glen 12-07: "boom, abrupt start, same spot. Maybe add some trees like David is hiding and can go behind them") trees
  //  and bushes in front of him, out of the fighting: he comes out of the trees into the valley, and waits among them in
  //  the grove [room, column, item, size]
  FRONT: [["rephaim", 0.5, "oak", 0.46], ["rephaim", 6.5, "bush", 0.36], ["rephaim", 9.5, "oak", 0.4], ["rephaim", 21.5, "bush", 0.3],
    ["grove", 1, "bush", 0.34], ["grove", 7.5, "oak", 0.46], ["grove", 15.5, "oak", 0.42], ["grove", 19.5, "bush", 0.32], ["grove", 22.5, "oak", 0.44]],
  MID_P: 0.45, MID_Y: 388,
  FLOOR: { K: 1.2, LINE: 96, UP: 18 },   // (his grass strip as the floor: its scale, the row of it that's the ground; UP: the solid grass starts this far over the ground line)
};
const rph = { t: 0, kneel: null, wait: 0, wind: 0, march: 0, stepT: 0, foot: 0, cap: null, capHelp: false, busy: false, fade: 0, told: {} };
const rphIn = id => !!region.room && region.room.id === id;

JR_ROOMS.push("rephaim", "grove");
JER.rooms.push(
  { id: "rephaim", name: "The Valley of Rephaim", w: 80, bg: "w4_1", mx: 6, my: 4, mw: 3, grass: true,
    far: "w8/jerusalem/rephaim/far", mid: "w8/jerusalem/rephaim/mid.png", midY: RPH.MID_Y },
  { id: "grove", name: "The Mulberry Trees", w: 112, bg: "w4_1", mx: 8, my: 3, mw: 3, grass: true,
    far: "w8/jerusalem/rephaim/far", mid: "w8/jerusalem/rephaim/mid.png", midY: RPH.MID_Y });
JER.spreads.splice(1, 0, { id: "js_rephaim", when: "jx_rephaim", title: "The Valley of Rephaim",
  entry: ["Twice the Philistines came up, and twice I asked the LORD. The first time He said, go up. The second time He said, wait. Winning once did not mean I knew the way. We stood still under the trees until we heard Him go out before us.", "2 Samuel 5:17-25"],
  psalm: { ref: "Psalm 27", text: "Wait for the LORD. Be strong, and let your heart take courage. Yes, wait for the LORD. (27:14)" } });

// (12-07, Glen: "David's card doesn't say anything") what grows David's card in Jerusalem, all of it from the story, never
//  the fighting (DESIGN.md "Growth"); the words are drafts
JER.card = {
  "Trust": [["jr_leap", "Stepping out onto a bridge he couldn't see"], ["jr_ask1", "Asking the LORD before he went up"]],
  "Wisdom": [["jr_course", "Finding another way in: the watercourse"], ["jr_ask2", "Asking again, though going up had worked before"]],
  "Self-control": [["jr_marched", "Waiting under the mulberry trees till the LORD went first"]],
  "A steadfast heart": [["jr_end", "Up the watercourse and through the stronghold's gate"], ["jr_rephaim", "The last battle, fought the LORD's way"]],
};

// Jerusalem's hooks, with these rooms' own after them
{ const J = { build: JER.build, enter: JER.enter, update: JER.update, draw: JER.draw, drawFront: JER.drawFront, drawOver: JER.drawOver, afterMid: JER.afterMid,
    stoneHits: JER.stoneHits, floor: JER.floor, drawDavid: JER.drawDavid };
  Object.assign(JER, {
    build: R => { rphTest(); J.build(R); rphBuild(R); },
    enter: r => { J.enter(r); rphEnter(r); },
    update: (dt, r) => { J.update(dt, r); rphUpdate(dt, r); },
    draw: camX => { J.draw(camX); rphDraw(camX); },
    drawFront: camX => { J.drawFront(camX); rphDrawFront(camX); },
    drawOver: () => { rphDrawOver(); J.drawOver(); },
    afterMid: (r, camX) => { J.afterMid(r, camX); rphTrees(r, camX); },
    stoneHits: s => J.stoneHits(s) || rphHit(s),
    floor: (r, camX) => r.grass ? rphFloor(r, camX) : J.floor(r, camX),
    drawDavid: (d, x, y) => rph.kneel ? drawDavidPray(rph.kneel.t, x, y, d.facing) : J.drawDavid(d, x, y),
  }); }

// ---------------------------------------------------------------------------------------------------------------------
// (testing: "?rephaim", the launcher "Play the Last Battle, Rephaim (test)", in its own Chrome profile) straight to the valley
function rphTest() {
  if (!new URLSearchParams(location.search).has("rephaim")) return;
  const S = region.save; S.taken = (S.taken || []).filter(k => !/^j[rx]_/.test(k)).concat(["jr_taunt", "jr_course", "jr_leap", "jr_street", "jr_end", "jx_zion", "g_exit_open", "crawl"]);   // (g_exit_open: through the stronghold, as jrZion sets it: the song page full)
  S.atRoom = "rephaim"; S.atOff = 3; S.at = 0; regionWrite();
}
function rphBuild(R) {
  Object.assign(rph, { kneel: null, wait: 0, wind: 0, march: 0, cap: null, capHelp: false, busy: false, fade: 0, told: {} });
  region.save.taken = region.save.taken.filter(k => k !== "jr_half");
  roomImg("w8/jerusalem/rephaim/near.png");
  const P = hbPerson;
  let c = R("rephaim");
  { const rm = "rephaim", X = k => (c + k) * T;
    ground(c, c + 79);
    campfire(c + 4, GR - 1);   // an olive press (the save point)
    rph.abi = P(rm, SPR.abiathar_stand ? "abiathar_stand" : "abiathar_talk", X(RPH.ABI), -1, null, 1);
    P(rm, "abishai_idle", X(16.5), 1, null, 1); P(rm, "benaiah_idle", X(18.5), 1, null, 0.85);
    for (const [k, y, w] of RPH.LEDGES) rLedge(rm, c + k, y, w);
  }
  c = R("grove");
  { const rm = "grove", X = k => (c + k) * T;
    ground(c, c + 111);
    campfire(c + 4, GR - 1);
    P(rm, "abishai_kneel_point", X(13), 1, () => !jrHas("jr_marched"), 1); P(rm, "benaiah_idle", X(10), 1, () => !jrHas("jr_marched"), 0.85);
  }
  rphMen();
}
function rphMen() {   // the Philistines (not the ones already driven off)
  region.beasts = region.beasts.filter(b => b.room !== "rephaim" && b.room !== "grove");
  const man = (rm, k, range, o) => { rPhil(rm, roomById(rm).c0 + k, GR * T, range); Object.assign(region.beasts[region.beasts.length - 1], o); };
  if (!jrHas("jr_perazim")) {
    for (const [k, range] of RPH.FIRST) man("rephaim", k, range, { need: "jr_ask1" });
    for (const [k, y, near] of RPH.HIGH) { rPhil("rephaim", roomById("rephaim").c0 + k, y, 1); Object.assign(region.beasts[region.beasts.length - 1], { need: "jr_ask1", ly: y, leapNear: near }); }
  }
  if (jrHas("jr_rephaim")) return;
  for (const k of RPH.REAR) man("grove", k, 10, { rout: true });
  for (const k of RPH.CAP.HELP) man("grove", k, 10, { rout: true, need: "jr_half" });
}
function rphGo() {   // (from the stronghold's gate: jerusalem.js)
  regionGo(hbRoomX("rephaim", 3), 1);
}
const rphFilms = () => !/simgame/.test(location.pathname) || window.RPH_FILMS;
// (Glen 12-07: "I didn't see any of our cut scenes") his two shots, each at its own time, so the test launcher (straight to
//  the valley) has them too: the valley and the Philistine camp as David first comes into it; David kneeling by the
//  mulberry trees, looking up at their tops, as he asks the second time ("wait")
function rphFilm(src, words) { return { fn() { if (!rphFilms()) return; region.wait = 99; david.vx = 0; preFilm.start({ src, words }, () => { region.wait = 0; }); } }; }
function rphTell(k, text) { if (!rph.told[k]) { rph.told[k] = true; toast(text); } }

function rphEnter(r) {
  if (r.id === "grove") { rph.wait = 0; rph.wind = 0; rphCapOff(); }
}
function rphCame() {
  rPlay([
    rphFilm("../assets/video/film_rephaim_valley.mp4", [[0.8, 4.4, "The Valley of Rephaim"], [4.8, 9.6, "", "“The Philistines had come and spread themselves in the valley of Rephaim.” (2 Samuel 5:18)"]]),
    ...(rphFilms() ? [] : [hbCine("The Valley of Rephaim", "The Philistines come up against the new king"), { wait: 2 }]),
    HB_SAY("", "When the Philistines heard that they had anointed David king over Israel, all the Philistines went up to seek David… (2 Samuel 5:17)"),
    { fn() { regionAdd("taken", "jr_came"); hb.cine = null; toast("Ask the LORD first: Up by Abiathar, who has the ephod."); } },
  ]);
}

function rphUpdate(dt, r) {
  rph.t += dt; if (rph.kneel) rph.kneel.t += dt;
  rph.fade = Math.max(0, rph.fade - dt); rph.wind = Math.max(0, rph.wind - dt); rph.march = Math.max(0, rph.march - dt);
  if (rph.shook) { finalBlow.shake = Math.max(0, finalBlow.shake - dt * 1.6); if (!finalBlow.shake) rph.shook = false; }
  if (r.id === "rephaim") rphValley(dt, r, david, hbFree());
  else if (r.id === "grove") rphGrove(dt, r, david, hbFree());
  else return;
  if (rph.march > 0 && (rph.stepT -= dt) <= 0) { rph.stepT = RPH.STEP; rphFoot(); }
}

// ---- the valley: ask, go up; ask again, and don't ----------------------------------------------------------------------
function rphValley(dt, r, d, free) {
  if (!free || region.trans) return;
  if (!jrHas("jr_came")) { rphCame(); return; }
  const x0 = r.c0 * T, asking = !jrHas("jr_ask1") || (jrHas("jr_perazim") && !jrHas("jr_ask2"));
  if (asking && d.onGround && Math.abs(d.x - rph.abi.x) < RPH.ASK_NEAR && pressed("up")) { rphAsk(); return; }
  if (!jrHas("jr_ask1") && d.x > x0 + 18 * T) { d.x = x0 + 18 * T; d.vx = 0; rphTell("ask1", "Not before he's asked the LORD. Up by Abiathar (left)."); return; }
  // the first battle won (5:20-22)
  if (jrHas("jr_ask1") && !jrHas("jr_perazim")) {
    if (jrSpears("rephaim").length) return;
    regionAdd("taken", "jr_perazim");
    rPlay([{ wait: 1.2 },
      HB_SAY("David", "“The LORD has broken my enemies before me, like the breach of waters.” (2 Samuel 5:20)"),
      HB_SAY("", "The Philistines came up yet again and spread themselves in the valley of Rephaim. (2 Samuel 5:22)"),
      { fn() { region.beasts = region.beasts.filter(b => b.room !== "rephaim"); regionGo(hbRoomX("rephaim", 15), -1, () => toast("They're back. Ask the LORD again (Up by Abiathar).")); } }]);
    return;
  }
  // the second: their line of shields. Straight at them isn't the way
  if (jrHas("jr_perazim") && d.x > x0 + RPH.WALL_STOP * T) {
    if (!jrHas("jr_ask2")) { d.x = x0 + RPH.WALL_STOP * T; d.vx = 0; rphTell("ask2", "It worked last time. But he hasn't asked this time (Up by Abiathar, left)."); return; }
    d.x = x0 + 16 * T; d.y = GR * T; d.vx = d.vy = 0; d.facing = -1; rph.fade = 0.9; snapCamera(); sfx("phil_shout", d.x + 400, 0.7);
    toast("A wall of shields. “You shall not go up. Circle around behind them.” (left)"); return;
  }
  if (jrHas("jr_ask2") && d.x < x0 + RTUNE.EDGE + BODY_W / 2 + 4 && held("left")) regionGo(hbRoomX("grove", 3), 1);
}
function rphAsk() {   // David kneels; Abiathar holds out the ephod, then prays (Glen's clips, Keilah's)
  const d = david, ab = rph.abi, second = jrHas("jr_ask1"), pose = n => ({ fn() { if (SPR[n]) { ab.spr = n; ab.t = 0; } } });
  rph.kneel = { t: 0 }; d.x = ab.x - RPH.KNEEL; d.vx = 0; d.facing = 1;
  const end = flag => ({ fn() { rph.kneel = null; regionAdd("taken", flag); } });
  rPlay([pose("abiathar_ephod"), { wait: 2 }, pose("abiathar_pray"),
    ...(!second ? [
      HB_SAY("David", "“Shall I go up against the Philistines? Will you deliver them into my hand?” (2 Samuel 5:19)"),
      HB_SAY("", "The LORD said to David, “Go up; for I will certainly deliver the Philistines into your hand.” (2 Samuel 5:19)"),
      end("jr_ask1"), { fn() { sfx("war_horn", undefined, 0.6); toast("Go up! (right)"); } }]
    : [
      rphFilm("../assets/video/film_rephaim_ask.mp4", [[0.8, 5.4, "", "“Wait for the LORD. Be strong, and let your heart take courage.” (Psalm 27:14)"]]),
      HB_SAY("", "David inquired of the LORD again. He said, “You shall not go up. Circle around behind them, and attack them in front of the mulberry trees.” (2 Samuel 5:23)"),
      HB_SAY("", "“When you hear the sound of marching in the tops of the mulberry trees, then stir yourself up; for then the LORD has gone out before you to strike the army of the Philistines.” (2 Samuel 5:24)"),
      end("jr_ask2"), { fn() { toast("Circle around behind them (left)."); } }]),
    pose(SPR.abiathar_stand ? "abiathar_stand" : "abiathar_talk")]);
}

// ---- the mulberry trees: wait ------------------------------------------------------------------------------------------
function rphGrove(dt, r, d, free) {
  const x0 = r.c0 * T;
  if (jrHas("jr_rephaim")) {   // (won, but left before the ark came in: on to it)
    if (!jrHas("jr_ark") && !rph.busy && free && !region.trans && !region.jscene) { rph.busy = true; jrArk(); }
    return;
  }
  if (jrHas("jr_marched")) { rphCapUpdate(dt, r, d, free); return; }
  if (!free || region.trans || d.deadT > 0) return;
  rphTell("wait", "They haven't seen you. Stay back in the trees, and listen for the marching.");
  const was = rph.wait; rph.wait += dt;
  for (const [at, len] of RPH.WIND) if (was < at && rph.wait >= at) { rph.wind = len; rphRustle(len, 0.8); }
  const line = x0 + RPH.LINE * T;
  if (d.x > line || stones.some(s => s.life > 0 && s.x > line + 3 * T)) {   // too soon: they hear him
    d.x = x0 + 15 * T; d.y = GR * T; d.vx = d.vy = 0; d.facing = 1; stones.length = 0; snapCamera();
    for (const b of region.beasts) if (b.rout) Object.assign(b, { x: b.hx, y: b.hy, state: "wait", t: 0, hp: PHIL.HP, air: false, vy: 0 });   // (back to their posts)
    rph.fade = 0.9; sfx("phil_shout_2", d.x + 300, 0.8);
    toast(rph.wind > 0 ? "That was only the wind. Wait for the marching." : "Too soon! They heard you. Wait for the marching in the treetops.");
    rph.wait = Math.max(0, rph.wait - RPH.EARLY_BACK); rph.wind = 0; return;
  }
  if (rph.wait >= RPH.MARCH_AT) {
    regionAdd("taken", "jr_marched"); rph.march = 7; rph.stepT = 0;
    toast("The sound of marching in the tops of the mulberry trees! Now! (right)");
  }
}

// ---- their captain -----------------------------------------------------------------------------------------------------
function rphCapOff() { rph.cap = null; rph.capHelp = false; region.save.taken = region.save.taken.filter(k => k !== "jr_half"); }
const rphFight = () => !!rph.cap && rph.cap.st !== "flee" && david.deadT <= 0;   // (main.js: the boss music)
const rphOpen = c => c.st === "open";
function rphCapUpdate(dt, r, d, free) {
  const C = RPH.CAP, x0 = r.c0 * T;
  // the LORD has gone out before him: one hit, and they throw down their shields
  for (const b of region.beasts) if (b.rout && b.hp > 1) b.hp = 1;
  if (d.deadT > 0) { rphCapOff(); return; }   // (back at the press: the captain's whole again)
  if (!rph.cap) {
    if (free && !region.trans && d.x > x0 + C.WAKE * T) {
      rph.cap = { x: x0 + C.AT * T, y: GR * T, hp: C.HP, st: "guard", t: 0, dur: 2, dir: -1, flash: 0, cool: 0, next: C.MARCH[0], lunges: 0 };
      sfx("phil_roar", rph.cap.x, 0.8); toast("Their captain! His shield stops everything. Let him lunge, then strike.");
    }
    return;
  }
  const c = rph.cap; c.t += dt; c.flash = Math.max(0, c.flash - dt); c.cool = Math.max(0, c.cool - dt);
  if (c.st === "flee") { c.x += c.dir * 340 * dt; return; }
  if (!free) return;
  const half = c.hp <= C.HP / 2, go = (st, dur = 0) => { c.was = c.st; c.st = st; c.t = 0; c.dur = dur; c.took = 0; };
  if (half && !rph.capHelp) { rph.capHelp = true; regionAdd("taken", "jr_half"); sfx("phil_shout_3", c.x, 0.8); toast("He calls the last of his men!"); }
  // the marching over the treetops, now and then: he looks up, and his shield comes down
  if ((c.next -= dt) <= 0 && c.st !== "lunge") { c.next = C.MARCH[0] + C.MARCH[1]; rph.march = C.MARCH[1]; rph.stepT = 0; go("open", C.MARCH[1]); rphTell("look", "The marching again! He's looking up. Strike!"); }
  if (c.st === "guard") {
    if (Math.abs(d.x - c.x) > 20) c.dir = Math.sign(d.x - c.x);
    // (Glen 12-07: "make the captain run") far off, he runs at David (his run sheet); near, he steps in behind his shield
    const far = Math.abs(d.x - c.x); c.running = far > C.RUN_FAR * T; c.moving = far > 150;
    if (far > 150) c.x += c.dir * (c.running ? C.RUN : C.WALK) * (half ? 1.5 : 1) * dt;
    if (c.t > c.dur && Math.abs(d.x - c.x) < 11 * T) go("wind", C.WIND * (half ? 0.8 : 1));
  } else if (c.st === "wind") { if (c.t > c.dur) { go("lunge", C.LUNGE_T); c.hit = false; sfx("phil_hedad", c.x, 0.8); } }
  else if (c.st === "lunge") {
    c.x += c.dir * C.LUNGE * dt;
    const ahead = (d.x - c.x) * c.dir;
    if (!c.hit && ahead > -24 && ahead < 120 && d.y > c.y - 70) {   // (over it: jump; or the shield, turned to him)
      c.hit = true;
      if (d.shield && Math.sign(c.x - d.x) === d.facing) { sfx("stone_hit", d.x, 0.9, 0.7); go("open", C.OPEN); }
      else hurtDavid(c.x);
    }
    if (c.st === "lunge" && c.t > c.dur) { if (half && c.lunges++ % 2 === 0) { c.dir = Math.sign(d.x - c.x) || c.dir; go("wind", 0.35); } else go("open", C.OPEN); }
  } else if (c.st === "open" && c.t > c.dur) go("guard", C.GUARD[0] + Math.random() * (C.GUARD[1] - C.GUARD[0]));
  c.x = Math.max(x0 + C.X[0] * T, Math.min(x0 + C.X[1] * T, c.x));
}
function rphHit(s) {
  const c = rph.cap; if (!rphIn("grove") || !c || c.st === "flee") return false;
  if (Math.abs(s.x - c.x) > 34 || s.y > c.y + 4 || s.y < c.y - 140) return false;
  if (c.cool > 0) return true;   // (one sword stroke, one hit)
  c.cool = s.sword ? 0.35 : 0.05;
  if (!rphOpen(c) && Math.sign(s.vx || -c.dir) !== c.dir) {   // (on his shield; from behind it gets through)
    if (!s.sword) stoneHit(s, 0.4); sfx("stone_hit", c.x, 0.6, 1.6);
    rphTell("shield", "His shield turns it. Strike after he lunges, or when the marching comes."); return true;
  }
  const n = s.power ? 3 : s.charged ? 2 : 1; c.hp -= n; c.took = (c.took || 0) + n; c.flash = 0.25; if (!s.sword) stoneHit(s); sfx("lion_hit", c.x, 0.6, 1.2);
  if (c.hp <= 0) rphWon(c);
  else if (c.st === "open" && c.took >= RPH.CAP.TAKES) { c.st = "guard"; c.t = 0; c.took = 0; c.dur = RPH.CAP.GUARD[0]; }
  return true;
}
function rphWon(c) {
  c.hp = 0; c.st = "flee"; c.t = 0; c.dir = 1; rph.busy = true; rph.march = 5; rph.stepT = 0;
  sfx("phil_nusu_1", c.x, 0.9);   // "Nusu!" (Run!)
  for (const b of region.beasts) if (b.room === "grove" && !b.dead && !beastAway(b) && b.state !== "flee") { b.state = "flee"; b.t = 0; b.fleeDir = 1; }
  regionAdd("taken", "jr_rephaim"); regionAdd("taken", "jx_rephaim");
  rPlay([{ wait: 3 },
    HB_SAY("", "David did so, as the LORD commanded him, and struck the Philistines all the way from Geba to Gezer. (2 Samuel 5:25)"),
    { fn() { jrArk(); } }]);   // (Glen 12-07: no journal here, then one line, then the journal again: on to the ark; one journal at its end)
}

// ---- sounds: made here (no recording of an army in the treetops) -------------------------------------------------------
function rphNoise(dur, vol, freq) {
  if (typeof audioUnlocked === "undefined" || !audioUnlocked) return;
  try {
    const ac = chimeCtx || (chimeCtx = new (window.AudioContext || window.webkitAudioContext)()), t0 = ac.currentTime;
    if (!rph.buf) { rph.buf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const a = rph.buf.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; }
    const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); src.buffer = rph.buf; src.loop = true;
    f.type = "bandpass"; f.frequency.value = freq; f.Q.value = 0.6;
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol * sfxMul()), t0 + dur * 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f).connect(g).connect(ac.destination); src.start(t0, Math.random()); src.stop(t0 + dur + 0.05);
  } catch (e) {}
}
const rphRustle = (dur, k = 1) => rphNoise(dur, 0.12 * k, 2400);   // (wind in the leaves)
function rphFoot() {   // one footfall of the host in the treetops: a low thud, and the leaves with it
  rph.foot++; rphNoise(0.22, 0.14, 1500); finalBlow.shake = Math.max(finalBlow.shake, 0.32); rph.shook = true;
  if (typeof audioUnlocked === "undefined" || !audioUnlocked) return;
  try {
    const ac = chimeCtx || (chimeCtx = new (window.AudioContext || window.webkitAudioContext)()), t0 = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(rph.foot % 2 ? 105 : 92, t0); o.frequency.exponentialRampToValueAtTime(42, t0 + 0.2);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, 0.6 * sfxMul()), t0 + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.3);
    o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + 0.32);
  } catch (e) {}
}

// ---------------------------------------------------------------------------------------------------------------------
// drawing
function rphTrees(r, camX) {   // the treetops moving: a little in the wind; in waves, left to right, gold along them, at the marching
  if (!r.grass || (rph.wind <= 0 && rph.march <= 0)) return;
  const im = roomImg(r.mid); if (!im || !im.naturalWidth) return;
  const w = im.naturalWidth, h = im.naturalHeight, rel = camX - r.c0 * T, o = -((rel * RPH.MID_P) % w + w) % w, S = 8, top = Math.round(h * 0.6), on = rph.march > 0;
  const amp = on ? 11 * Math.min(1, rph.march) : 4 * Math.min(1, rph.wind);
  for (let x = o; x < W; x += w) for (let i = 0; i < w; i += S) {
    const sx = x + i; if (sx < -S || sx > W) continue;
    const wave = Math.max(0, Math.sin(sx / (on ? 70 : 120) - rph.t * (on ? 7.5 : 4)));
    ctx.drawImage(im, i, 0, Math.min(S, w - i), top, Math.round(sx), r.midY - wave * amp, S + 1, top);
  }
  if (on) {
    ctx.save(); ctx.globalCompositeOperation = "lighter";
    for (let k = 0; k < 4; k++) { const gx = ((rph.t * 420 + k * 430) % (W + 400)) - 200, gy = r.midY + 45, g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 170);
      g.addColorStop(0, `rgba(255,205,110,${0.34 * Math.min(1, rph.march)})`); g.addColorStop(1, "rgba(255,190,90,0)"); ctx.fillStyle = g; ctx.fillRect(gx - 170, gy - 170, 340, 340); }
    ctx.restore();
  }
}
function rphFloor(r, camX) {   // Glen's grass, its own floor
  const im = roomImg("w8/jerusalem/rephaim/near.png"); if (!im || !im.naturalWidth) return false;
  const F = RPH.FLOOR, w = im.naturalWidth * F.K, x0 = r.c0 * T - camX, x1 = x0 + r.w * T;
  ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, x1 - x0, H); ctx.clip();
  const iw = im.naturalWidth, L = F.LINE, y1 = GR * T - F.UP;   // (the solid grass from just over the ground line to the screen's bottom, then the tufts over its top edge)
  for (let x = x0; x < x1; x += w - 1) if (x + w > 0 && x < W) {
    ctx.drawImage(im, 0, L, iw, im.naturalHeight - L, Math.round(x), y1, Math.ceil(w), H - y1);
    ctx.drawImage(im, 0, 0, iw, L, Math.round(x), Math.round(y1 + 1 - L * F.K), Math.ceil(w), L * F.K);
  }
  ctx.restore(); return true;
}
function rphDraw(camX) {
  const r = region.room; if (!r || !r.grass) return;
  if (r.id === "rephaim") {
    if (jrHas("jr_came") && !region.script.length && (!jrHas("jr_ask1") || (jrHas("jr_perazim") && !jrHas("jr_ask2")))) upHint(rph.abi.x - camX, FOOT - 175);
    if (jrHas("jr_perazim")) RPH.WALL.forEach((k, i) => drawSprite("gath_elite_block_hold", frameOf("gath_elite_block_hold", rph.t + i * 0.3), (r.c0 + k) * T - camX, FOOT, -1, 1));
    return;
  }
  const c = rph.cap; if (!c) return;
  // (Glen 12-07: his captain clip, tools/vid2sprite.py: phcap_walk, phcap_run, and phcap_lunge: crouch 0-2, the thrust 3-8,
  //  back up 9-11) standing his ground, his shield up; walking or running at David; the lunge, wound up, thrust, recovered
  const L = SPR.phcap_lunge, by = (t, a, b) => a + Math.min(b - a, Math.floor(Math.max(0, t) * (b - a + 1)));
  let nm, f;
  if (c.st === "guard") nm = c.running && SPR.phcap_srun ? "phcap_srun" : c.moving && SPR.phcap_swalk ? "phcap_swalk" : "gath_elite_block_hold";   // (Glen 12-07, his second clip: shield up as he comes)
  else if (c.st === "flee") nm = SPR.phcap_run ? "phcap_run" : "gath_elite_run";
  else if (L && c.st === "wind") { nm = "phcap_lunge"; f = by(c.t / c.dur, 0, 2); }
  else if (L && c.st === "lunge") { nm = "phcap_lunge"; f = by(c.t / c.dur, 3, 8); }
  else if (L && c.st === "open" && c.was === "lunge" && c.t < 0.45) { nm = "phcap_lunge"; f = by(c.t / 0.45, 9, 11); }
  else nm = { wind: "gath_elite_thrust", lunge: "gath_elite_lunge", open: "gath_elite_idle" }[c.st];
  if (f == null) f = nm === "gath_elite_thrust" ? Math.min(4, Math.floor(c.t / c.dur * 5)) : frameOf(nm, c.t);
  const a = c.st === "flee" ? Math.max(0, 1 - c.t / 2.6) : 1; if (a <= 0) return;
  drawSprite(nm, f, c.x - camX, FOOT, c.dir, RPH.CAP.K, a, c.flash > 0 ? "brightness(2)" : "");
}
function rphDrawFront(camX) {   // the trees he goes behind; leaves coming down
  const r = region.room; if (!r || !r.grass) return;
  const sway = Math.max(rph.wind, rph.march > 0 ? 1.4 : 0);
  for (const [rm, k, n, size] of RPH.FRONT) if (rm === r.id) {
    const x = (r.c0 + k) * T - camX; if (x < -300 || x > W + 300) continue;
    if (!sway) { drawItem(n, x, FOOT + 14, size); continue; }
    ctx.save(); ctx.translate(x, FOOT + 14); ctx.rotate(Math.sin(rph.t * 3 + k) * 0.012 * sway); drawItem(n, 0, 0, size); ctx.restore();   // (in the wind, or the marching, they move too)
  }
  if (rph.wind <= 0 && rph.march <= 0) return;
  const n = rph.march > 0 ? 46 : 18; ctx.save();
  for (let i = 0; i < n; i++) {
    const sp = 120 + (i * 37) % 90, x = ((i * 173 + rph.t * sp * 1.6 - camX * 0.9) % (W + 60) + W + 60) % (W + 60) - 30, y = (i * 97 + rph.t * sp) % (GR * T);
    ctx.fillStyle = i % 3 ? "#7d9440" : "#c9a84c"; ctx.globalAlpha = 0.85 * Math.min(1, Math.max(rph.wind, rph.march));
    ctx.save(); ctx.translate(x, y); ctx.rotate(rph.t * 3 + i); ctx.beginPath(); ctx.ellipse(0, 0, 6, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}
function rphDrawOver() {
  const r = region.room; if (!r || !r.grass) return;
  ctx.fillStyle = "rgba(38,24,52,0.16)"; ctx.fillRect(0, 0, W, H);   // (dusk, as his sky is)
  const c = rph.cap;
  if (c && c.st !== "flee") {
    const w = 420, x = (W - w) / 2, y = 58; ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.6)"; ctx.fillRect(x - 4, y - 4, w + 8, 20); ctx.fillStyle = "#3a1414"; ctx.fillRect(x, y, w, 12);
    ctx.fillStyle = "#c23a2c"; ctx.fillRect(x, y, w * Math.max(0, c.hp / RPH.CAP.HP), 12);
    ctx.textAlign = "center"; hudText("The Philistine captain", W / 2, y - 10, 18); ctx.textAlign = "left"; ctx.restore();
  }
  if (rph.fade > 0) { ctx.fillStyle = `rgba(0,0,0,${Math.min(1, rph.fade * 1.5)})`; ctx.fillRect(0, 0, W, H); }
}
