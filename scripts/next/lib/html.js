'use strict';
// Small HTML helpers shared by the page builders.
const fs = require('fs');

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
// bilingual label: German first, short English after
const bi = (d, e) => '<span lang="de">' + esc(d) + '</span>' +
  (e && e !== d ? ' <span class="en-label" lang="en">· ' + esc(e) + '</span>' : '');
const altFor = (d, e) => d + (e && e !== d ? ' (' + e + ')' : '');

function speak(lang, text, cls) {
  if (!text) return '';
  return '<div class="speakable' + (cls ? ' ' + cls : '') + '"><p class="speak-text" lang="' + lang + '">' + esc(text) + '</p>' +
    '<button type="button" data-action="play-text" aria-label="' +
    (lang === 'de' ? 'Auf Deutsch abspielen · Play in German' : 'Auf Englisch abspielen · Play in English') + '">▶</button></div>';
}
const pair = (d, e) => speak('de', d) + speak('en', e);
const h3 = (d, e) => '<h3>' + bi(d, e) + '</h3>';
const note = (d, e) => '<p class="note">' + bi(d, e) + '</p>';

// Intrinsic size from the JPEG/PNG/WebP header, for width/height attributes
const sizes = new Map();
function imageSize(file) {
  if (!sizes.has(file)) sizes.set(file, readSize(fs.readFileSync(file)));
  return sizes.get(file);
}
function readSize(b) {
  if (b[0] === 0x89 && b[1] === 0x50) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1];
      if (m === 0xff) { i++; continue; }
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
      i += (m === 0x01 || (m >= 0xd0 && m <= 0xd9)) ? 2 : 2 + b.readUInt16BE(i + 2);
    }
  }
  return null;
}

module.exports = { esc, bi, altFor, speak, pair, h3, note, imageSize };
