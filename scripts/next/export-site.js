/* Slim, self-contained copy of next/ for hosting.
   Usage: node scripts/next/export-site.js --out D:/projects/germany-guide [--max-mib 128]
          [--photo-quality 70] [--photo-workers 3]
   Reads the repo, writes only the --out folder (built in a hidden sibling, checked, then swapped in) and,
   through photos.py, a cache of encoded photos in the system temp folder. Needs python with Pillow. */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');

const REPO = path.resolve(__dirname, '../..');
const SRC = path.join(REPO, 'next');
const MARKER = '.germany-guide-export';
const MAX_BYTES = 128 * 1024 * 1024; // the host's limit
const MAX_FILES = 20000;

// An option this script does not know (--max-mib=112, a typo) must not be ignored: the size limit would be off.
const OPTIONS = ['--out', '--max-mib', '--photo-quality', '--photo-workers'];
const USAGE = 'usage: node scripts/next/export-site.js --out <folder> [--max-mib <n>] [--photo-quality <40-95>] [--photo-workers <n>]';
const unknown = process.argv.slice(2).find((a, i) => i % 2 === 0 && !OPTIONS.includes(a));
if (unknown !== undefined) fail('unknown argument "' + unknown + '"; ' + USAGE);
const argAt = process.argv.indexOf('--out');
if (argAt < 0 || !process.argv[argAt + 1]) fail(USAGE);
const OUT = path.resolve(process.argv[argAt + 1]);
const maxAt = process.argv.indexOf('--max-mib');
const MAX_MIB = maxAt < 0 ? 128 : Number(process.argv[maxAt + 1]);
if (!(MAX_MIB > 0)) fail('--max-mib needs a number above 0');
function wholeNumber(option, fallback, low, high) {
  const at = process.argv.indexOf(option);
  if (at < 0) return fallback;
  const value = process.argv[at + 1] || '';
  if (!/^\d+$/.test(value) || +value < low || +value > high)
    fail(option + ' needs a whole number from ' + low + ' to ' + high + ', got "' + value + '"');
  return +value;
}
const QUALITY = wholeNumber('--photo-quality', 70, 40, 95);
const WORKERS = wholeNumber('--photo-workers', 3, 1, 61);

function fail(message) { console.error('export failed: ' + message); process.exit(1); }
const within = (parent, child) => {
  const rel = path.relative(parent, child);
  return !rel || (!rel.startsWith('..') && !path.isAbsolute(rel));
};
if (within(REPO, OUT) || within(OUT, REPO)) fail('--out must be outside the repository: ' + OUT);
const existing = fs.lstatSync(OUT, { throwIfNoEntry: false });
if (existing) {
  if (!existing.isDirectory()) fail('--out is not a plain folder: ' + OUT);
  if (!fs.existsSync(path.join(OUT, MARKER))) fail('--out exists without ' + MARKER + ', not touching it: ' + OUT);
  if (fs.existsSync(path.join(OUT, '.git'))) fail('--out contains .git, not replacing it: ' + OUT);
}
const TMP = path.join(path.dirname(OUT), '.' + path.basename(OUT) + '-tmp-' + process.pid);
const OLD = path.join(path.dirname(OUT), '.' + path.basename(OUT) + '-old-' + process.pid);

/* ---------- attribution markdown -> html ---------- */
const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const EMAIL = /[<(]?\b[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}\b[>)]?/g;
const notes = { emails: [], noAuthor: [], noEntry: [], removedLinks: 0 };

// An address is dropped when a name remains; a bare address is shown as its local part.
function withoutEmail(cell, where) {
  if (!cell.match(EMAIL)) return cell;
  let shown = cell.replace(EMAIL, '').replace(/\s{2,}/g, ' ').trim();
  if (!/\p{L}/u.test(shown)) shown = cell.replace(EMAIL, (m) => m.replace(/^[<(]|[>)]$/g, '').split('@')[0]);
  notes.emails.push(where + ': "' + cell + '" shown as "' + shown + '"');
  return shown;
}

