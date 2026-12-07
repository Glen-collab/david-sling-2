// ---------------------------------------------------------------------------------------------------------------------
// The end of Part Two (Glen 12-07: "Create an ending and game credits like a real game"). After the ark's last Journal
// page and the card (B: on to the road), in place of the road:
//   1. the epilogue: a few lines of what came after, over stills from Glen's own films
//   2. THE END
//   3. the credits roll, the films going by behind them: who made it, then the cast, each one in his own sprite
//   4. YOUR JOURNEY: David's card over every place (region.js CARD_BY_KEY + Gibeah's CARD), the Truths, the places
//   5. every bullet filled (Glen fills every star): a last page, what God said of David (Acts 13:22)
//   6. back to the title screen
// His song (my_heart_is_steadfast_full.mp3) plays on under all of it. Hold A: roll faster. Start: to the end of the roll.
// All the words are drafts for Glen. To watch it alone: the Jerusalem stage, then ending2.start() (tools/tests/ending.js).
// ---------------------------------------------------------------------------------------------------------------------
const ENDING = {
  STILLS: 16,              // assets/backgrounds/credits/00..15.jpg: one from each of Glen's films, in story order
  SPEED: 44,               // px a second the credits roll (hold A: three times as fast)
  CAST_H: 128,             // how tall the cast are drawn (David's height)
  EPILOGUE: [              // [still, words, reference] (WEB)
    [12, "David lived in the stronghold, and called it the City of David.", "2 Samuel 5:9"],
    [15, "David grew greater and greater, for the LORD, the God of Armies, was with him.", "2 Samuel 5:10"],
    [11, "David was thirty years old when he began to reign, and he reigned forty years.", "2 Samuel 5:4"],
    [2, "And the LORD said to him: “Your house and your kingdom will be made sure forever before you. Your throne will be established forever.”", "2 Samuel 7:16"],
  ],
  CREDITS: [               // [kind, text, more]; kinds: title, sub, head, name, small, gap, cast [sprite, name, role, frame?], journey, verse
    ["title", "David"], ["sub", "Part Two: My Heart Is Steadfast"], ["gap"], ["gap"],
    ["head", "A game by"], ["name", "Glen"], ["gap"],
    ["head", "Story, worlds and art direction"], ["name", "Glen"], ["gap"],
    ["head", "“My Heart Is Steadfast”"], ["small", "a song from Psalm 57, written and sung by"], ["name", "Glen"], ["gap"],
    ["head", "The films"], ["small", "made by Glen with AI video tools, from his own pictures"], ["gap"],
    ["head", "Characters and places"], ["small", "made by Glen with AI image tools, then cut and painted by hand"], ["gap"],
    ["head", "Code"], ["name", "Claude (Anthropic), with Glen"], ["gap"],
    ["head", "Sounds"], ["small", "from Pixabay and other sound libraries (assets/sounds/SOURCES.md)"], ["gap"],
    ["head", "Scripture"], ["small", "quotations are from the World English Bible (public domain)"], ["gap"], ["gap"],
    ["head", "The Cast"], ["gap"],
    ["cast", "david_idle", "David", "shepherd, outlaw, king"],
    ["cast", "saul_walk", "Saul", "the first king of Israel", 0],
    ["cast", "jonathan_idle", "Jonathan", "his son, and David's brother in the LORD"],
    ["cast", "michal_idle", "Michal", "who let him down from the window"],
    ["cast", "samuel_stand", "Samuel", "the prophet at Ramah"],
    ["cast", "ahimelech_idle", "Ahimelech", "the priest at Nob"],
    ["cast", "achish_idle", "Achish", "king of Gath"],
    ["cast", "doeg_idle", "Doeg the Edomite", "who told Saul"],
    ["cast", "abiathar_stand", "Abiathar", "the priest who came with the ephod"],
    ["cast", "joab_idle", "Joab", "captain of David's army"],
    ["cast", "abishai_idle", "Abishai", "his brother"],
    ["cast", "asahel_idle", "Asahel", "swift as a gazelle"],
    ["cast", "benaiah_idle", "Benaiah", "one of the mighty men"],
    ["cast", "ziphite_watch", "The Ziphites", "who told where David hid", 0],
    ["cast", "erem_idle", "Erem", "a man in the woods with no name"],
    ["cast", "nabal_idle", "Nabal", "of Carmel"],
    ["cast", "abigail_idle", "Abigail", "who stopped David with kindness"],
    ["cast", "abner_talk", "Abner", "captain of Saul's army", 0],
    ["cast", "egyptian_sit", "The Egyptian", "left in a field, and shown kindness", 0],
    ["cast", "jeb_idle", "The Jebusites", "who said, “You will not come in here”"],
    ["cast", "phcap_walk", "The Philistine captain", "at the Valley of Rephaim", 0],
    ["gap"], ["small", "and David's mighty men, the men of Judah, and all Israel"], ["gap"], ["gap"],
    ["journey"], ["gap"], ["gap"],
    ["title", "Thank you for playing."], ["gap"],
    ["verse", "My heart is steadfast, God."], ["small", "I will sing, yes, I will sing praises. (Psalm 57:7)"],
  ],
  // every bullet on the card, every place: the last page (Glen fills every star)
  FULL: ["“I have found David the son of Jesse, a man after my heart, who will do all my will.”", "Acts 13:22"],
};
const ending2 = {
  active: false,
  start() {
    toastTime = 0;   // (no room name over it)
    Object.assign(this, { active: true, phase: "epi", t: 0, pt: 0, i: 0, y: H + 40, out: 0, journey: endJourney() });
    this.load(); this.song();
  },
  load() {   // (the stills: loaded as soon as Jerusalem is, so the first is there when the epilogue opens)
    if (!this.imgs) this.imgs = Array.from({ length: ENDING.STILLS }, (_, k) => { const m = new Image(); m.src = `../assets/backgrounds/credits/${String(k).padStart(2, "0")}.jpg?v=${window.BUILD || 0}`; return m; });
  },
  song() {
    if (typeof songToggle === "function" && typeof SONG_ON !== "undefined" && audioUnlocked) {   // his song on under it all
      songToggle(true); if (CARD_SONG && CARD_SONG.ended) { CARD_SONG.currentTime = 0; CARD_SONG.play().catch(() => {}); } }
  },
  rows() { return ENDING.CREDITS.map(([k]) => ({ title: 76, sub: 44, head: 34, name: 46, small: 32, gap: 30, cast: ENDING.CAST_H + 40, journey: 230, verse: 66 }[k] || 30)); },
  end() { return -this.rows().reduce((a, b) => a + b, 0) + H * 0.42; },
  update(dt) {
    this.t += dt; this.pt += dt;
    if (this.out) {
      this.out += dt;
      if (CARD_SONG) CARD_SONG.volume = Math.max(0, CARD_SONG.volume - dt * 0.4);
      if (this.out > 2.4 && !this.gone) { this.gone = true; if (CARD_SONG) CARD_SONG.pause(); try { sessionStorage.removeItem("david2TitleSeen"); } catch (e) {} location.href = "index.html"; }   // (the title screen)
      return;
    }
    const go = this.pt > 1.4 && (pressed("a") || pressed("start"));
    if (this.phase === "epi") {
      if (go || this.pt > 9) { this.pt = 0; if (++this.i >= ENDING.EPILOGUE.length) this.phase = "end"; }
    } else if (this.phase === "end") {
      if (go || this.pt > 5) { this.pt = 0; this.phase = "roll"; }
    } else if (this.phase === "roll") {
      const end = this.end();
      this.y = Math.max(end, this.y - ENDING.SPEED * (held("a") ? 3 : 1) * dt);
      if (pressed("start")) this.y = end;
      if (this.y <= end && this.pt > 3 && pressed("a")) { this.pt = 0; if (this.journey.full) this.phase = "full"; else this.out = 0.001; }
    } else if (this.phase === "full") {
      if (go) this.out = 0.001;
    }
  },
  still(k, a, zoom) {   // a still, filling the screen, slowly pushing in
    const m = this.imgs[k % this.imgs.length]; if (!m || !m.naturalWidth) return;
    const s = Math.max(W / m.naturalWidth, H / m.naturalHeight) * (1 + zoom * 0.06), w = m.naturalWidth * s, h = m.naturalHeight * s;
    ctx.globalAlpha = a; ctx.drawImage(m, (W - w) / 2, (H - h) / 2, w, h); ctx.globalAlpha = 1;
  },
  draw() {
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#0d0805"; ctx.fillRect(0, 0, W, H);
    ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    const fadeIn = Math.min(1, this.pt / 1.2);
    if (this.phase === "epi") {
      const [k, words, ref] = ENDING.EPILOGUE[this.i];
      this.still(k, fadeIn, this.pt / 9);
      const g = ctx.createLinearGradient(0, H * 0.55, 0, H); g.addColorStop(0, "rgba(10,6,3,0)"); g.addColorStop(1, "rgba(10,6,3,0.88)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = Math.min(1, Math.max(0, (this.pt - 0.5) / 1.2));
      ctx.font = "italic 30px Georgia, serif"; ctx.fillStyle = "#fff4dc"; ctx.shadowColor = "rgba(0,0,0,0.9)"; ctx.shadowBlur = 8;
      const lines = endWrap(words, W - 240); let y = H - 70 - lines.length * 40;
      for (const l of lines) { ctx.fillText(l, W / 2, y); y += 40; }
      ctx.font = "19px Georgia, serif"; ctx.fillStyle = "#e3cfa6"; ctx.fillText(ref, W / 2, y + 6);
      ctx.shadowBlur = 0; ctx.globalAlpha = 1;
    } else if (this.phase === "end") {
      ctx.globalAlpha = fadeIn; ctx.font = endHand(110); ctx.fillStyle = "#ffe3a0"; ctx.shadowColor = "rgba(255,170,40,0.7)"; ctx.shadowBlur = 24;
      ctx.fillText("The End", W / 2, H / 2 + 30); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
    } else if (this.phase === "roll") this.drawRoll();
    else if (this.phase === "full") {
      const g = ctx.createRadialGradient(W / 2, H * 0.1, 20, W / 2, H * 0.3, H); g.addColorStop(0, `rgba(255,240,190,${0.5 * fadeIn})`); g.addColorStop(1, "rgba(255,210,120,0)");
      this.still(15, 0.22 * fadeIn, 0); ctx.fillStyle = "rgba(12,7,3,0.45)"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = fadeIn;
      ctx.font = "16px sans-serif"; ctx.fillStyle = "rgba(255,236,200,0.85)"; ctx.fillText("EVERY BULLET ON DAVID'S CARD, IN EVERY PLACE", W / 2, H / 2 - 120);
      ctx.font = "italic 34px Georgia, serif"; ctx.fillStyle = "#fff4dc"; ctx.shadowColor = "rgba(0,0,0,0.8)"; ctx.shadowBlur = 10;
      let y = H / 2 - 40; for (const l of endWrap(ENDING.FULL[0], W - 260)) { ctx.fillText(l, W / 2, y); y += 46; }
      ctx.font = "20px Georgia, serif"; ctx.fillStyle = "#ffe3a0"; ctx.fillText(ENDING.FULL[1], W / 2, y + 10); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
    }
    if (this.pt > 1.4 && !this.out && this.phase !== "roll") endHint("A: next");
    if (this.phase === "roll" && this.y <= this.end() && this.pt > 3) endHint("A: continue");
    const f = this.out ? Math.min(1, this.out / 2.2) : Math.max(0, 1 - this.t / 1.5);
    if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
    ctx.restore(); ctx.textAlign = "left";
  },
  drawRoll() {
    // the films go by in story order as it rolls, the opening's harp first and the ark's dance last, under the end
    const N = ENDING.STILLS, p = Math.min(1, (H + 40 - this.y) / (H + 40 - this.end())), q = p * (N - 1), k = Math.floor(q), f = Math.min(1, (q - k) * 4);
    this.still(k, Math.min(1, this.pt / 1.5), q - k); if (k + 1 < N && f > 0) this.still(k + 1, f, 0);
    ctx.fillStyle = "rgba(12,7,3,0.55)"; ctx.fillRect(0, 0, W, H);
    const g = ctx.createLinearGradient(W * 0.2, 0, W * 0.8, 0);   // darker down the middle, under the words
    g.addColorStop(0, "rgba(12,7,3,0)"); g.addColorStop(0.5, "rgba(12,7,3,0.5)"); g.addColorStop(1, "rgba(12,7,3,0)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const rows = this.rows(), now = performance.now() / 1000; let y = this.y;
    ENDING.CREDITS.forEach(([kind, a, b, c, fr], n) => {
      const h = rows[n];
      if (y > -260 && y < H + 260) {
        ctx.shadowColor = "rgba(0,0,0,0.85)"; ctx.shadowBlur = 6;
        if (kind === "title") { ctx.font = endHand(70); ctx.fillStyle = "#ffe08a"; ctx.fillText(a, W / 2, y); }
        else if (kind === "sub") { ctx.font = "italic 26px Georgia, serif"; ctx.fillStyle = "#f1dfb8"; ctx.fillText(a, W / 2, y); }
        else if (kind === "head") { ctx.font = "16px sans-serif"; ctx.fillStyle = "rgba(255,230,190,0.8)"; ctx.fillText(a.toUpperCase(), W / 2, y); }
        else if (kind === "name") { ctx.font = "italic 32px Georgia, serif"; ctx.fillStyle = "#fff4dc"; ctx.fillText(a, W / 2, y); }
        else if (kind === "small") { ctx.font = "italic 20px Georgia, serif"; ctx.fillStyle = "#efe2c8"; ctx.fillText(a, W / 2, y); }
        else if (kind === "verse") { ctx.font = endHand(56); ctx.fillStyle = "#ffe3a0"; ctx.shadowColor = "rgba(255,170,40,0.8)"; ctx.shadowBlur = 18; ctx.fillText(a, W / 2, y); }
        else if (kind === "cast") {   // the sprite left of the middle, his name and part to the right
          const s = SPR[a], foot = y + ENDING.CAST_H * 0.5;
          if (s) { ctx.shadowBlur = 0; drawSprite(a, fr != null ? fr : frameOf(a, now + n * 0.37), W / 2 - 90, foot, 1, ENDING.CAST_H / TUNE.DAVID_HEIGHT); }
          ctx.shadowBlur = 6; ctx.textAlign = "left";
          ctx.font = "italic 32px Georgia, serif"; ctx.fillStyle = "#fff4dc"; ctx.fillText(a ? b : "", W / 2 - 10, y);
          ctx.font = "italic 19px Georgia, serif"; ctx.fillStyle = "#e3cfa6"; ctx.fillText(c || "", W / 2 - 10, y + 30);
          ctx.textAlign = "center";
        } else if (kind === "journey") this.drawJourney(y);
        ctx.shadowBlur = 0;
      }
      y += h;
    });
  },
  drawJourney(y) {
    const J = this.journey;
    ctx.font = "16px sans-serif"; ctx.fillStyle = "rgba(255,230,190,0.8)"; ctx.fillText("YOUR JOURNEY", W / 2, y);
    ctx.font = "24px Georgia, serif"; ctx.fillStyle = "#fff4dc";
    ctx.fillText(`David's card: ${J.got} of ${J.all} filled`, W / 2, y + 40);
    ctx.fillText(`Truths found: ${J.truths} of ${J.truthsAll}`, W / 2, y + 74);
    ctx.fillText(`Places walked all the way through: ${J.places} of ${J.placesAll}`, W / 2, y + 108);
    ctx.font = "italic 20px Georgia, serif"; ctx.fillStyle = J.full ? "#ffe3a0" : "#d9c6a0";
    ctx.fillText(J.full ? "Every one. There is one more page." : "Fill every bullet in every place, and there is one more page.", W / 2, y + 150);
  },
};
// the whole game's card: each place's own save (region.js regionSaveKey), its list (CARD_BY_KEY; Gibeah's is CARD)
function endJourney() {
  const keys = ["gibeah", ...Object.keys(CARD_BY_KEY)], J = { got: 0, all: 0, truths: 0, truthsAll: 0, places: 0, placesAll: keys.length };
  const saves = Object.fromEntries(keys.map(k => { try { return [k, JSON.parse(localStorage.getItem(slotKey("david2Region") + "_" + k) || "{}")]; } catch (e) { return [k, {}]; } }));
  const any = id => keys.some(k => (saves[k].taken || []).includes(id));
  if (typeof REGION !== "undefined" && region.save) saves[REGION.key] = region.save;   // (this place: what's in hand now)
  for (const k of keys) {
    const list = k === "gibeah" ? Object.fromEntries(CARD.map(t => [t.name, t.from])) : CARD_BY_KEY[k], own = saves[k].taken || [];
    if (own.includes("g_exit_open") || (k === "jerusalem" && own.includes("jr_ark"))) J.places++;
    for (const [id] of [].concat(...Object.values(list))) {
      const has = id === "g_exit_open" ? own.includes(id) : own.includes(id) || any(id);
      J.all++; if (has) J.got++;
      if (/truth/.test(id)) { J.truthsAll++; if (has) J.truths++; }
    }
  }
  J.full = J.got === J.all; return J;
}
const endHand = px => typeof caveatReady !== "undefined" && caveatReady ? `${px}px Caveat, Georgia, serif` : `italic ${Math.round(px * 0.72)}px Georgia, serif`;
function endWrap(text, w) { const out = []; let line = ""; for (const word of text.split(" ")) { const t = line ? line + " " + word : word; if (line && ctx.measureText(t).width > w) { out.push(line); line = word; } else line = t; } if (line) out.push(line); return out; }
function endHint(s) { ctx.save(); ctx.textAlign = "right"; ctx.font = "15px sans-serif"; ctx.fillStyle = "rgba(255,240,215,0.7)"; ctx.fillText(keyText(s), W - 16, H - 14); ctx.restore(); }
if (typeof REGION !== "undefined" && REGION.key === "jerusalem") addEventListener("load", () => ending2.load());
