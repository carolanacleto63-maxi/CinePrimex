const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('index.html', 'utf8');
const inline = html.match(/<script>([\s\S]*?)<\/script>/);
if (!inline) throw new Error('Inline application script not found');
new vm.Script(inline[1], { filename: 'CinePrimex.inline.js' });

const ids = new Set([...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]));
const requested = [...inline[1].matchAll(/getElementById\(["']([^"']+)["']\)/g)].map(m => m[1]);
const dynamicIds = new Set(['loadmeta']);
const missing = [...new Set(requested)].filter(id => !ids.has(id) && !dynamicIds.has(id));
if (missing.length) throw new Error('Missing HTML IDs: ' + missing.join(', '));

for (const file of ['manifest.webmanifest', 'sw.js', 'icon.svg', 'README.md']) {
  if (!fs.existsSync(file)) throw new Error('Required file missing: ' + file);
}
if (!html.includes('https://cdn.jsdelivr.net/npm/hls.js@1')) throw new Error('Hls.js player library is not linked');
if (!html.includes("serviceWorker.register('./sw.js')")) throw new Error('Service worker registration missing');

console.log('CinePrimex static smoke test passed: inline JS syntax, DOM IDs, PWA files and HLS link.');
