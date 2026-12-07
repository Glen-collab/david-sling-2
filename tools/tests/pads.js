// (12-07) Xbox, PlayStation and 8BitDo pads (faked: the browser's getGamepads): their defaults, their button words, the
//  Settings page for each, and the setup asking for moves
startSetup0 = startSetup; startSetup = () => {}; setup.active = false; helpT = 0;
const IDS = { xbox: "Xbox Wireless Controller (STANDARD GAMEPAD Vendor: 045e Product: 0b13)", playstation: "DualSense Wireless Controller (STANDARD GAMEPAD Vendor: 054c Product: 0ce6)",
  "8bitdo": "8BitDo Pro 2 (STANDARD GAMEPAD Vendor: 2dc8 Product: 6006)" };
const fake = (id, down = []) => ({ id, index: 0, connected: true, mapping: "standard", axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, (_, i) => ({ pressed: down.includes(i), value: down.includes(i) ? 1 : 0 })) });
let PAD = null; navigator.getGamepads = () => [PAD]; window.readPad = () => PAD;   // (simgame/test.js turns controllers off)
const steps = [{ keys: [], n: 5 }];
for (const fam of ["xbox", "playstation", "8bitdo"]) steps.push(
  { n: 1, fn() { PAD = fake(IDS[fam]); lastInput = "pad"; SETTINGS.controller = "keyboard"; wordCache.t = -1e9; kbCache.t = -1e9;
    const st = i => Object.entries(defaultPadState(fake(IDS[fam], [i]))).filter(([, v]) => v).map(([k]) => k).join("+") || "-";
    TEST_ERRORS.push("INFO " + fam + ": kind " + controllerKind() + "; buttons 0..5,6,8,9 -> " + [0, 1, 2, 3, 4, 5, 6, 8, 9].map(i => PAD_NAMES[fam][i] + "=" + st(i)).join(" ") +
      "; words: '" + keyWords("Press A to jump, B: throw, Start: pause") + "' harp " + keyText("{harp}")); } },
  { n: 1, fn() { SETTINGS.controller = fam; Menu.open("pause"); Menu.go("controls"); } }, { keys: [], n: 2 }, { keys: [], n: 1, snap: true },
  { n: 1, fn() { Menu.close(); } });
steps.push({ n: 1, fn() { PAD = fake(IDS.playstation); startSetup0(0); setup.wait = 0; setup.step = 5; setup.map = { up: 1, down: 1, left: 1, right: 1, a: { type: "button", index: 0 } }; } }, { keys: [], n: 1, snap: true });
testRun(steps);
