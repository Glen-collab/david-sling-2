// (12-07) Rephaim's two films: the valley as he first comes in; the mulberry trees as he asks the second time
startSetup = () => {}; setup.active = false; helpT = 0; window.RPH_FILMS = true;
const log = m => TEST_ERRORS.push("INFO " + m);
const src = () => (preFilm.active ? "on " : "off ") + (preFilm.opts ? preFilm.opts.src.split("/").pop() : "none");
testRun([{ keys: [], n: 20 }, { n: 1, fn() { log("came: " + src()); preFilm.end(); } },
  { keys: [], n: 5 }, { n: 1, fn() { region.script.length = 0; region.wait = 0; hb.cine = null; dialog.t = 0; log("after: " + src() + " came " + jrHas("jr_came"));
    regionAdd("taken", "jr_came"); regionAdd("taken", "jr_ask1"); regionAdd("taken", "jr_perazim"); david.x = rph.abi.x - 60; rphAsk(); } },
  { keys: [], n: 40, fn() { if (!this.l) { this.l = 1; } } }, { n: 1, fn() { log("ask2 +40: " + src() + " say " + (dialog.say || "").slice(0, 30)); } },
  { keys: [], n: 60 }, { n: 1, fn() { log("ask2 +100: " + src()); } }]);
