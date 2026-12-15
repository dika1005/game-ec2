// Jalankan dengan node rancangan/kemas.mjs untuk memperbarui pratinjau mandiri.
import { readFileSync, writeFileSync } from 'node:fs';

const source = new URL('../public/rancangan/', import.meta.url);
const output = new URL('Epic-Conquest-2.html', import.meta.url);
const read = (path) => readFileSync(new URL(path, source), 'utf8');
const types = { webp: 'image/webp', svg: 'image/svg+xml', mp3: 'audio/mpeg', woff2: 'font/woff2' };

function embed(path) {
  const mime = types[path.split('.').pop()];
  if (!mime) throw new Error('Format belum didukung untuk ' + path);
  const data = readFileSync(new URL(path, source)).toString('base64');
  return 'data:' + mime + ';base64,' + data;
}

// Gambar yang sama dapat muncul di panorama, miniatur dan latar CSS.
// Simpan satu salinan saja, langsung pada elemen pertama yang memakainya.
const media = new Map();
let html = read('index.html')
  .replace(/ *<link rel="preload"[^>]*>\n/g, '')
  .replace(/(href|src)="(assets\/[^"]+)"/g, (_, attribute, path) => {
    if (media.has(path)) return 'data-copy-src="' + media.get(path) + '"';
    const id = 'asset-' + media.size;
    media.set(path, id);
    return 'data-source="' + id + '" ' + attribute + '="' + embed(path) + '"';
  });

const css = read('gaya.css').replace(/url\(['"]?(assets\/[^'"\)]+)['"]?\)/g, (_, path) =>
  media.has(path) ? 'var(--' + media.get(path) + ')' : 'url("' + embed(path) + '")'
);
const attach = [
  'for (const original of document.querySelectorAll("[data-source]")) {',
  '  const id = original.dataset.source;',
  '  const url = original.src || original.href;',
  '  document.documentElement.style.setProperty("--" + id, "url(" + url + ")");',
  '  for (const copy of document.querySelectorAll("[data-copy-src=" + id + "]")) copy.src = url;',
  '}',
].join('\n');
const licenses = ['cinzel', 'plus-jakarta-sans'].map(name => read('assets/fonts/' + name + '-LICENSE.txt'));
html = html
  .replace('<link rel="stylesheet" href="gaya.css">', () => '<style>\n' + css + '</style>')
  .replace('    <script src="gerak.js" defer></script>\n', '')
  .replace('</body>', () => '<script>\n' + attach + '\n</script>\n<script>\n' + read('gerak.js') +
    '</script>\n<script type="text/plain" id="font-licenses">\n' + licenses.join('\n') + '</script>\n</body>');
writeFileSync(output, html);
console.log('Pratinjau tersimpan di', output.pathname);
