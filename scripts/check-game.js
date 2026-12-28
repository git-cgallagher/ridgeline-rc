// CI smoke check: the game's inline script must parse, and the desktop build must have its CSP and no Google Fonts links.
// Run after `npm run build:app` (npm run check does both).
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
// Every <script> element, in any case, spacing or with attributes, as browsers read them (CodeQL js/bad-tag-filter).
// The page must have exactly one, written <script>…</script> with the code inline, so nothing goes unchecked.
const SCRIPT_TAG = /<script\b[^>]*>([\s\S]*?)<\/script\b[^>]*>/gi;
function gameScript(page) {
  const found = [...page.matchAll(SCRIPT_TAG)];
  if (found.length !== 1) return { error: `expected one inline <script>, found ${found.length}` };
  const [[element, body]] = found;
  if (element !== '<script>' + body + '</script>') return { error: 'the <script> must be a plain <script>…</script> with the code inline' };
  if (!body.trim()) return { error: 'the <script> is empty' };
  return { body };
}
// Self-test, run first.
if (gameScript('<script>a</script>').body !== 'a') throw new Error('the script check refuses a plain inline script');
for (const bad of ['', '<script src="game.js"></script>', '<script src="game.js">a</script>', '<SCRIPT>a</SCRIPT>',
  '<script type="module">a</script>', '<script>a</script >', '<script>a</SCRIPT </script>', '<script>\n</script>',
  '<script>a</script><SCRIPT>b</SCRIPT>', '<script>a</script><script>b</script>']) {
  if (!gameScript(bad).error) throw new Error('the script check passes ' + JSON.stringify(bad));
}

const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const game = gameScript(page);
if (game.error) throw new Error('index.html: ' + game.error);
new vm.Script(game.body, { filename: 'index.html' });

const app = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');
if (!app.includes('Content-Security-Policy')) throw new Error('app/index.html is missing its Content-Security-Policy');
if (/fonts\.(googleapis|gstatic)\.com/.test(app)) throw new Error('app/index.html still links Google Fonts');
for (const f of ['Silkscreen', 'Atkinson Hyperlegible']) if (!app.includes(`font-family: "${f}"`)) throw new Error(`app/index.html is missing bundled font ${f}`);
console.log('Game script parses; desktop page has its CSP and bundled fonts');
