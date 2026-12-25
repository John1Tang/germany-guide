/* Slim, self-contained copy of next/ for hosting.
   Usage: node scripts/next/export-site.js --out D:/projects/germany-guide
   Reads the repo, writes only the --out folder (built in a hidden sibling, checked, then swapped in). */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const REPO = path.resolve(__dirname, '../..');
const SRC = path.join(REPO, 'next');
const MARKER = '.germany-guide-export';
const MAX_BYTES = 128 * 1024 * 1024;
const MAX_FILES = 20000;

const argAt = process.argv.indexOf('--out');
if (argAt < 0 || !process.argv[argAt + 1]) fail('usage: node scripts/next/export-site.js --out <folder>');
const OUT = path.resolve(process.argv[argAt + 1]);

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

/* The host refuses srcset at its first review, so each photo gets one file, chosen by how large it is shown.
   A fixed size ("120px"): the smallest file at least twice that. Anything wider (92vw on a phone): the file
   nearest 800 px, not below 640 px when there is one. */
function pickVariant(set, sizes) {
  const all = candidates(set).map(([url, w]) => ({ url, w: parseInt(w, 10) })).sort((a, b) => a.w - b.w);
  const fixed = /^(\d+)px$/.exec(sizes || '');
  if (fixed) return (all.find((c) => c.w >= 2 * fixed[1]) || all[all.length - 1]).url;
  const big = all.filter((c) => c.w >= 640);
  return (big.length ? big : all).reduce((best, c) => (Math.abs(c.w - 800) < Math.abs(best.w - 800) ? c : best)).url;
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
      const { srcset, sizes } = attributes(tag);
      if (!srcset) fail(rel + ': <img> without srcset: ' + tag);
      const file = pickVariant(srcset, sizes);
      return tag.replace(/\s(?:srcset|sizes)="[^"]*"/g, '').replace(/(\ssrc=")[^"]*"/, (m, start) => start + file + '"');
    }
    return tag.replace(/(\shref="(?![a-z]+:)[^"]*?)ATTRIBUTION\.md(?=["#])/, '$1attribution.html');
  });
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
  const bytes = files.reduce((sum, f) => sum + fs.statSync(path.join(TMP, f)).size, 0);
  if (bytes >= MAX_BYTES) errors.push('too large: ' + bytes + ' bytes, limit ' + MAX_BYTES);
  if (files.length >= MAX_FILES) errors.push('too many files: ' + files.length);
  return { files, bytes, checked, errors };
}

/* The host reads the copy over a slow mount, one round trip per folder level, so every photo sits at the
   package root: img/cn/foo-800.webp -> cn-foo-800.webp. Identical files are written once. */
const flat = new Map(); // source path -> file name in the package
const flatNames = new Map(); // lower-cased flat name -> source path
const written = new Map(); // content hash -> file name
let savedBytes = 0;
function flatImage(source) {
  if (flat.has(source)) return flat.get(source);
  if (!source.startsWith('img/') || !source.endsWith('.webp')) fail('unexpected image file: ' + source);
  const name = source.slice(4).replace(/\//g, '-');
  const other = flatNames.get(name.toLowerCase());
  if (other) fail('two images need the same file name ' + name + ': ' + other + ' and ' + source);
  flatNames.set(name.toLowerCase(), source);
  const data = fs.readFileSync(path.join(SRC, source));
  const hash = crypto.createHash('sha256').update(data).digest('hex');
  if (written.has(hash)) savedBytes += data.length;
  else { written.set(hash, name); write(name, data); }
  flat.set(source, written.get(hash));
  return written.get(hash);
}

function build() {
  const sources = listFiles(SRC).filter((f) => !f.startsWith('photos/'));
  for (const rel of sources) {
    if (rel.endsWith('.html')) {
      const toRoot = '../'.repeat(rel.split('/').length - 1);
      write(rel, rewritePage(rel, fs.readFileSync(path.join(SRC, rel), 'utf8')).replace(TAG, (tag) => {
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
