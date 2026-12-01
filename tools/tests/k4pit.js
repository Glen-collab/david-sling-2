startSetup = () => {}; setup.active = false; helpT = 0;
const log = m => TEST_ERRORS.push("INFO " + m);
testRun([{ n: 1, fn() { region.crawl = null; } }, { keys: [], n: 30 }, { n: 1, fn() { const c = {}; for (const p of region.props) if (/pit|^p_(left|right)/.test(p.n)) c[p.n] = (c[p.n] || 0) + 1; log(JSON.stringify(c) + " " + JSON.stringify(PIT_OWN)); } }]);