let links = 0;
const anchor = (url, text) => { links++; return '<a href="' + escapeHtml(url) + '" rel="noopener noreferrer">' + escapeHtml(text) + '</a>'; };
// Markdown links may sit inside other text, with [ ] in the label and ( ) in the URL.
function inline(text) {
  const plain = (s) => s.split(/(https?:\/\/[^\s<>"|]+)/)
    .map((part, i) => i % 2 ? anchor(part, part) : escapeHtml(part).replace(/`([^`]*)`/g, '<code>$1</code>'))
    .join('').replace(/\n/g, '<br>');
  const step = (c, open, close) => c === open ? 1 : c === close ? -1 : 0;
  let html = '';
  let done = 0;
  for (let at = text.indexOf(']('); at >= 0; at = text.indexOf('](', at + 2)) {
    let start = at;
    for (let depth = 1; depth && --start >= done;) depth += step(text[start], ']', '[');
    let end = at + 1;
    for (let depth = 1; depth && ++end < text.length;) depth += step(text[end], '(', ')');
    const url = text.slice(at + 2, end);
    if (start < done || end >= text.length || !/^https?:\/\/\S+$/.test(url)) fail('attribution link not understood: ' + text);
    html += plain(text.slice(done, start)) + anchor(url, text.slice(start + 1, at));
    done = end + 1;
  }
  return html + plain(text.slice(done));
}

function attributionPage(markdown, cc) {
  const body = [];
  let title = 'Image attribution';
  let noEntry = false;
  let block = null; // {kind: 'p' | 'li' | 'row', text}
  let rows = [];
  const flushTable = () => {
    if (!rows.length) return;
    const data = rows.filter((r) => !/^\|[\s|:-]+\|$/.test(r));
    const cells = data.map((r) => r.slice(1, -1).split('|').map((c) => c.trim()));
    const head = cells.shift();
    body.push('<table><thead><tr>' + head.map((c) => '<th>' + inline(c) + '</th>').join('') + '</tr></thead><tbody>');
    for (const row of cells) {
      while (row.length > head.length) row[1] += ' (' + row.pop() + ')'; // a trailing note column (uk) goes after the source
      const where = cc + ' ' + row[0].replace(/`/g, '');
      while (row.length < head.length) row.push('');
      const last = head.length - 1;
      if (!row[last]) { row[last] = '(not stated in the source file)'; notes.noAuthor.push(where); }
      body.push('<tr>' + row.map((c, i) => '<td>' + inline(i === last ? withoutEmail(c, where) : c) + '</td>').join('') + '</tr>');
    }
    body.push('</tbody></table>');
    rows = [];
  };
  const flush = () => {
    if (!block) return;
    if (block.kind === 'row') {
      if (!block.text.endsWith('|')) fail(cc + ': unfinished attribution row: ' + block.text);
      rows.push(block.text);
    } else {
      flushTable();
      body.push('<' + block.kind + '>' + inline(block.text) + '</' + block.kind + '>');
      if (noEntry && block.kind === 'li') notes.noEntry.push(cc + ' ' + block.text.replace(/`/g, ''));
    }
    block = null;
  };
  for (const raw of markdown.split(/\r?\n/)) {
    const line = raw.trimEnd();
    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (!line) flush();
    else if (heading) {
      flush(); flushTable();
      if (heading[1] === '#') title = heading[2] + ' (' + cc.toUpperCase() + ')';
      else { body.push('<h2>' + inline(heading[2]) + '</h2>'); noEntry = /^No entry/.test(heading[2]); }
    } else if (line.startsWith('|')) { flush(); block = { kind: 'row', text: line }; }
    else if (line.startsWith('- ')) { flush(); flushTable(); block = { kind: 'li', text: line.slice(2) }; }
    else if (block) block.text += '\n' + line;
    else { flushTable(); block = { kind: 'p', text: line }; }
  }
  flush(); flushTable();
  const html = body.join('\n').replace(/(?:<li>[\s\S]*?<\/li>\n?)+/g, (list) => '<ul>\n' + list + '</ul>\n');
  return '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
    + '<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' + escapeHtml(title) + '</title>\n'
    + '<style>body{font:15px/1.6 system-ui,sans-serif;margin:2em auto;max-width:72em;padding:0 1em}'
    + 'table{border-collapse:collapse;width:100%}th,td{border:1px solid #ccc;padding:.3em .5em;text-align:left;vertical-align:top;overflow-wrap:anywhere}</style>\n'
    + '</head>\n<body>\n<h1>' + escapeHtml(title) + '</h1>\n' + html + '\n</body>\n</html>\n';
}

/* ---------- page rewrites ---------- */
const attributes = (tag) => Object.fromEntries([...tag.matchAll(/\s([a-zA-Z_:][-\w:.]*)="([^"]*)"/g)].map((m) => [m[1].toLowerCase(), m[2]]));
const candidates = (srcset) => srcset.split(',').map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);

/* The host refuses srcset at its first review, so each photo gets one file, encoded from its original at the
   width it needs: the smallest that is still sharp in every place that shows it, but never wider than the
   smallest file in next/img that meets the standard bar (else the widest there). Sharp: at least as wide as
   the photo is drawn in a 1200 px window (ratio 1), and phone times as wide as it is drawn in a 375 px window
   (ratio 2). The standard bar has phone = PHONE for every photo.
   One entry per "sizes" value the pages use:
     box    [width, height] in CSS px at 1200 and at 375, measured in a browser. The sizes values themselves are
            only hints to the browser and differ from the real boxes. Change the layout in next/site.css and
            these change too.
     phone  file pixels per CSS px wanted at 375, 2 being one per device pixel. It sets the width to encode,
            not which next/img file caps it, so it never changes a file name. Portraits have 2: they are drawn
            so small that at 1.5 lettering and engraved lines were lost. */
const PHONE = 1.5;
const SLOTS = {
  '(min-width: 600px) 240px, 92vw': { box: [[288, 200], [343, 180]], phone: PHONE }, // city and state head photo
  '(min-width: 700px) 340px, 92vw': { box: [[176, 132], [343, 180]], phone: PHONE }, // sight and food cards
  '(min-width: 800px) 720px, 92vw': { box: [[720, 320], [343, 200]], phone: PHONE }, // topic photos
  '120px': { box: [[112, 144], [96, 120]], phone: 2 }, // portraits
  '(min-width: 700px) 360px, 92vw': { box: [[420, 190], [309, 180]], phone: PHONE }, // home start card
  '(min-width: 900px) 300px, (min-width: 560px) 45vw, 92vw': { box: [[258, 194], [104, 209]], phone: PHONE }, // home city cards (tallest)
};
const dimensions = new Map(); // "img/cc/name-480.webp" -> its manifest entry {w, h}
const originals = new Map(); // "img/cc/name-480.webp" -> the originals it was made from (identical files share it)
for (const rel of fs.readdirSync(path.join(SRC, 'img'), { recursive: true })) {
  if (path.basename(rel) !== 'manifest.json') continue;
  for (const [original, variants] of Object.entries(JSON.parse(fs.readFileSync(path.join(SRC, 'img', rel), 'utf8'))))
    for (const v of variants) {
      dimensions.set(v.src, v);
      originals.set(v.src, [...(originals.get(v.src) || []), original]);
    }
}
const photos = new Map(); // a photo's variant files -> {all: variants by width, need: px, exact: px, pick, width}

// Which photo an <img> shows, and the file width its place on the page needs (photos are cropped to their box).
function slotOf(rel, tag) {
  const { srcset, sizes } = attributes(tag);
  if (!srcset) fail(rel + ': <img> without srcset: ' + tag);
  if (!Object.hasOwn(SLOTS, sizes)) fail(rel + ': unknown sizes value "' + sizes + '", add its box to SLOTS: ' + tag);
  const all = candidates(srcset).map(([url]) => {
    const file = path.posix.join(path.posix.dirname(rel), url);
    const size = dimensions.get(file);
    if (!size) fail(rel + ': not in an image manifest: ' + file);
    return { file, w: size.w, h: size.h };
  }).sort((a, b) => a.w - b.w);
  const largest = all[all.length - 1];
  const ratio = largest.w / largest.h;
  const { box, phone } = SLOTS[sizes];
  const [wide, narrow] = box.map(([w, h]) => Math.max(w, h * ratio));
  // need picks among the next/img files. exact is the width to encode: whole pixels, and enough that the rounded
  // height covers the box too. The true shape may be half a pixel flatter than the rounded variant says.
  const flattest = (largest.h - 0.5) / largest.w;
  const exact = Math.max(...box.map(([w, h], i) =>
    Math.max(Math.ceil(w * [1, phone][i]), Math.ceil((Math.ceil(h * [1, phone][i]) - 0.5) / flattest))));
  return { key: all.map((v) => v.file).join(' '), all, need: Math.max(wide, PHONE * narrow), exact };
}

// A photo is exported once, so it gets the largest width that any of its places needs.
function choosePhotos(pages) {
  for (const [rel, html] of pages) {
    for (const [tag] of html.matchAll(TAG)) {
      if (!/^<img\s/i.test(tag)) continue;
      const { key, all, need, exact } = slotOf(rel, tag);
      let photo = photos.get(key);
      if (!photo) photos.set(key, photo = { all, need, exact, page: rel });
      photo.need = Math.max(photo.need, need);
      photo.exact = Math.max(photo.exact, exact);
      const shown = path.posix.join('next', path.posix.dirname(rel), attributes(tag).src);
      const source = shown.startsWith('next/photos/') ? shown : path.posix.normalize(shown.replace(/^next\//, ''));
      if (!all.every((v) => originals.get(v.file).includes(source)))
        fail(rel + ': the image manifest does not list ' + source + ' for the files of this <img>: ' + tag);
    }
  }
  for (const photo of photos.values()) {
    photo.pick = photo.all.find((v) => v.w >= photo.need) || photo.all[photo.all.length - 1];
    photo.width = Math.min(photo.exact, photo.pick.w); // nothing gets wider than the next/img file, so never upscaled
    const sources = originals.get(photo.pick.file).slice().sort();
    for (const source of sources)
      if (!fs.existsSync(path.join(REPO, source))) fail(photo.page + ': original photo is missing: ' + source);
    photo.original = sources[0];
    if (!fs.existsSync(path.join(SRC, photo.pick.file))) fail(photo.page + ': chosen photo file is missing: next/' + photo.pick.file);
  }
}
const TAG = /<[a-zA-Z](?:[^<>"']|"[^"]*"|'[^']*')*>/g;

function rewritePage(rel, html) {
  // Today's site is not part of the package: its "previous version" footer link, and the paragraph holding it, go.
  const up = '../'.repeat(rel.split('/').length); // climbs one level above the package root
  html = html.replace(/<p><a class="old-version" href="([^"]*)">(?:(?!<\/p>)[\s\S])*?<\/a><\/p>/g, (paragraph, href) => {
    if (!href.startsWith(up + 'index.html')) return paragraph;
    notes.removedLinks++;
    return '';
  });
  if (rel === 'world.html') html = html.replace('src="../js/world-geojson.js"', 'src="js/world-geojson.js"');
  return html.replace(TAG, (tag) => {
    if (/^<img\s/i.test(tag)) {
      const file = path.posix.relative(path.posix.dirname(rel), photos.get(slotOf(rel, tag).key).pick.file);
      return tag.replace(/\s(?:srcset|sizes)="[^"]*"/g, '').replace(/(\ssrc=")[^"]*"/, (m, start) => start + file + '"');
    }
    return tag.replace(/(\shref="(?![a-z]+:)[^"]*?)ATTRIBUTION\.md(?=["#])/, '$1attribution.html');
  });
}

/* ---------- photos ---------- */
// photos.py does all image work, with the steps that made next/img.
function python(mode, jobs) {
  const run = spawnSync('python', [path.join(__dirname, 'photos.py'), mode, '--workers', String(WORKERS)], {
    input: JSON.stringify(jobs), encoding: 'utf8', maxBuffer: 256 * 1048576, stdio: ['pipe', 'pipe', 'inherit'],
    env: { ...process.env, PYTHONUTF8: '1' },
  });
  if (run.status !== 0) fail('photos.py ' + mode + ' failed' + (run.error ? ': ' + run.error.message : ' (see above)'));
  return JSON.parse(run.stdout);
}
const encoded = new Map(); // the next/img file a photo would have got -> {file (in the cache), sha, w, h, full (original width), encoded}
let encodeSeconds = 0;
function encodePhotos() {
  const from = Date.now();
  const list = [...photos.values()];
  const results = python('--encode', list.map((p) => [p.original, p.width, QUALITY]));
  list.forEach((p, i) => encoded.set(p.pick.file, results[i]));
  encodeSeconds = (Date.now() - from) / 1000;
}

/* ---------- build ---------- */
const listFiles = (dir) => fs.readdirSync(dir, { recursive: true, withFileTypes: true })
  .filter((e) => !e.isDirectory())
  .map((e) => path.relative(dir, path.join(e.parentPath, e.name)).replace(/\\/g, '/'));

function write(rel, data) {
  const target = path.join(TMP, rel);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, data);
}
function copy(from, rel) {
  const target = path.join(TMP, rel);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(from, target);
}

// Local reference -> path inside the package, or null for external links.
function resolveRef(page, raw) {
  if (/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(raw)) return null;
  const [beforeHash, fragment = ''] = raw.split('#');
  const file = decodeURIComponent(beforeHash.split('?')[0]);
  let target = !file ? page : path.posix.normalize(file.startsWith('/') ? '..' + file : path.posix.join(path.posix.dirname(page), file));
  if (file.endsWith('/')) target = path.posix.join(target, 'index.html');
  return { target, fragment: decodeURIComponent(fragment) };
}

function check() {
  const files = listFiles(TMP);
  const present = new Set(files); // exact names: Windows ignores case, the host does not
  const text = new Map(files.filter((f) => /\.(html|css)$/.test(f)).map((f) => [f, fs.readFileSync(path.join(TMP, f), 'utf8')]));
  const ids = new Map([...text].map(([f, t]) => [f, new Set([...t.matchAll(/\sid="([^"]*)"/g)].map((m) => m[1]))]));
  const errors = [];
  let checked = 0;
  for (const [page, content] of text) {
    const refs = [];
    if (page.endsWith('.css')) {
      for (const m of content.matchAll(/url\(\s*['"]?([^)'"]+)|@import\s+['"]([^'"]+)/g)) refs.push(m[1] || m[2]);
    } else {
      for (const [tag] of content.matchAll(TAG)) {
        const a = attributes(tag);
        for (const key of ['src', 'href', 'poster', 'data-src']) if (a[key]) refs.push(a[key].replace(/&amp;/g, '&'));
        if (a.srcset) errors.push(page + ': srcset left in the page: ' + tag);
      }
    }
    for (const raw of refs) {
      let ref;
      try { ref = resolveRef(page, raw); } catch (e) { errors.push(page + ': bad URL ' + raw); continue; }
      if (!ref) continue;
      checked++;
      if (ref.target === '..' || ref.target.startsWith('../')) errors.push(page + ': leaves the package: ' + raw);
      else if (!present.has(ref.target)) errors.push(page + ': missing target: ' + raw);
      else if (ref.fragment && ids.has(ref.target) && !ids.get(ref.target).has(ref.fragment))
        errors.push(page + ': missing anchor: ' + raw);
    }
  }
  const list = [...photos.values()];
  errors.push(...python('--verify', list.map((p) => [path.join(TMP, flat.get(p.pick.file)), p.original, p.width,
    encoded.get(p.pick.file).file])).filter(Boolean));
  const bytes = files.reduce((sum, f) => sum + fs.statSync(path.join(TMP, f)).size, 0);
  if (bytes >= MAX_BYTES) errors.push('too large: ' + bytes + ' bytes, limit ' + MAX_BYTES);
  if (bytes > MAX_MIB * 1048576) errors.push('too large: ' + (bytes / 1048576).toFixed(2) + ' MiB, over --max-mib ' + MAX_MIB);
  if (files.length >= MAX_FILES) errors.push('too many files: ' + files.length);
  return { files, bytes, checked, errors };
}

/* The host reads the copy over a slow mount, one round trip per folder level, so every photo sits at the
   package root: img/cn/foo-800.webp -> cn-foo-800.webp. Identical files are written once. */
const flat = new Map(); // source path -> file name in the package
const flatNames = new Map(); // lower-cased flat name -> source path
const written = new Map(); // content hash -> file name
const todays = new Map(); // content hash of the next/img files that would have been copied -> bytes
let savedBytes = 0;
let photoBytes = 0;
const sha = (data) => crypto.createHash('sha256').update(data).digest('hex');
function flatImage(source) {
  if (flat.has(source)) return flat.get(source);
  if (!source.startsWith('img/') || !source.endsWith('.webp')) fail('unexpected image file: ' + source);
  const name = source.slice(4).replace(/\//g, '-');
  const other = flatNames.get(name.toLowerCase());
  if (other) fail('two images need the same file name ' + name + ': ' + other + ' and ' + source);
  flatNames.set(name.toLowerCase(), source);
  const made = encoded.get(source);
  const data = fs.readFileSync(made.file);
  const hash = sha(data);
  if (hash !== made.sha) fail('cache file changed during the export: ' + made.file);
  const today = fs.readFileSync(path.join(SRC, source));
  todays.set(sha(today), today.length);
  if (written.has(hash)) savedBytes += data.length;
  else { written.set(hash, name); write(name, data); photoBytes += data.length; }
  flat.set(source, written.get(hash));
  return written.get(hash);
}

function build() {
  const sources = listFiles(SRC).filter((f) => !f.startsWith('photos/'));
  const pages = new Map(sources.filter((f) => f.endsWith('.html')).map((f) => [f, fs.readFileSync(path.join(SRC, f), 'utf8')]));
  choosePhotos(pages);
  encodePhotos();
  for (const rel of sources) {
    if (rel.endsWith('.html')) {
      const toRoot = '../'.repeat(rel.split('/').length - 1);
      write(rel, rewritePage(rel, pages.get(rel)).replace(TAG, (tag) => {
        if (!/^<img\s/i.test(tag)) return tag;
        const name = flatImage(path.posix.join(path.posix.dirname(rel), attributes(tag).src));
        return tag.replace(/(\ssrc=")[^"]*"/, (m, start) => start + toRoot + name + '"');
      }));
    } else if (/\.(css|js)$/.test(rel)) copy(path.join(SRC, rel), rel);
    else if (/(^|\/)ATTRIBUTION\.md$/.test(rel)) {
      const markdown = fs.readFileSync(path.join(SRC, rel), 'utf8');
      const before = links;
      write(rel.replace('ATTRIBUTION.md', 'attribution.html'), attributionPage(markdown, path.posix.basename(path.posix.dirname(rel))));
      const inSource = markdown.split('](').length - 1;
      if (links - before < inSource) fail(rel + ': ' + inSource + ' links in the source, ' + (links - before) + ' in the page');
    }
  }
  copy(path.join(REPO, 'js/world-geojson.js'), 'js/world-geojson.js');
  write(MARKER, 'Written by scripts/next/export-site.js. The whole folder is replaced on the next export.\n');
}

function swap() {
  if (!existing) return fs.renameSync(TMP, OUT);
  fs.renameSync(OUT, OLD);
  try { fs.renameSync(TMP, OUT); } catch (e) { fs.renameSync(OLD, OUT); throw e; }
  fs.rmSync(OLD, { recursive: true, force: true });
}

const started = Date.now();
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.mkdirSync(TMP); // fails if it already exists, so only a folder made here is ever removed
// On every way out, fail() included (process.exit skips finally blocks).
process.on('exit', () => fs.rmSync(TMP, { recursive: true, force: true }));
build();
const result = check();
if (!result.errors.length) swap();

const byType = {};
for (const f of result.files) { const type = path.extname(f) || path.basename(f); byType[type] = (byType[type] || 0) + 1; }
console.log('files: ' + result.files.length + ' ' + JSON.stringify(byType) + ' (limit ' + MAX_FILES + ')');
console.log('size: ' + result.bytes + ' bytes = ' + (result.bytes / 1048576).toFixed(2) + ' MiB; space left: '
  + (MAX_BYTES - result.bytes) + ' bytes = ' + ((MAX_BYTES - result.bytes) / 1048576).toFixed(2) + ' MiB');
console.log('local references checked: ' + result.checked);
console.log('photos: ' + flat.size + ' used, ' + written.size + ' files written; identical files merged: '
  + (flat.size - written.size) + ' (' + savedBytes + ' bytes saved)');
const byWidth = {};
for (const { width } of photos.values()) byWidth[width] = (byWidth[width] || 0) + 1;
console.log('photos at each width (px: count): ' + Object.entries(byWidth).map(([w, n]) => w + ': ' + n).join(', '));
const below = [...photos.values()].filter((p) => p.width < p.exact);
const capped = below.filter((p) => encoded.get(p.pick.file).full > p.width).length;
console.log('photos below a sharpness bar: ' + below.length + ' of ' + photos.size + '; the original is no wider: '
  + (below.length - capped) + '; the original is wider, held at the next/img file\'s width: ' + capped);
console.log('photo quality: ' + QUALITY + '; encoded now: ' + [...encoded.values()].filter((e) => e.encoded).length
  + ', from the cache: ' + [...encoded.values()].filter((e) => !e.encoded).length + ' (' + encodeSeconds.toFixed(1) + ' s, '
  + WORKERS + ' workers)');
const todayBytes = [...todays.values()].reduce((sum, n) => sum + n, 0);
console.log('photo bytes: ' + photoBytes + '; with the next/img files: ' + todayBytes + '; saved: ' + (todayBytes - photoBytes)
  + ' bytes = ' + ((todayBytes - photoBytes) / 1048576).toFixed(2) + ' MiB');
console.log('removed "previous version" footer links to today\'s site: ' + notes.removedLinks);
console.log('e-mail addresses in credits: ' + (notes.emails.join('; ') || 'none'));
console.log('credit rows without an author in the source: ' + notes.noAuthor.length);
for (const n of notes.noAuthor) console.log('  ' + n);
console.log('images listed by the source as having no credit entry: ' + notes.noEntry.length);
console.log('time: ' + ((Date.now() - started) / 1000).toFixed(1) + ' s');
if (result.errors.length) {
  console.error(result.errors.slice(0, 30).join('\n'));
  fail(result.errors.length + ' check(s) failed; ' + OUT + ' was left as it was');
}
console.log('written: ' + OUT);
