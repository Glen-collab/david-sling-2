// (12-07) every Scene has its words, and they show over it (the clip's time set by hand: headless video doesn't play)
startSetup = () => {}; setup.active = false; helpT = 0;
const fake = t => ({ currentTime: t, videoWidth: 0, readyState: 0, ended: false, pause() {}, play() { return Promise.resolve(); } });
testRun([{ keys: [], n: 5 }, { n: 1, fn() {
    TEST_ERRORS.push("INFO words: " + sceneList().map(c => c.file + "=" + c.words.length).join(" "));
    dialog.t = 0; } },
  { keys: ["Enter"], n: 2 }, { n: 1, fn() { Menu.go("scenes"); Menu.playScene(sceneList()[18]); Menu.clip = fake(2.5); Menu.playT = 1; } }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { Menu.playing = sceneList()[3]; Menu.clip = fake(16); } }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { Menu.stopScene(); Menu.close(); preFilm.start({ src: "../assets/video/ark_enter.mp4", words: P2_WORDS.ark_enter }, () => {}); } }, { keys: [], n: 2 },
  { n: 1, fn() { preFilm.clip = fake(2.5); preFilm.t = 3; } }, { keys: [], n: 1, snap: true }]);
