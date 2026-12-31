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

const fixtures = ['tests/fixtures/demo.m3u', 'tests/fixtures/catalogo.txt', 'tests/fixtures/indice.txt', 'tests/fixtures/filmes-A.txt', 'tests/fixtures/series-A.txt'];
for (const file of fixtures) if (!fs.existsSync(file)) throw new Error('Fixture missing: ' + file);
const classifySource = inline[1].match(/function classifyM3U\(name,url,group,typeHint\)\{[^\n]*\}/)?.[0];
const resolverSource = inline[1].match(/function resolveSaimoSources\(raw,bases\)\{[^\n]*\}/)?.[0];
const channelParserSource = inline[1].match(/function parseSaimoChannelRows\(txt,base,kind\)\{[^\n]*\}/)?.[0];
if (!classifySource || !resolverSource || !channelParserSource) throw new Error('Expected parser functions not found');
const classify = new Function(classifySource + ';return classifyM3U')();
if (classify('Demo Anime S01E01', 'https://example.invalid/episode.mkv', 'Anime', 'series') !== 'series') throw new Error('Anime/episode M3U classification failed');
if (classify('Demo Movie', 'https://example.invalid/movie.mp4', 'Filmes', 'movie') !== 'movie') throw new Error('Movie M3U classification failed');
const resolve = new Function(resolverSource + ';return resolveSaimoSources')();
const urls = resolve('dub=0:1001,https://example.invalid/movie.mp4', {'0':'https://example.invalid/media/'});
if (urls[0] !== 'https://example.invalid/media/1001.mp4' || urls.length !== 2) throw new Error('Saimo numbered base resolver failed');
const sampleItems = [];
const parseChannels = new Function('items', channelParserSource + ';return parseSaimoChannelRows')(sampleItems);
const sample = fs.readFileSync('tests/fixtures/catalogo.txt', 'utf8');
if (parseChannels(sample, 'https://example.invalid/catalog/', 'channel') !== 1 || sampleItems[0].sources.length !== 2) throw new Error('Saimo channel catalog parser failed');

console.log('CinePrimex static + parser smoke test passed: inline JS syntax, DOM IDs, PWA files and HLS link.');
