'use strict';
// The birth years a famous person's own biography gives: at most one from the German text and one from the
// English (sources can differ by a year or two, so either counts). In each text the earliest birth mark wins,
// which in a biography is the subject's own. Empty when neither text gives one.
const YEAR = '(?<!\\d)(\\d{3,4})(?!\\d)';
const DE = [
  '\\*[^†;]{0,90}?' + YEAR,                                                     // (* 1. Oktober 1953
  '\\*[^†;]{0,40}?\\b(\\d{1,4}) (?:oder \\d+ )?[vn]\\. Chr',                    // (* 14. Januar 38 v. Chr.
  '\\b(?:geboren |getauft |geb\\. (?=\\d))(?:[^.;()]|\\d\\.){0,40}?' + YEAR,
  '\\bwurde ' + YEAR + ' in [^.]{0,60}?geboren',
  '\\((?:[^()\\d]*[,;] )?(?:um |ca\\. |c\\. |etwa )?' + YEAR + ' ?(?:[–-]|bis )' // (1814–1841), (白居易, 772–846)
];
const EN = [
  '\\b[Bb]orn\\b[^.;()]{0,40}?' + YEAR,
  '[(;] ?(?:born )?(?:c\\. )?(?:\\d{1,2} [A-Z][a-z]+ )?' + YEAR + '(?:/\\d+)? ?[–-]', // (1347 – June 1404)
  '[(;] ?(?:born )?\\d{1,2} [A-Z][a-z]+ (?:AD )?(\\d{1,4})\\b'                  // (6 November AD 15 – …
];

function birthYears(person) {
  return [[person.aboutDe, DE], [person.aboutEn, EN]].map(([text, patterns]) => {
    const first = patterns.map(p => new RegExp(p).exec(String(text || ''))).filter(Boolean).sort((a, b) => a.index - b.index)[0];
    return first && Number(first[1]);
  }).filter(Boolean);
}

module.exports = { birthYears };
