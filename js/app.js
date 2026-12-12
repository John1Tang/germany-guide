/* Germany Guide – interactivity: map clicks, side panel, German speech synthesis, country switcher */
(function () {
  'use strict';

  var panel = document.getElementById('panel');
  var famousBand = document.getElementById('famous-band');
  var flagStripe = document.getElementById('flag-stripe');

  var COUNTRY_META = {
    de: {
      id: 'de', mapId: 'germany-map', flagClass: 'flag-de',
      titleHtml: 'Germany Guide <span class="de-title">· Deutschland entdecken</span>',
      taglineHtml: '<span lang="de">Interaktive Lernkarte · 16 Bundesländer · 19 Städte · Gespräche A1–C2</span><br><span class="en">Interactive learning map · 16 federal states · 19 cities · conversations A1–C2</span>',
      hintHtml: '👆 <span lang="de">Klicken Sie auf ein <strong>Bundesland</strong> oder einen <strong>Städtepunkt</strong> auf der Karte.</span><br><span class="en">Click a <strong>state</strong> or a <strong>city dot</strong> on the map.</span>',
      legendCity: 'Stadt · City',
      mapHeadingHtml: 'Karte von Deutschland <span class="muted">· Map of Germany</span>',
      legendBoxHtml: '<p class="legend-title"><span lang="de">Nachbarn und Meere</span> · Neighbouring countries and seas</p><p class="legend-body">Dänemark · Denmark · Niederlande · Netherlands · Belgien · Belgium · Luxemburg · Luxembourg · Frankreich · France · Schweiz · Switzerland · Österreich · Austria · Tschechien · Czechia · Polen · Poland · Nordsee · North Sea · Ostsee · Baltic Sea</p><p class="legend-title"><span lang="de">Die 16 Bundesländer</span> · The 16 federal states</p><p class="legend-body">Baden-Württemberg · Bayern · Berlin · Brandenburg · Bremen · Hamburg · Hessen · Mecklenburg-Vorpommern · Niedersachsen · Nordrhein-Westfalen · Rheinland-Pfalz · Saarland · Sachsen · Sachsen-Anhalt · Schleswig-Holstein · Thüringen</p>',
      regionWordDe: 'Bundesland', regionWordEn: 'federal state',
      stateOrder: ['DE-BW','DE-BY','DE-BE','DE-BB','DE-HB','DE-HH','DE-HE','DE-MV','DE-NI','DE-NW','DE-RP','DE-SL','DE-SN','DE-ST','DE-SH','DE-TH'],
      dataKey: 'GG_DATA', lifeKey: 'GG_CITY_LIFE', famousKey: 'GG_FAMOUS_PEOPLE', familyKey: 'GG_FAMILY_NAMES'
    },
    cn: {
      id: 'cn', mapId: 'china-map', flagClass: 'flag-cn',
      titleHtml: 'China Guide <span class="de-title">· China entdecken</span>',
      taglineHtml: '<span lang="de">Interaktive Lernkarte · Provinzen &amp; Regionen · Hauptstädte · Gespräche A1–C2 (Deutsch lernen)</span><br><span class="en">Interactive learning map · provinces &amp; regions · capital cities · conversations A1–C2 (learn German)</span>',
      hintHtml: '👆 <span lang="de">Klicken Sie auf eine <strong>Provinz/Region</strong> oder einen <strong>Städtepunkt</strong>.</span><br><span class="en">Click a <strong>province/region</strong> or a <strong>city dot</strong>.</span>',
      legendCity: 'Stadt · City',
      mapHeadingHtml: 'Karte von China <span class="muted">· Map of China</span>',
      legendBoxHtml: '<p class="legend-title"><span lang="de">Nachbarn und Meere</span> · Neighbouring countries and seas</p><p class="legend-body">Russland · Russia · Mongolei · Mongolia · Nordkorea · North Korea · Vietnam · Vietnam · Laos · Laos · Myanmar · Myanmar · Indien · India · Nepal · Nepal · Bhutan · Bhutan · Pakistan · Pakistan · Afghanistan · Afghanistan · Kasachstan · Kazakhstan · Kirgisistan · Kyrgyzstan · Tadschikistan · Tajikistan · Ostchinesisches Meer · East China Sea · Südchinesisches Meer · South China Sea</p><p class="legend-title"><span lang="de">Verwaltungseinheiten</span> · Administrative units</p><p class="legend-body">Provinzen · provinces · direkt verwaltete Städte · municipalities · autonome Gebiete · autonomous regions · Sonderverwaltungszonen · SARs</p>',
      regionWordDe: 'Provinz / Region', regionWordEn: 'province / region',
      stateOrder: null,
      dataKey: 'GG_CN_DATA', lifeKey: 'GG_CN_CITY_LIFE', famousKey: 'GG_CN_FAMOUS_PEOPLE', familyKey: 'GG_CN_FAMILY_NAMES'
    },
    us: {
      id: 'us', mapId: 'usa-map', flagClass: 'flag-us',
      titleHtml: 'USA Guide <span class="de-title">· USA entdecken</span>',
      taglineHtml: '<span lang="de">Interaktive Lernkarte · 50 Staaten + D.C. · Hauptstädte · Gespräche A1–C2 (Deutsch lernen)</span><br><span class="en">Interactive learning map · 50 states + D.C. · capital cities · conversations A1–C2 (learn German)</span>',
      hintHtml: '👆 <span lang="de">Klicken Sie auf einen <strong>Bundesstaat</strong> oder einen <strong>Städtepunkt</strong>.</span><br><span class="en">Click a <strong>state</strong> or a <strong>city dot</strong>.</span>',
      legendCity: 'Stadt · City',
      mapHeadingHtml: 'Karte der USA <span class="muted">· Map of the United States</span>',
      legendBoxHtml: '<p class="legend-title"><span lang="de">Nachbarn und Meere</span> · Neighbouring countries and seas</p><p class="legend-body">Kanada · Canada · Mexiko · Mexico · Atlantik · Atlantic Ocean · Pazifik · Pacific Ocean · Golf von Mexiko · Gulf of Mexico</p><p class="legend-title"><span lang="de">Die 50 Staaten + D.C.</span> · The 50 states + D.C.</p><p class="legend-body">Bundesstaaten der USA und District of Columbia · U.S. states and the District of Columbia</p>',
      regionWordDe: 'Bundesstaat', regionWordEn: 'state',
      stateOrder: null,
      dataKey: 'GG_US_DATA', lifeKey: 'GG_US_CITY_LIFE', famousKey: 'GG_US_FAMOUS_PEOPLE', familyKey: 'GG_US_FAMILY_NAMES'
    },
    es: {
      id: 'es', mapId: 'spain-map', flagClass: 'flag-es',
      titleHtml: 'Spain Guide <span class="de-title">· Spanien entdecken</span>',
      taglineHtml: '<span lang="de">Interaktive Lernkarte · 17 Autonome Gemeinschaften + Ceuta/Melilla · Hauptstädte · Gespräche A1–C2 (Deutsch lernen)</span><br><span class="en">Interactive learning map · 17 autonomous communities + Ceuta/Melilla · capital cities · conversations A1–C2 (learn German)</span>',
      hintHtml: '👆 <span lang="de">Klicken Sie auf eine <strong>Region</strong> oder einen <strong>Städtepunkt</strong>.</span><br><span class="en">Click a <strong>region</strong> or a <strong>city dot</strong>.</span>',
      legendCity: 'Stadt · City',
      mapHeadingHtml: 'Karte von Spanien <span class="muted">· Map of Spain</span>',
      legendBoxHtml: '<p class="legend-title"><span lang="de">Nachbarn und Meere</span> · Neighbouring countries and seas</p><p class="legend-body">Frankreich · France · Portugal · Portugal · Andorra · Andorra · Marokko · Morocco · Atlantik · Atlantic Ocean · Mittelmeer · Mediterranean Sea</p><p class="legend-title"><span lang="de">Autonome Gemeinschaften</span> · Autonomous communities</p><p class="legend-body">17 Autonome Gemeinschaften plus Ceuta und Melilla · 17 autonomous communities plus Ceuta and Melilla (Kanaren als Einsatz · Canaries as inset)</p>',
      regionWordDe: 'Autonome Gemeinschaft / Stadt', regionWordEn: 'autonomous community / city',
      stateOrder: null,
      dataKey: 'GG_ES_DATA', lifeKey: 'GG_ES_CITY_LIFE', famousKey: 'GG_ES_FAMOUS_PEOPLE', familyKey: 'GG_ES_FAMILY_NAMES'
    },
    it: {
      id: 'it', mapId: 'italy-map', flagClass: 'flag-it',
      titleHtml: 'Italy Guide <span class="de-title">· Italien entdecken</span>',
      taglineHtml: '<span lang="de">Interaktive Lernkarte · 20 Regionen · Regionalhauptstädte · Gespräche A1–C2 (Deutsch lernen)</span><br><span class="en">Interactive learning map · 20 regions · regional capitals · conversations A1–C2 (learn German)</span>',
      hintHtml: '👆 <span lang="de">Klicken Sie auf eine <strong>Region</strong> oder einen <strong>Städtepunkt</strong>.</span><br><span class="en">Click a <strong>region</strong> or a <strong>city dot</strong>.</span>',
      legendCity: 'Stadt · City',
      mapHeadingHtml: 'Karte von Italien <span class="muted">· Map of Italy</span>',
      legendBoxHtml: '<p class="legend-title"><span lang="de">Nachbarn und Meere</span> · Neighbouring countries and seas</p><p class="legend-body">Frankreich · France · Schweiz · Switzerland · Österreich · Austria · Slowenien · Slovenia · Mittelmeer · Mediterranean Sea · Adriatisches Meer · Adriatic Sea · Tyrrhenisches Meer · Tyrrhenian Sea</p><p class="legend-title"><span lang="de">Die 20 Regionen</span> · The 20 regions</p><p class="legend-body">Italienische Regionen mit jeweiligen Hauptstädten · Italian regions with their capital cities</p>',
      regionWordDe: 'Region', regionWordEn: 'region',
      stateOrder: null,
      dataKey: 'GG_IT_DATA', lifeKey: 'GG_IT_CITY_LIFE', famousKey: 'GG_IT_FAMOUS_PEOPLE', familyKey: 'GG_IT_FAMILY_NAMES'
    },
    ru: {
      id: 'ru', mapId: 'russia-map', flagClass: 'flag-ru',
      titleHtml: 'Russia Guide <span class="de-title">· Russland entdecken</span>',
      taglineHtml: '<span lang="de">Interaktive Lernkarte · Föderationssubjekte · Hauptstädte · Gespräche A1–C2 (Deutsch lernen)</span><br><span class="en">Interactive learning map · federal subjects · capital cities · conversations A1–C2 (learn German)</span>',
      hintHtml: '👆 <span lang="de">Klicken Sie auf ein <strong>Föderationssubjekt</strong> oder einen <strong>Städtepunkt</strong>.</span><br><span class="en">Click a <strong>federal subject</strong> or a <strong>city dot</strong>.</span>',
      legendCity: 'Stadt · City',
      mapHeadingHtml: 'Karte von Russland <span class="muted">· Map of Russia</span>',
      legendBoxHtml: '<p class="legend-title"><span lang="de">Nachbarn und Meere</span> · Neighbouring countries and seas</p><p class="legend-body">Norwegen · Norway · Finnland · Finland · Estland · Estonia · Lettland · Latvia · Litauen · Lithuania · Polen · Poland · Belarus · Belarus · Ukraine · Ukraine · Georgien · Georgia · Aserbaidschan · Azerbaijan · Kasachstan · Kazakhstan · Mongolei · Mongolia · China · China · Nordkorea · North Korea · Japan · Japan · USA (Alaska) · USA (Alaska) · Ostsee · Baltic Sea · Schwarzes Meer · Black Sea · Pazifik · Pacific</p><p class="legend-title"><span lang="de">Föderationssubjekte</span> · Federal subjects</p><p class="legend-body">Natural-Earth-Admin-1-Darstellung (inkl. Kaliningrad-Einsatz; Tschukotka über den Antimeridian zusammengeführt). Krim und Sewastopol sind international umstritten und hier wie bei Natural Earth beschriftet · Natural Earth Admin-1 depiction (incl. Kaliningrad inset; Chukotka unwrapped across the antimeridian). Crimea and Sevastopol are internationally disputed and labelled here as in Natural Earth.</p>',
      regionWordDe: 'Föderationssubjekt', regionWordEn: 'federal subject',
      stateOrder: null,
      dataKey: 'GG_RU_DATA', lifeKey: 'GG_RU_CITY_LIFE', famousKey: 'GG_RU_FAMOUS_PEOPLE', familyKey: 'GG_RU_FAMILY_NAMES'
    },
    uk: {
      id: 'uk', mapId: 'uk-map', flagClass: 'flag-uk',
      titleHtml: 'UK Guide <span class="de-title">· Vereinigtes Königreich entdecken</span>',
      taglineHtml: '<span lang="de">Interaktive Lernkarte · 12 Regionen · 14 Städte · Gespräche A1–C2 (Deutsch lernen)</span><br><span class="en">Interactive learning map · 12 regions · 14 cities · conversations A1–C2 (learn German)</span>',
      hintHtml: '👆 <span lang="de">Klicken Sie auf eine <strong>Region</strong> oder einen <strong>Städtepunkt</strong>.</span><br><span class="en">Click a <strong>region</strong> or a <strong>city dot</strong>.</span>',
      legendCity: 'Stadt · City',
      mapHeadingHtml: 'Karte des Vereinigten Königreichs <span class="muted">· Map of the United Kingdom</span>',
      legendBoxHtml: '<p class="legend-title"><span lang="de">Nachbarn und Meere</span> · Neighbouring countries and seas</p><p class="legend-body">Irland · Ireland · Frankreich · France · Belgien · Belgium · Niederlande · Netherlands · Nordsee · North Sea · Irische See · Irish Sea · Atlantik · Atlantic Ocean · Ärmelkanal · English Channel</p><p class="legend-title"><span lang="de">12 Regionen</span> · 12 regions</p><p class="legend-body">Neun englische Regionen (ITL1) plus Schottland, Wales und Nordirland — aus Natural Earth Admin-1 zusammengeführt; Shetland/Orkney als Einsatz · Nine English ITL1 regions plus Scotland, Wales and Northern Ireland — dissolved from Natural Earth Admin-1; Shetland/Orkney as inset</p>',
      regionWordDe: 'Region', regionWordEn: 'region',
      stateOrder: ['GB-NE','GB-NW','GB-YH','GB-EM','GB-WM','GB-EE','GB-LN','GB-SE','GB-SW','GB-SCT','GB-WLS','GB-NIR'],
      dataKey: 'GG_UK_DATA', lifeKey: 'GG_UK_CITY_LIFE', famousKey: 'GG_UK_FAMOUS_PEOPLE', familyKey: 'GG_UK_FAMILY_NAMES'
    },
    world: {
      id: 'world', mapId: 'world-map', flagClass: 'flag-world', isGlobe: true,
      titleHtml: 'World Guide <span class="de-title">· Die Welt entdecken</span>',
      taglineHtml: '<span lang="de">3D-Weltkugel · sieben Lernländer · per Klick zur Landkarte</span><br><span class="en">3D world globe · seven learning countries · click to open a country map</span>',
      hintHtml: '🌐 <span lang="de"><strong>Ziehen</strong> zum Drehen · <strong>Mausrad/+−</strong> zum Zoomen · <strong>Klick</strong> auf ein hervorgehobenes Land.</span><br><span class="en"><strong>Drag</strong> to rotate · <strong>wheel/+−</strong> to zoom · <strong>click</strong> a highlighted country.</span>',
      legendCity: 'Hervorgehoben · Highlighted',
      mapHeadingHtml: '3D-Weltkugel <span class="muted">· 3D world globe</span>',
      legendBoxHtml: '<p class="legend-title"><span lang="de">Sieben Lernländer</span> · Seven learning countries</p><ul class="world-legend-swatches"><li><span class="swatch" style="background:#a8734c"></span> Deutschland · Germany</li><li><span class="swatch" style="background:#a05f5f"></span> China · China</li><li><span class="swatch" style="background:#5b82a6"></span> USA · United States</li><li><span class="swatch" style="background:#b8974a"></span> Spanien · Spain</li><li><span class="swatch" style="background:#4a8576"></span> Italien · Italy</li><li><span class="swatch" style="background:#756890"></span> Russland · Russia</li><li><span class="swatch" style="background:#6b7f9c"></span> Vereinigtes Königreich · UK</li></ul><p class="legend-body"><span lang="de">Ziehen zum Drehen · Mausrad oder +/− zum Zoomen · Klick öffnet die Landkarte. Alle Länder mit Grenzen; sieben Lernländer hervorgehoben. Längen- und Breitengrade beschriftet.</span><br><span class="en">Drag to rotate · mouse wheel or +/− to zoom · click opens that country map. All countries have borders; seven learning countries highlighted. Longitude and latitude labeled.</span></p><p class="legend-title"><span lang="de">Daten</span> · Data</p><p class="legend-body">Natural Earth 1:110m Admin 0 (gemeinfrei · public domain), lokal eingebettet · embedded offline</p>',
      regionWordDe: 'Land', regionWordEn: 'country',
      stateOrder: [],
      dataKey: 'GG_WORLD_DATA', lifeKey: 'GG_WORLD_CITY_LIFE', famousKey: 'GG_WORLD_FAMOUS_PEOPLE', familyKey: 'GG_WORLD_FAMILY_NAMES'
    }
  };

  var currentCountry = 'de';
  var DATA = { states: {}, cities: {} };
  var CITY_LIFE = {};
  var FAMOUS = {};
  var FAMILY = {};
  var STATE_ORDER = COUNTRY_META.de.stateOrder.slice();
  var svg = document.getElementById('germany-map');

  function loadCountryData(id) {
    var meta = COUNTRY_META[id] || COUNTRY_META.de;
    var pack = window[meta.dataKey] || { states: {}, cities: {} };
    DATA = pack;
    CITY_LIFE = window[meta.lifeKey] || {};
    FAMOUS = window[meta.famousKey] || {};
    FAMILY = window[meta.familyKey] || {};
    STATE_ORDER = meta.stateOrder ? meta.stateOrder.slice() : Object.keys(DATA.states || {}).sort();
  }
  loadCountryData('de');

  var worldGlobe = null;
  function ensureWorldGlobe() {
    if (worldGlobe) return worldGlobe;
    var host = document.getElementById('world-map');
    if (!host || !window.GG_WORLD_GLOBE) return null;
    worldGlobe = window.GG_WORLD_GLOBE.create({
      container: host,
      onCountryClick: function (countryId) {
        if (countryId && COUNTRY_META[countryId]) setCountry(countryId);
      }
    });
    return worldGlobe;
  }


  var current = null; // { type: 'state'|'city', id: string }
  var LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var LEVEL_STORAGE_KEY = 'gg-conversation-level';
  function loadLevel() {
    try {
      var v = window.localStorage && window.localStorage.getItem(LEVEL_STORAGE_KEY);
      if (v && LEVELS.indexOf(v) !== -1) return v;
    } catch (e) { /* file:// / private mode */ }
    return 'A1';
  }
  function saveLevel(level) {
    try {
      if (window.localStorage) window.localStorage.setItem(LEVEL_STORAGE_KEY, level);
    } catch (e) { /* ignore */ }
  }
  var currentLevel = loadLevel();
  var famousFieldFilter = 'science'; // science | art | politics | military

  var speech = {
    supported: 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window,
    voice: null,
    voiceDe: null,
    voiceEn: null,
    checked: false
  };

  /* ---------------- helpers ---------------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function namePair(de, en) {
    return de === en ? esc(de) : esc(de) + ' <span class="item-en">(' + esc(en) + ')</span>';
  }
  function citiesInState(stateId) {
    return Object.keys(DATA.cities).filter(function (cid) { return DATA.cities[cid].state === stateId; });
  }

  /* ---------------- speech ---------------- */
  function findVoice(prefix) {
    if (!speech.supported) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    var re = new RegExp('^' + prefix + '([-_]|$)', 'i');
    var match = voices.filter(function (v) { return re.test(v.lang || ''); });
    if (!match.length) return null;
    var local = match.filter(function (v) { return v.localService; });
    var pool = local.length ? local : match;
    if (prefix === 'en') {
      var gb = pool.filter(function (v) { return /en[-_]GB/i.test(v.lang || ''); });
      if (gb.length) return gb[0];
      var us = pool.filter(function (v) { return /en[-_]US/i.test(v.lang || ''); });
      if (us.length) return us[0];
    }
    return pool[0];
  }
  function refreshVoice() {
    speech.voiceDe = findVoice('de');
    speech.voiceEn = findVoice('en');
    speech.voice = speech.voiceDe; // keep dialogue status / older callers on German
    speech.checked = true;
    updateSpeechStatus();
  }
  if (speech.supported) {
    refreshVoice();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', refreshVoice);
    } else {
      window.speechSynthesis.onvoiceschanged = refreshVoice;
    }
  }

  var playToken = 0;
  function stopSpeaking() {
    playToken++;
    if (speech.supported) {
      try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    }
    clearSpeakingHighlights();
  }
  function clearSpeakingHighlights() {
    var els = document.querySelectorAll('.is-speaking');
    for (var i = 0; i < els.length; i++) els[i].classList.remove('is-speaking');
    var btns = document.querySelectorAll('.play-desc.is-active');
    for (var j = 0; j < btns.length; j++) {
      btns[j].classList.remove('is-active');
      btns[j].textContent = '🔊';
    }
  }

  function voiceForLang(lang) {
    return lang === 'en' ? speech.voiceEn : speech.voiceDe;
  }
  function langTag(lang) {
    if (lang === 'en') return (speech.voiceEn && speech.voiceEn.lang) || 'en-GB';
    return (speech.voiceDe && speech.voiceDe.lang) || 'de-DE';
  }

  function speakSequence(items) {
    // items: [{ text, el, lang?, btn? }]  — lang defaults to 'de' (dialogue / vocab)
    stopSpeaking();
    if (!speech.supported) { updateSpeechStatus(true); return; }
    var token = playToken;
    var i = 0;
    function next() {
      if (token !== playToken) return;
      clearSpeakingHighlights();
      if (i >= items.length) return;
      var item = items[i++];
      var lang = item.lang === 'en' ? 'en' : 'de';
      var u = new SpeechSynthesisUtterance(item.text);
      u.lang = langTag(lang);
      var voice = voiceForLang(lang);
      if (voice) u.voice = voice;
      u.rate = 0.9;
      if (item.el) item.el.classList.add('is-speaking');
      if (item.btn) {
        item.btn.classList.add('is-active');
        item.btn.textContent = '■';
      }
      u.onend = function () { setTimeout(next, 250); };
      u.onerror = function () { clearSpeakingHighlights(); };
      window.speechSynthesis.speak(u);
    }
    next();
  }

  function playLabel(lang) {
    if (lang === 'en') {
      return {
        aria: 'Auf Englisch abspielen · Play in English',
        title: 'Auf Englisch abspielen · Play in English'
      };
    }
    return {
      aria: 'Auf Deutsch abspielen · Play in German',
      title: 'Auf Deutsch abspielen · Play in German'
    };
  }
  function speakableBlock(tag, className, lang, text) {
    if (!text) return '';
    var labels = playLabel(lang);
    var langAttr = lang === 'de' ? ' lang="de"' : '';
    return '<' + tag + ' class="' + className + ' speakable"' + langAttr + '>' +
      '<span class="speak-text">' + esc(text) + '</span>' +
      '<button class="play-desc" type="button" data-lang="' + lang + '"' +
      ' aria-label="' + labels.aria + '" title="' + labels.title + '">🔊</button>' +
      '</' + tag + '>';
  }
  function descStopBar() {
    return '<p class="desc-audio-bar">' +
      '<button class="btn btn-stop-desc" type="button" id="stop-desc"' +
      ' aria-label="Beschreibung stoppen · Stop description" title="Beschreibung stoppen · Stop description">' +
      '■ Stopp · Stop</button></p>';
  }

  function updateSpeechStatus(forceWarn) {
    var el = document.getElementById('speech-status');
    if (!el) return;
    if (!speech.supported) {
      el.className = 'speech-status warn';
      el.innerHTML = '🔇 <span lang="de">Audio ist nicht verfügbar: Dieser Browser unterstützt keine Sprachausgabe. Sie können die deutschen Sätze und die englischen Übersetzungen trotzdem lesen.</span>' +
        '<span class="en-block">Audio is not available: this browser does not support speech playback. You can still read the German lines and English translations.</span>';
      return;
    }
    var parts = [];
    if (speech.voiceDe) parts.push('🔊 Deutsche Stimme · German voice: ' + speech.voiceDe.name + ' (' + speech.voiceDe.lang + ')');
    if (speech.voiceEn) parts.push('🔊 Englische Stimme · English voice: ' + speech.voiceEn.name + ' (' + speech.voiceEn.lang + ')');
    if (parts.length) {
      el.className = 'speech-status';
      el.textContent = parts.join(' · ');
      return;
    }
    el.className = 'speech-status warn';
    el.innerHTML = '⚠️ <span lang="de">Keine passende Stimme auf diesem Gerät gefunden. ▶ versucht die Standardstimme. Sie können Stimmen in den Spracheinstellungen installieren (macOS: Systemeinstellungen → Bedienungshilfen → Gesprochene Inhalte).</span>' +
      '<span class="en-block">No matching voice found on this device. ▶ will try the default voice. You can install voices in your system’s speech settings (macOS: System Settings → Accessibility → Spoken Content).</span>';
  }

  /* ---------------- rendering ---------------- */

  function bilingualLead(de, en) {
    var html = '';
    if (de) html += speakableBlock('p', 'lead', 'de', de);
    if (en) html += speakableBlock('p', 'lead lead-en', 'en', en);
    if (de || en) html += descStopBar();
    return html;
  }

  function renderItems(list, icon) {
    return '<ul class="cards' + (icon === 'food' ? ' food-grid' : ' sight-grid') + '">' + list.map(function (it) {
      var img = it.img
        ? '<div class="thumb-wrap"><img class="thumb" src="' + esc(it.img) + '" alt="' + esc(it.name) + (it.en && it.en !== it.name ? ' (' + it.en + ')' : '') + '" loading="lazy" width="320" height="200" onerror="this.closest(\'.thumb-wrap\').style.display=\'none\'"></div>'
        : '';
      var notes = '';
      if (it.noteDe) notes += speakableBlock('span', 'item-note', 'de', it.noteDe);
      if (it.note) notes += speakableBlock('span', 'item-note item-note-en', 'en', it.note);
      return '<li class="card-item' + (it.img ? ' has-img' : '') + '">' + img +
        '<div class="card-body"><span class="item-name">' + namePair(it.name, it.en) + '</span>' +
        notes + '</div></li>';
    }).join('') + '</ul>';
  }

  function renderStreetView(sv) {
    if (!sv) return '';
    if (!sv.img && !sv.briefing && !sv.briefingDe && !sv.title) return '';
    var img = sv.img
      ? '<img src="' + esc(sv.img) + '" alt="' + esc(sv.title || 'Street view') + '" loading="lazy" width="800" height="450" onerror="this.style.display=\'none\'">'
      : '';
    return '<section class="section street-view">' +
      '<h3>📸 Straßenblick <span class="en">· Street view</span></h3>' +
      '<figure class="street-hero">' + img +
      '<figcaption>' +
      '<div class="street-title" lang="de">' + esc(sv.title || '') +
      (sv.titleEn && sv.titleEn !== sv.title ? ' <span class="en">· ' + esc(sv.titleEn) + '</span>' : '') +
      '</div>' +
      (sv.briefingDe ? speakableBlock('p', 'street-briefing-de', 'de', sv.briefingDe) : '') +
      (sv.briefing ? speakableBlock('p', 'street-briefing', 'en', sv.briefing) : '') +
      ((sv.briefingDe || sv.briefing) ? descStopBar() : '') +
      '</figcaption></figure></section>';
  }


  var SPEAKER_EN = {
    'Berliner': 'person from Berlin',
    'Berlinerin': 'person from Berlin',
    'Hamburger': 'person from Hamburg',
    'Münchner': 'person from Munich',
    'Reisender': 'traveller',
    'Mutter': 'mother',
    'Vater': 'father',
    'Besucher': 'visitor',
    'Besucherin': 'visitor',
    'Fährmann': 'ferryman',
    'Gast': 'guest',
    'Kassiererin': 'cashier',
    'Kellner': 'waiter',
    'Kellnerin': 'waitress',
    'Kunde': 'customer',
    'Kundin': 'customer',
    'Köbes': 'Cologne waiter',
    'Ladenbesitzerin': 'shop owner',
    'Mitarbeiter': 'staff member',
    'Mitarbeiterin': 'staff member',
    'Parkwächterin': 'park attendant',
    'Passant': 'passer-by',
    'Passantin': 'passer-by',
    'Reisende': 'traveller',
    'Schäfer': 'shepherd',
    'Tourist': 'tourist',
    'Touristin': 'tourist',
    'Verkäufer': 'seller',
    'Verkäuferin': 'saleswoman',
    'Wanderin': 'hiker',
    'Winzerin': 'winegrower',
    'Wirt': 'innkeeper'
  };
  function speakerLabel(who) {
    var en = SPEAKER_EN[who];
    if (!en || en === who) return esc(who);
    return esc(who) + ' <span class="speaker-en">· ' + esc(en) + '</span>';
  }

  function getConversations(place) {
    if (!place) return null;
    if (place.conversations) return place.conversations;
    if (place.conversation) return { A1: place.conversation };
    return null;
  }
  function conversationFor(place, level) {
    var all = getConversations(place);
    if (!all) return null;
    return all[level] || all.A1 || null;
  }
  function currentPlace() {
    if (!current) return null;
    if (current.type === 'state') return DATA.states[current.id];
    if (current.type === 'city') return DATA.cities[current.id];
    return null;
  }
  var LEVEL_INFO = {
    A1: { de: 'Anfänger', en: 'Beginner' },
    A2: { de: 'Grundlagen', en: 'Elementary' },
    B1: { de: 'Mittelstufe', en: 'Intermediate' },
    B2: { de: 'Gute Mittelstufe', en: 'Upper intermediate' },
    C1: { de: 'Fortgeschritten', en: 'Advanced' },
    C2: { de: 'Annähernd muttersprachlich', en: 'Proficient' }
  };
  function renderLevelSwitcher(active) {
    var idx = LEVELS.indexOf(active);
    var info = LEVEL_INFO[active] || { de: '', en: '' };
    return '<div class="level-switcher">' +
      '<div class="level-switcher-top">' +
      '<span class="level-switcher-label"><span lang="de">Niveau</span> · Level</span>' +
      '<div class="level-tabs" role="tablist" aria-label="Sprachniveau · Language level">' + LEVELS.map(function (lv) {
        var on = lv === active;
        var meta = LEVEL_INFO[lv];
        return '<button type="button" class="level-tab' + (on ? ' is-active' : '') + '"' +
          ' role="tab" aria-selected="' + (on ? 'true' : 'false') + '"' +
          ' tabindex="' + (on ? '0' : '-1') + '"' +
          ' data-level="' + lv + '" title="' + lv + ' · ' + meta.de + ' · ' + meta.en + '">' + lv + '</button>';
      }).join('') + '</div>' +
      '</div>' +
      '<div class="level-switcher-nav">' +
      '<button type="button" class="level-step" data-step="-1"' + (idx <= 0 ? ' disabled' : '') +
        ' aria-label="Leichteres Niveau · Easier level">‹ <span lang="de">Leichter</span> · Easier</button>' +
      '<span class="level-desc" aria-live="polite"><strong>' + esc(active) + '</strong> · <span lang="de">' + esc(info.de) + '</span> · ' + esc(info.en) + '</span>' +
      '<button type="button" class="level-step" data-step="1"' + (idx >= LEVELS.length - 1 ? ' disabled' : '') +
        ' aria-label="Schwereres Niveau · Harder level"><span lang="de">Schwerer</span> · Harder ›</button>' +
      '</div>' +
      '<span class="level-switcher-hint"><span lang="de">← → wechselt das Niveau, auch beim Lesen</span> · ← → changes the level, also while reading</span>' +
      '</div>';
  }
  function renderConversationBody(conv, level) {
    var speakers = [];
    conv.lines.forEach(function (l) { if (speakers.indexOf(l.who) === -1) speakers.push(l.who); });
    var lines = conv.lines.map(function (l, idx) {
      var alt = speakers.indexOf(l.who) % 2 === 1 ? ' alt' : '';
      return '<li class="line' + alt + '" data-line="' + idx + '">' +
        '<span class="speaker">' + speakerLabel(l.who) + '</span>' +
        '<div><div class="de-text" lang="de">' + esc(l.de) + '</div><div class="en-text">' + esc(l.en) + '</div></div>' +
        '<button class="btn btn-icon play-line" type="button" data-line="' + idx + '" aria-label="Zeile ' + (idx + 1) + ' auf Deutsch abspielen · Play line ' + (idx + 1) + ' in German" title="Auf Deutsch abspielen · Play in German">▶</button>' +
        '</li>';
    }).join('');
    var vocab = conv.vocab.map(function (v, idx) {
      return '<span class="vocab-chip"><span class="v-de" lang="de">' + esc(v.de) + '</span><span class="v-en">' + esc(v.en) + '</span>' +
        '<button type="button" class="play-vocab" data-vocab="' + idx + '" aria-label="Auf Deutsch abspielen · Play in German: ' + esc(v.de) + '" title="Auf Deutsch abspielen · Play in German">🔊</button></span>';
    }).join('');
    return renderLevelSwitcher(level) +
      '<div class="conversation-body">' +
      '<div class="conv-head">' +
      '<h3>💬 ' + esc(conv.title) + ' <span class="en">· ' + esc(conv.titleEn) + '</span> <span class="level-badge">' + esc(level) + '</span></h3>' +
      '<span>' +
      '<button class="btn primary" type="button" id="play-all">▶ Dialog abspielen · Play dialogue</button> ' +
      '<button class="btn" type="button" id="stop-audio">■ Stopp · Stop</button>' +
      '</span></div>' +
      '<ol class="dialogue">' + lines + '</ol>' +
      '<p class="speech-status" id="speech-status"></p>' +
      '<h3 style="margin-top:14px">📚 Wortschatz <span class="en">· Vocabulary</span></h3>' +
      '<div class="vocab">' + vocab + '</div>' +
      '</div>';
  }
  function renderConversation(place) {
    var conv = conversationFor(place, currentLevel);
    if (!conv) return '';
    return '<section class="section conversation" id="conversation-panel">' +
      renderConversationBody(conv, currentLevel) +
      '</section>';
  }
  function replaceConversationInPanel(place) {
    var conv = conversationFor(place, currentLevel);
    var section = document.getElementById('conversation-panel');
    if (!conv || !section) return false;
    var scroll = panel.scrollTop;
    stopSpeaking();
    section.innerHTML = renderConversationBody(conv, currentLevel);
    bindConversation(conv);
    panel.scrollTop = scroll;
    var activeTab = section.querySelector('.level-tab.is-active');
    if (activeTab && typeof activeTab.focus === 'function') {
      try { activeTab.focus({ preventScroll: true }); } catch (e) { activeTab.focus(); }
    }
    return true;
  }
  function setLevel(level, opts) {
    opts = opts || {};
    if (LEVELS.indexOf(level) === -1) return;
    if (level === currentLevel && !opts.force) return;
    currentLevel = level;
    saveLevel(level);
    var place = currentPlace();
    if (place && getConversations(place)) {
      if (!replaceConversationInPanel(place) || opts.fullRender) {
        // Fallback: full re-render if section missing
        if (current.type === 'state') renderState(current.id);
        else if (current.type === 'city') renderCity(current.id);
      }
    }
  }

  function cityChips(ids) {
    return '<div class="chips">' + ids.map(function (cid) {
      var c = DATA.cities[cid];
      return '<button type="button" class="chip" data-city="' + esc(cid) + '">📍 ' + namePair(c.name, c.nameEn) + '</button>';
    }).join('') + '</div>';
  }

  function stateChips() {
    return '<div class="chips">' + STATE_ORDER.map(function (sid) {
      var s = DATA.states[sid];
      return '<button type="button" class="chip" data-state="' + esc(sid) + '">' + namePair(s.name, s.nameEn) + '</button>';
    }).join('') + '</div>';
  }


  /* ---------------- city life sections (culture → education) ---------------- */
  function lifeVocab(list) {
    if (!list || !list.length) return '';
    return '<div class="life-vocab"><span class="life-vocab-label" lang="de">Wortschatz</span> <span class="en">· Vocabulary</span>: ' +
      list.map(function (v) {
        return '<span class="life-vocab-item"><strong lang="de">' + esc(v.de) + '</strong> <span class="en">· ' + esc(v.en) + '</span></span>';
      }).join(' · ') + '</div>';
  }
  function lifePhoto(src, altDe, altEn) {
    if (!src) return '';
    var alt = altDe + (altEn && altEn !== altDe ? ' / ' + altEn : '');
    return '<figure class="life-photo"><img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="eager" decoding="async" width="640" height="400"></figure>';
  }
  function lifeSource(src) {
    if (!src) return '';
    var scopeCode = src.scope || '';
    var scopeDe, scopeEn;
    if (scopeCode === 'city') { scopeDe = 'Stadtwert'; scopeEn = 'city figure'; }
    else if (scopeCode === 'state') { scopeDe = 'Landeswert'; scopeEn = 'state figure'; }
    else if (scopeCode === 'region') { scopeDe = 'Regionswert'; scopeEn = 'region figure'; }
    else if (scopeCode === 'national' || scopeCode === 'overview') {
      scopeDe = scopeCode === 'overview' ? 'Überblick' : 'Bundeswert';
      scopeEn = scopeCode === 'overview' ? 'overview' : 'national figure';
    } else if (scopeCode) {
      /* free-text scope from non-DE packs (e.g. Russia city/subject labels) */
      scopeDe = scopeCode;
      scopeEn = scopeCode;
    } else {
      scopeDe = 'Bundeswert';
      scopeEn = 'national figure';
    }
    var link = src.url ? '<a href="' + esc(src.url) + '" target="_blank" rel="noopener">' + esc(src.name) + '</a>' : esc(src.name || '');
    return '<p class="life-source"><span lang="de">Quelle</span> · Source: ' + link +
      (src.year ? ' (' + esc(String(src.year)) + ')' : '') +
      ' — <span lang="de">' + scopeDe + '</span> · ' + scopeEn +
      (src.noteDe ? '<br><span lang="de">' + esc(src.noteDe) + '</span>' : '') +
      (src.noteEn ? '<br><span class="en">' + esc(src.noteEn) + '</span>' : '') +
      '</p>';
  }
  function barChart(items, opts) {
    opts = opts || {};
    var max = 0;
    for (var i = 0; i < items.length; i++) if (items[i].value > max) max = items[i].value;
    if (!max) max = 1;
    var rows = items.map(function (it) {
      var pct = Math.max(2, Math.round(100 * it.value / max));
      var color = it.color || '#b3261e';
      var label = esc(it.de) + (it.en && it.en !== it.de ? ' <span class="en">· ' + esc(it.en) + '</span>' : '');
      var rowClass = it.selected ? 'bar-row is-selected-field' : 'bar-row';
      return '<div class="' + rowClass + '">' +
        '<div class="bar-label">' + label + '</div>' +
        '<div class="bar-track"><div class="bar-fill" style="width:' + pct + '%;background:' + color + '"></div></div>' +
        '<div class="bar-value">' + esc(String(it.value)) + (opts.unit !== undefined ? opts.unit : '%') + '</div>' +
        '</div>';
    }).join('');
    return '<div class="bar-chart" role="img" aria-label="' + esc(opts.aria || 'Chart') + '">' + rows + '</div>';
  }
  function educationDiagram(path) {
    if (!path || !path.length) return '';
    var parts = path.map(function (s, idx) {
      var box = '<div class="edu-step"><span lang="de">' + esc(s.de) + '</span><span class="en">' + esc(s.en) + '</span></div>';
      if (idx < path.length - 1) box += '<div class="edu-arrow" aria-hidden="true">→</div>';
      return box;
    }).join('');
    return '<div class="edu-path" role="img" aria-label="Bildungsweg · Education path">' + parts + '</div>';
  }
  function lifeJumpNav() {
    return '<nav class="life-jump" aria-label="Stadtabschnitte · City sections">' +
      '<button type="button" class="life-jump-btn" data-life-jump="life-culture"><span lang="de">Kultur</span> · Culture</button>' +
      '<button type="button" class="life-jump-btn" data-life-jump="life-politics"><span lang="de">Politik</span> · Politics</button>' +
      '<button type="button" class="life-jump-btn" data-life-jump="life-people"><span lang="de">Bevölkerung</span> · People</button>' +
      '<button type="button" class="life-jump-btn" data-life-jump="life-housing"><span lang="de">Wohnen</span> · Housing</button>' +
      '<button type="button" class="life-jump-btn" data-life-jump="life-education"><span lang="de">Bildung</span> · Education</button>' +
      '<button type="button" class="life-jump-btn" data-life-jump="life-family"><span lang="de">Familiennamen</span> · Family names</button>' +
      '<button type="button" class="life-jump-btn" data-life-jump="life-famous"><span lang="de">Berühmte Menschen</span> · Famous people</button>' +
      '</nav>';
  }
  function renderCityLife(cid) {
    var life = CITY_LIFE[cid];
    if (!life) return '';
    var html = lifeJumpNav();

    // 1 culture
    var c = life.culture || {};
    html += '<section class="section life-section" id="life-culture">' +
      '<h3>🎭 Kultur &amp; Subkultur <span class="en">· Mainstream culture &amp; subculture</span></h3>' +
      lifePhoto(c.img, 'Kultur', 'Culture') +
      bilingualLead(c.leadDe, c.leadEn) +
      '<div class="life-two-col">' +
      '<div class="life-card"><h4 lang="de">Mainstream</h4>' + speakableBlock('p', 'life-p', 'de', c.mainstreamDe) + speakableBlock('p', 'life-p life-p-en', 'en', c.mainstreamEn) + '</div>' +
      '<div class="life-card"><h4 lang="de">Subkultur <span class="en">· Subculture</span></h4>' + speakableBlock('p', 'life-p', 'de', c.subDe) + speakableBlock('p', 'life-p life-p-en', 'en', c.subEn) + '</div>' +
      '</div>' + lifeVocab(c.vocab) + '</section>';

    // 2 politics
    var p = life.politics || {};
    html += '<section class="section life-section" id="life-politics">' +
      '<h3>🏛️ Politik &amp; Regeln <span class="en">· Policies, politics &amp; parties</span></h3>' +
      lifePhoto(p.img, 'Rathaus / Politik', 'City hall / politics') +
      bilingualLead(p.rulesDe, p.rulesEn) +
      speakableBlock('p', 'life-p', 'de', p.leaningDe) +
      speakableBlock('p', 'life-p life-p-en', 'en', p.leaningEn) +
      '<h4 lang="de">' + esc(p.electionLabelDe || '') + ' <span class="en">· ' + esc(p.electionLabelEn || '') + '</span></h4>';
    if (p.mode === 'diagram' && p.structure && p.structure.length) {
      html += '<p class="life-chart-note"><span lang="de">Sachliche Verwaltungsstruktur — keine erfundenen Wahlergebnisse.</span> <span class="en">· Factual administrative structure — no invented election results.</span></p>' +
        '<div class="structure-diagram" role="list">';
      for (var si = 0; si < p.structure.length; si++) {
        var sn = p.structure[si];
        if (si) html += '<span class="structure-arrow" aria-hidden="true">→</span>';
        html += '<div class="structure-node" role="listitem"><span lang="de">' + esc(sn.de) + '</span><br><span class="en">' + esc(sn.en) + '</span></div>';
      }
      html += '</div>' + lifeSource({ name: p.srcName || p.electionSrcName, year: p.electionYear, url: p.srcUrl || p.electionSrcUrl, scope: 'overview',
        noteDe: 'Lernmodul-Übersicht, keine Stimmenanteile.',
        noteEn: 'Learning-module overview, not vote shares.' });
    } else {
      var partyItems = (p.results || []).map(function (r) {
        return { de: r.de, en: r.en, value: r.pct, color: r.color };
      });
      var chartNoteDe = p.chartNoteDe || 'Landeswahl (nicht Kommunalwahl) — Stimmenanteile der stärksten Parteien.';
      var chartNoteEn = p.chartNoteEn || 'State election (not municipal) — vote shares of the strongest parties.';
      var srcNoteDe = p.srcNoteDe || 'Stand laut Liste der letzten Landtagswahlergebnisse (Wikipedia, amtliche Ergebnisse).';
      var srcNoteEn = p.srcNoteEn || 'Per the list of latest state election results (Wikipedia, official results).';
      html += '<p class="life-chart-note"><span lang="de">' + esc(chartNoteDe) + '</span> <span class="en">· ' + esc(chartNoteEn) + '</span></p>' +
        barChart(partyItems, { unit: ' %', aria: p.electionLabelEn || 'Election results' }) +
        lifeSource({ name: p.electionSrcName, year: p.electionYear, url: p.electionSrcUrl, scope: p.electionScope || 'state',
          noteDe: srcNoteDe, noteEn: srcNoteEn });
    }
    html += lifeVocab(p.vocab) + '</section>';

    // 3 people
    var pe = life.people || {};
    var peopleTitleDe = pe.titleDe || 'Bevölkerung (Staatsangehörigkeit)';
    var peopleTitleEn = pe.titleEn || 'Population by nationality';
    html += '<section class="section life-section" id="life-people">' +
      '<h3>🌍 ' + esc(peopleTitleDe) + ' <span class="en">· ' + esc(peopleTitleEn) + '</span></h3>' +
      lifePhoto(pe.img, 'Stadtbild', 'City scene') +
      bilingualLead(pe.leadDe, pe.leadEn);
    if (pe.mode === 'unavailable') {
      html += '<p class="life-chart-note"><span lang="de">' + esc(pe.noteDe || 'Keine belegte Prozentverteilung hinterlegt.') + '</span><br><span class="en">' + esc(pe.noteEn || 'No sourced percentage breakdown stored.') + '</span></p>';
    } else if (pe.mode === 'ethnicity' || pe.mode === 'race_ethnicity') {
      if (pe.groups && pe.groups.length) {
        html += barChart(pe.groups.map(function (g) { return { de: g.de, en: g.en, value: g.pct, color: '#7c3aed' }; }), { unit: ' %', aria: peopleTitleEn }) +
          lifeSource({ name: pe.srcName, year: pe.year, url: pe.srcUrl, scope: pe.scope,
            noteDe: pe.groupsNoteDe || '',
            noteEn: pe.groupsNoteEn || '' });
      } else {
        html += '<p class="life-chart-note"><span lang="de">' + esc(pe.groupsNoteDe || 'Keine belegte Prozentverteilung hinterlegt.') + '</span><br><span class="en">' + esc(pe.groupsNoteEn || 'No sourced percentage breakdown stored.') + '</span></p>';
      }
    } else {
      var localPct = pe.germanPct != null ? pe.germanPct : (pe.spanishPct != null ? pe.spanishPct : (pe.italianPct != null ? pe.italianPct : pe.localPct));
      var localDe = pe.localLabelDe || (pe.spanishPct != null ? 'Spanier' : (pe.italianPct != null ? 'Italiener' : 'Deutsche'));
      var localEn = pe.localLabelEn || (pe.spanishPct != null ? 'Spanish nationals' : (pe.italianPct != null ? 'Italian nationals' : 'German nationals'));
      var demItems = [
        { de: localDe, en: localEn, value: localPct, color: '#1e40af' },
        { de: pe.foreignLabelDe || (currentCountry === 'uk' ? 'Außerhalb des UK geboren' : 'Ausländer'), en: pe.foreignLabelEn || (currentCountry === 'uk' ? 'Born outside the UK' : 'Foreign nationals'), value: pe.foreignPct, color: '#d9a521' }
      ];
      html += barChart(demItems, { unit: ' %', aria: 'Nationals vs foreign nationals' }) +
        lifeSource({ name: pe.srcName, year: pe.year, url: pe.srcUrl, scope: pe.scope,
          noteDe: 'Kategorien wie in der amtlichen Statistik (keine „Rassen“-Gruppen).',
          noteEn: 'Categories as in official statistics (not “racial” groups).' });
      if (pe.groups && pe.groups.length) {
        html += '<h4 lang="de">Häufige Staatsangehörigkeiten <span class="en">· Common nationalities</span></h4>' +
          barChart(pe.groups.map(function (g) { return { de: g.de, en: g.en, value: g.pct, color: '#7c3aed' }; }), { unit: ' %', aria: 'Top nationalities' }) +
          '<p class="life-chart-note"><span lang="de">' + esc(pe.groupsNoteDe || '') + '</span> <span class="en">· ' + esc(pe.groupsNoteEn || '') + '</span>' +
          (pe.groupsSrc ? ' (' + esc(pe.groupsSrc) + ')' : '') + '</p>';
      } else {
        html += '<p class="life-chart-note"><span lang="de">' + esc(pe.groupsNoteDe || '') + '</span> <span class="en">· ' + esc(pe.groupsNoteEn || '') + '</span></p>';
      }
    }
    html += lifeVocab(pe.vocab) + '</section>';

    // 4 housing
    var h = life.housing || {};
    // UK and similar packs may store monthly rent in rentMonthlyGbp without using rentColdPerSqm (£/m²).
    var rentChartValue = (h.rentColdPerSqm != null) ? h.rentColdPerSqm : h.rentMonthlyGbp;
    if ((h.mode === 'note' || rentChartValue == null) && !(h.buyPerSqm || h.buyAptPerSqm)) {
      html += '<section class="section life-section" id="life-housing">' +
        '<h3>🏠 Wohnen: Miete &amp; Kauf <span class="en">· Housing: rent &amp; buying</span></h3>' +
        lifePhoto(h.img, 'Wohnen', 'Housing') +
        bilingualLead(h.leadDe, h.leadEn) +
        '<p class="life-chart-note"><span lang="de">' + esc(h.unavailableDe || 'Keine belegte Zahl aus unseren Quellen vorhanden.') + '</span><br>' +
        '<span class="en">' + esc(h.unavailableEn || 'No sourced figure is available in our sources here.') + '</span></p>' +
        lifeVocab(h.vocab) + '</section>';
    } else if (rentChartValue == null && (h.buyPerSqm || h.buyAptPerSqm)) {
      if (h.buyPerSqm && !h.buyAptPerSqm) { h.buyAptPerSqm = h.buyPerSqm; }
      html += '<section class="section life-section" id="life-housing">' +
        '<h3>🏠 Wohnen: Miete &amp; Kauf <span class="en">· Housing: rent &amp; buying</span></h3>' +
        lifePhoto(h.img, 'Wohnen', 'Housing') +
        bilingualLead(h.leadDe, h.leadEn) +
        '<p class="life-chart-note"><span lang="de">' + esc(h.unavailableDe || 'Keine belegte Mietzahl aus unseren Quellen vorhanden.') + '</span><br>' +
        '<span class="en">' + esc(h.unavailableEn || 'No sourced rent figure is available in our sources here.') + '</span></p>' +
        '<h4 lang="de">Kaufpreise <span class="en">· Purchase prices</span> (' + esc(h.buyUnit || '€/m²') + ')</h4>' +
        barChart([{ de: h.buyLabelDe || 'Kaufpreis Angebot', en: h.buyLabelEn || 'Asking purchase price', value: h.buyAptPerSqm, color: '#1e40af' }], { unit: (h.buyChartUnit != null ? h.buyChartUnit : ' €'), aria: 'Purchase prices' }) +
        lifeSource(h.buySrc) +
        lifeVocab(h.vocab) + '</section>';
    } else {
    var hItems = [
      { de: 'Kaltmiete €/m²', en: 'Cold rent €/m²', value: h.rentColdPerSqm, color: '#b3261e' }
    ];
    if (h.buyPerSqm && !h.buyAptPerSqm) { h.buyAptPerSqm = h.buyPerSqm; }
    if (h.buyAptPerSqm) {
      // scale purchase to comparable chart: show €1000/m² units labeled
      hItems.push({ de: 'Wohnung Kauf (Tsd. €/m²)', en: 'Flat buy (k€/m²)', value: Math.round(h.buyAptPerSqm / 10) / 100, color: '#1e40af' });
      hItems.push({ de: 'Haus Kauf (Tsd. €/m²)', en: 'House buy (k€/m²)', value: Math.round(h.buyHousePerSqm / 10) / 100, color: '#46962b' });
    }
    // Better: two charts - rent and purchase separately
    var rentItems = [{ de: h.rentLabelDe || 'Angebotsmiete', en: h.rentLabelEn || 'Asking rent', value: rentChartValue, color: '#b3261e' }];
    html += '<section class="section life-section" id="life-housing">' +
      '<h3>🏠 Wohnen: Miete &amp; Kauf <span class="en">· Housing: rent &amp; buying</span></h3>' +
      lifePhoto(h.img, 'Wohnen', 'Housing') +
      bilingualLead(h.leadDe, h.leadEn) +
      '<h4 lang="de">Miete <span class="en">· Rent</span> (' + esc(h.rentUnit || '€/m²') + ')</h4>' +
      barChart(rentItems, { unit: (h.chartUnit != null ? h.chartUnit : ' €'), aria: 'Rent per square metre' }) +
      lifeSource(h.rentSrc);
    if (h.buyAptPerSqm) {
      var buyItems = [
        { de: h.buyLabelDe || 'Eigentumswohnung Bestand', en: h.buyLabelEn || 'Existing apartment', value: h.buyAptPerSqm, color: '#1e40af' }
      ];
      if (h.buyHousePerSqm) {
        buyItems.push({ de: h.buyHouseLabelDe || 'Einfamilienhaus / Semi Bestand', en: h.buyHouseLabelEn || 'House / semi average sale price', value: h.buyHousePerSqm, color: '#46962b' });
      }
      html += '<h4 lang="de">Kaufpreise <span class="en">· Purchase prices</span> (' + esc(h.buyUnit || '€/m²') + ')</h4>' +
        barChart(buyItems, { unit: (h.buyChartUnit != null ? h.buyChartUnit : ' €'), aria: 'Purchase prices' }) +
        lifeSource(h.buySrc);
      if (!h.buyHousePerSqm && String(h.buyUnit || '€/m²').indexOf('€/m²') !== -1) {
        html += '<p class="life-chart-note"><span lang="de">Ein Haus-Kaufpreis €/m² ist in dieser Quelle für die Stadt nicht ausgewiesen.</span><br>' +
          '<span class="en">A house purchase price €/m² is not given for this city in this source.</span></p>';
      }
    } else if (currentCountry === 'de' && !h.skipNationalCompare) {
      var rentCmp = [
        { de: 'Stadt Angebotsmiete', en: 'City asking rent', value: h.rentColdPerSqm, color: '#b3261e' },
        { de: 'Deutschland Angebotsmiete', en: 'Germany asking rent', value: h.nationalRentPerSqm || 0, color: '#6b7280' }
      ];
      html += '<h4 lang="de">Miete im Vergleich <span class="en">· Rent comparison</span> (€/m²)</h4>' +
        barChart(rentCmp, { unit: ' €', aria: 'City versus national asking cold rent' }) +
        (h.nationalRentSrc ? lifeSource(h.nationalRentSrc) : '');
      var nationalBuyItems = [
        { de: 'DE Wohnung Bestand', en: 'DE existing apartment', value: h.nationalBuyApt || 0, color: '#1e40af' },
        { de: 'DE Haus Bestand', en: 'DE existing house', value: h.nationalBuyHouse || 0, color: '#46962b' }
      ];
      html += '<h4 lang="de">Kaufpreise bundesweit <span class="en">· Purchase prices (Germany-wide)</span> (€/m²)</h4>' +
        '<p class="life-chart-note"><span lang="de">Für diese Stadt liegt hier kein verlässlicher Stadtwert für Kaufpreise vor. Die Grafik zeigt deshalb bundesweite Angebotspreise (nicht den Stadtwert).</span><br>' +
        '<span class="en">No reliable city purchase-price figure is available here. The chart therefore shows Germany-wide asking prices (not a city value).</span></p>' +
        barChart(nationalBuyItems, { unit: ' €', aria: 'Germany-wide purchase prices per square metre' }) +
        lifeSource(h.buySrc);
    } else {
      html += '<p class="life-chart-note"><span lang="de">Kaufpreise für diese Stadt sind hier nicht als belegte Stadtkzahl ausgewiesen.</span><br>' +
        '<span class="en">Purchase prices for this city are not shown as a sourced city figure here.</span></p>';
    }
    html += lifeVocab(h.vocab) + '</section>';
    } // end housing else

    // 5 education
    var e = life.education || {};
    html += '<section class="section life-section" id="life-education">' +
      '<h3>🎓 Bildung: Kita bis Hochschule <span class="en">· Education: kindergarten to college</span></h3>' +
      lifePhoto(e.img, 'Bildung', 'Education') +
      bilingualLead(e.leadDe, e.leadEn) +
      '<h4 lang="de">Bildungsweg <span class="en">· Education path</span></h4>' +
      educationDiagram(e.path) +
      speakableBlock('p', 'life-p', 'de', e.noteDe) +
      speakableBlock('p', 'life-p life-p-en', 'en', e.noteEn) +
      '<h4 lang="de">Hochschulen vor Ort <span class="en">· Local universities / colleges</span></h4>' +
      '<ul class="life-uni-list">' + (e.unis || []).map(function (u) {
        return '<li><span lang="de">' + esc(u.de) + '</span> <span class="en">· ' + esc(u.en) + '</span></li>';
      }).join('') + '</ul>' +
      lifeVocab(e.vocab) + '</section>';

    // 6 family names
    html += renderFamilyNames(cid);

    return html;
  }



  
  function renderFamilyNames(cid) {
    var fam = FAMILY[cid];
    if (!fam) {
      return '<section class="section life-section" id="life-family">' +
        '<h3>👪 Familiennamen-Analyse <span class="en">· Family name analysis</span></h3>' +
        speakableBlock('p', 'life-p', 'de', 'Für diese Stadt ist noch kein Familiennamen-Abschnitt hinterlegt.') +
        speakableBlock('p', 'life-p life-p-en', 'en', 'No family-name section is stored for this city yet.') +
        '</section>';
    }
    var html = '<section class="section life-section" id="life-family">' +
      '<h3>👪 Familiennamen-Analyse <span class="en">· Family name analysis</span></h3>' +
      bilingualLead(fam.leadDe, fam.leadEn);

    var pop = fam.popular || {};
    html += '<h4 lang="de">Häufigste Familiennamen <span class="en">· Most common family names</span></h4>';
    if (pop.scopeLabelDe || pop.scopeLabelEn) {
      html += '<p class="life-chart-note"><span lang="de">' + esc(pop.scopeLabelDe || '') + '</span>' +
        (pop.scopeLabelEn ? ' <span class="en">· ' + esc(pop.scopeLabelEn) + '</span>' : '') + '</p>';
    }
    var names = pop.names || [];
    if (!names.length) {
      html += speakableBlock('p', 'life-p', 'de', pop.unavailableDe || 'Eine belegte Top-10-Rangliste für diesen Ort liegt hier nicht vor.') +
        speakableBlock('p', 'life-p life-p-en', 'en', pop.unavailableEn || 'A sourced top-10 ranking for this place is not available here.');
    } else {
      var hasCounts = names.some(function (n) { return n.count != null && n.count > 0; });
      if (hasCounts) {
        var chartItems = names.map(function (n) {
          return { de: (n.rank != null ? n.rank + '. ' : '') + n.name, en: (n.rank != null ? n.rank + '. ' : '') + (n.nameEn || n.name), value: n.count, color: '#0f766e' };
        });
        html += barChart(chartItems, { unit: pop.countUnit || '', aria: pop.chartAria || 'Most common surnames' });
      }
      html += '<ol class="family-rank-list family-popular-notes">';
      for (var i = 0; i < names.length; i++) {
        var n = names[i];
        html += '<li class="family-popular-item"><strong>' + esc((n.rank != null ? n.rank + '. ' : '') + n.name) + '</strong>' +
          (n.nameEn && n.nameEn !== n.name ? ' <span class="en">(' + esc(n.nameEn) + ')</span>' : '') +
          '<div class="family-name-note">';
        if (n.originDe || n.originEn) {
          html += '<div class="family-origin">' +
            (n.originDe ? speakableBlock('p', 'life-p', 'de', n.originDe) : '') +
            (n.originEn ? speakableBlock('p', 'life-p life-p-en', 'en', n.originEn) : '') +
            '</div>';
        }
        if (n.noteDe) html += speakableBlock('p', 'life-p', 'de', n.noteDe);
        if (n.noteEn) html += speakableBlock('p', 'life-p life-p-en', 'en', n.noteEn);
        html += '</div></li>';
      }
      html += '</ol>';
      html += lifeSource({
        name: pop.srcName,
        year: pop.year,
        url: pop.srcUrl,
        scope: pop.scope || 'national',
        noteDe: pop.noteDe || '',
        noteEn: pop.noteEn || ''
      });
    }

    html += '<h4 lang="de">Einflussreiche / vermögende Familien <span class="en">· Powerful / wealthy families</span></h4>';
    var powerful = fam.powerful || [];
    if (!powerful.length) {
      html += speakableBlock('p', 'life-p', 'de', fam.powerfulUnavailableDe || 'Keine ausreichend belegten einflussreichen oder vermögenden Familien mit klarem Stadtbezug sind hier hinterlegt.') +
        speakableBlock('p', 'life-p life-p-en', 'en', fam.powerfulUnavailableEn || 'No sufficiently documented powerful or wealthy families with a clear city link are stored here.');
    } else {
      html += '<div class="family-powerful-grid">';
      for (var pi = 0; pi < powerful.length; pi++) {
        var pf = powerful[pi];
        html += '<article class="family-card">' +
          '<h5 class="family-card-title">' + esc(pf.name) + '</h5>' +
          (pf.originDe || pf.originEn ? '<div class="family-origin">' +
            (pf.originDe ? speakableBlock('p', 'life-p', 'de', pf.originDe) : '') +
            (pf.originEn ? speakableBlock('p', 'life-p life-p-en', 'en', pf.originEn) : '') +
            '</div>' : '') +
          (pf.aboutDe ? speakableBlock('p', 'life-p', 'de', pf.aboutDe) : '') +
          (pf.aboutEn ? speakableBlock('p', 'life-p life-p-en', 'en', pf.aboutEn) : '') +
          (pf.source ? '<p class="life-source"><span lang="de">Quelle</span> · Source: <a href="' + esc(pf.source) + '" target="_blank" rel="noopener">' + esc(pf.sourceLabel || pf.source) + '</a></p>' : '') +
          '</article>';
      }
      html += '</div>';
      if (powerful.length < 5) {
        html += speakableBlock('p', 'life-p', 'de', fam.powerfulNoteDe || ('Nur ' + powerful.length + ' besonders gut belegte, namentlich genannte Familien sind hier hinterlegt; die übrigen Plätze bleiben leer, statt sie mit Gruppenbegriffen zu füllen.')) +
          speakableBlock('p', 'life-p life-p-en', 'en', fam.powerfulNoteEn || ('Only ' + powerful.length + ' especially well-documented, named families are stored here; remaining slots stay empty rather than padding with group labels.'));
      }
    }

    html += lifeVocab(fam.vocab) + '</section>';
    return html;
  }

function clearFamousBand() {
    if (!famousBand) return;
    famousBand.hidden = true;
    famousBand.innerHTML = '';
  }

  function fieldLabel(field) {
    if (field === 'science') return { de: 'Wissenschaft / Mathematik', en: 'Science / mathematics', color: '#1d4ed8' };
    if (field === 'art') return { de: 'Kunst', en: 'Art', color: '#b3261e' };
    if (field === 'politics') return { de: 'Politik', en: 'Politics', color: '#047857' };
    if (field === 'military') return { de: 'Militär', en: 'Military', color: '#92400e' };
    return { de: field, en: field, color: '#6b7280' };
  }

  function famousPersonYear(person) {
    var m = String(person && person.years != null ? person.years : '').match(/-?\d+/);
    return m ? parseInt(m[0], 10) : 0;
  }

  function renderFamousPeople(cid) {
    if (!famousBand) return;
    var data = FAMOUS[cid];
    if (!data) { clearFamousBand(); return; }
    var fieldKeys = ['science', 'art', 'politics', 'military'];
    if (fieldKeys.indexOf(famousFieldFilter) === -1) famousFieldFilter = 'science';
    var selectedField = famousFieldFilter;
    var selectedMeta = fieldLabel(selectedField);
    var counts = data.fieldCounts || {};
    var fieldItems = fieldKeys.map(function (f) {
      var meta = fieldLabel(f);
      return {
        de: meta.de,
        en: meta.en,
        value: counts[f] || 0,
        color: meta.color,
        selected: f === selectedField
      };
    });

    // Filter people by selected field (copy; do not mutate stored data)
    var filteredSpans = (data.spans || []).map(function (sp) {
      return {
        start: sp.start,
        end: sp.end,
        people: (sp.people || []).filter(function (p) { return p.field === selectedField; })
      };
    });
    var totalFiltered = 0;
    for (var ti = 0; ti < filteredSpans.length; ti++) totalFiltered += filteredSpans[ti].people.length;

    // Newest-first chart order for selected field only; drop empty spans
    var spanCountItems = filteredSpans.slice().reverse().filter(function (sp) {
      return sp.people.length > 0;
    }).map(function (sp) {
      return { de: String(sp.start) + '–' + String(sp.end), en: '', value: sp.people.length, color: selectedMeta.color };
    });

    var filterHtml = '<div class="famous-field-filters" role="group" aria-label="Gebiet filtern · Filter by field">' +
      '<span class="famous-field-filters-label"><span lang="de">Gebiet</span> · Field</span>' +
      '<div class="famous-field-tags">' +
      fieldKeys.map(function (f) {
        var meta = fieldLabel(f);
        var on = f === selectedField;
        return '<button type="button" class="famous-field-tag' + (on ? ' is-active' : '') + '"' +
          ' data-famous-field="' + esc(f) + '"' +
          ' aria-pressed="' + (on ? 'true' : 'false') + '"' +
          ' style="--field-color:' + meta.color + '">' +
          '<span lang="de">' + esc(meta.de) + '</span> <span class="en">· ' + esc(meta.en) + '</span>' +
          '</button>';
      }).join('') +
      '</div></div>';

    var html = '<div class="famous-inner" id="life-famous">' +
      '<div class="famous-head">' +
      '<h2>⭐ Berühmte Menschen <span class="en">· Famous people</span></h2>' +
      '<p class="famous-sub"><span lang="de">' + esc(data.cityDe) + '</span> <span class="en">· ' + esc(data.cityEn) + '</span>' +
      ' · <span lang="de">Zeitstrahl ab</span> · timeline from <strong>' + esc(String(data.startYear)) + '</strong>' +
      ' · <span class="famous-order-cue"><span lang="de">neueste zuerst</span> · newest first</span></p>' +
      bilingualLead(data.leadDe, data.leadEn) +
      lifeVocab(data.vocab) +
      '</div>' +
      '<div class="famous-charts">' +
      '<div class="famous-chart-card"><h3 lang="de">Nach Gebiet <span class="en">· By field</span></h3>' +
      barChart(fieldItems, { unit: '', aria: 'Famous people by field' }) + '</div>' +
      (spanCountItems.length ? '<div class="famous-chart-card"><h3 lang="de">Personen je besetztem Zeitraum <span class="en">· People per occupied span</span></h3>' +
      barChart(spanCountItems, { unit: '', aria: 'People per 50-year span' }) + '</div>' : '') +
      '</div>' +
      filterHtml;

    if (!totalFiltered) {
      html += '<div class="famous-field-empty" role="status">' +
        speakableBlock('p', 'life-p', 'de',
          'Für diese Stadt sind keine dokumentierten Persönlichkeiten aus ' + selectedMeta.de + ' aufgeführt.') +
        speakableBlock('p', 'life-p life-p-en', 'en',
          'No documented famous people in ' + selectedMeta.en.toLowerCase() + ' are listed for this city.') +
        '</div></div>';
      famousBand.innerHTML = html;
      famousBand.hidden = false;
      return;
    }

    html += '<div class="famous-timeline" role="list">';

    // Newest period first (copy + reverse; keep span membership)
    var spans = filteredSpans.slice().reverse();
    var i = 0;
    while (i < spans.length) {
      var sp = spans[i];
      var people = (sp.people || []).slice().sort(function (a, b) {
        return famousPersonYear(b) - famousPersonYear(a);
      });
      if (!people.length) {
        var j = i;
        while (j < spans.length && !(spans[j].people || []).length) j++;
        // Collapsed empty range must read earlier–later even when walking newest-first
        var a = Math.min(spans[i].start, spans[j - 1].start);
        var b = Math.max(spans[i].end, spans[j - 1].end);
        html += '<div class="famous-span famous-span-empty" role="listitem">' +
          '<div class="famous-span-years">' + a + '–' + b + '</div>' +
          speakableBlock('p', 'life-p', 'de', 'Für diese Zeiträume sind keine dokumentierten berühmten Persönlichkeiten mit einem belegten Bezug zu dieser Stadt aufgeführt.') +
          speakableBlock('p', 'life-p life-p-en', 'en', 'No documented famous people with a verified link to this city are listed for these periods.') +
          '</div>';
        i = j;
        continue;
      }
      // Omit stored short-span notes in filtered view (they were computed from all fields)
      html += '<div class="famous-span" role="listitem">' +
        '<div class="famous-span-years">' + sp.start + '–' + sp.end + '</div>';
      html += '<div class="famous-people-grid">';
      for (var k = 0; k < people.length; k++) {
        var person = people[k];
        var fl = fieldLabel(person.field);
        var linkDe = person.link === 'born' ? 'geboren' : 'gelebt';
        var linkEn = person.link === 'born' ? 'born' : 'lived';
        var img = person.img
          ? '<img src="' + esc(person.img) + '" alt="' + esc(person.name) + '" loading="lazy" width="120" height="150">'
          : '<div class="famous-placeholder" aria-hidden="true"><span>' + esc((person.name || '?').slice(0, 1)) + '</span></div>';
        html += '<article class="famous-card">' +
          '<div class="famous-card-main">' +
          '<div class="famous-photo">' + img + '</div>' +
          '<div class="famous-card-body">' +
          '<h4>' + esc(person.name) + '</h4>' +
          '<p class="famous-meta"><span class="famous-years">' + esc(person.years || '') + '</span> · ' +
          '<span class="famous-field" style="color:' + fl.color + '"><span lang="de">' + esc(fl.de) + '</span> <span class="en">· ' + esc(fl.en) + '</span></span> · ' +
          '<span lang="de">' + linkDe + '</span> <span class="en">· ' + linkEn + '</span></p>' +
          '</div></div>' +
          '<div class="famous-intros">' +
          speakableBlock('p', 'life-p', 'de', person.aboutDe) +
          speakableBlock('p', 'life-p life-p-en', 'en', person.aboutEn) +
          '</div>' +
          (person.source ? '<p class="life-source"><a href="' + esc(person.source) + '" target="_blank" rel="noopener">Quelle · Source</a></p>' : '') +
          '</article>';
      }
      html += '</div></div>';
      i++;
    }

    html += '</div></div>';
    famousBand.innerHTML = html;
    famousBand.hidden = false;
  }

  function renderWelcome() {
    clearFamousBand();
    var allCities = Object.keys(DATA.cities);
    var meta = COUNTRY_META[currentCountry] || COUNTRY_META.de;
    if (currentCountry === 'world') {
      panel.innerHTML =
        '<span class="panel-kicker">Willkommen · Welcome</span>' +
        '<h2 id="panel-title"><span lang="de">Die Welt drehen, ein Land wählen</span> <span class="en">· Spin the world, pick a country</span></h2>' +
        '<p class="lead" lang="de">Ziehen Sie die <strong>3D-Weltkugel</strong>, zoomen Sie mit Mausrad oder +/−, und klicken Sie auf eines der sieben hervorgehobenen Länder.</p>' +
        '<p class="lead lead-en">Drag the <strong>3D globe</strong>, zoom with the mouse wheel or +/−, and click one of the seven highlighted countries.</p>' +
        '<ul class="welcome-steps">' +
        '<li>🌐 <strong lang="de">Ziehen</strong> <span class="en">· Drag</span> — dreht die Kugel · rotates the globe</li>' +
        '<li>🔎 <strong lang="de">Zoomen</strong> <span class="en">· Zoom</span> — Mausrad oder +/− · mouse wheel or +/−</li>' +
        '<li>👆 <strong lang="de">Klicken</strong> <span class="en">· Click</span> — springt zum Land-Tag · jumps to that country tag</li>' +
        '<li>🧭 <span lang="de">Längen- und Breitengrade</span> <span class="en">· Longitude &amp; latitude</span> beschriftet · labeled</li>' +
        '<li>🇩🇪🇨🇳🇺🇸🇪🇸🇮🇹🇷🇺🇬🇧 <span lang="de">Hervorgehoben</span> <span class="en">· Highlighted</span>: Deutschland, China, USA, Spanien, Italien, Russland, UK</li>' +
        '</ul>' +
        '<section class="section"><h3>🗺️ Lernländer <span class="en">· Learning countries</span></h3>' +
        '<div class="chips">' +
        '<button type="button" class="chip" data-jump-country="de"><span lang="de">Deutschland</span> <span class="small">· Germany</span></button>' +
        '<button type="button" class="chip" data-jump-country="cn"><span lang="de">China</span> <span class="small">· China</span></button>' +
        '<button type="button" class="chip" data-jump-country="us"><span lang="de">USA</span> <span class="small">· United States</span></button>' +
        '<button type="button" class="chip" data-jump-country="es"><span lang="de">Spanien</span> <span class="small">· Spain</span></button>' +
        '<button type="button" class="chip" data-jump-country="it"><span lang="de">Italien</span> <span class="small">· Italy</span></button>' +
        '<button type="button" class="chip" data-jump-country="ru"><span lang="de">Russland</span> <span class="small">· Russia</span></button>' +
        '<button type="button" class="chip" data-jump-country="uk"><span lang="de">Vereinigtes Königreich</span> <span class="small">· UK</span></button>' +
        '</div></section>';
      updateSpeechStatus();
      return;
    }
    var welcomeTitle = {
      de: ['Deutschland entdecken, Ort für Ort', 'Explore Germany, one place at a time'],
      cn: ['China entdecken, Ort für Ort', 'Explore China, one place at a time'],
      us: ['USA entdecken, Ort für Ort', 'Explore the USA, one place at a time'],
      es: ['Spanien entdecken, Ort für Ort', 'Explore Spain, one place at a time'],
      it: ['Italien entdecken, Ort für Ort', 'Explore Italy, one place at a time'],
      ru: ['Russland entdecken, Ort für Ort', 'Explore Russia, one place at a time'],
      uk: ['Vereinigtes Königreich entdecken, Ort für Ort', 'Explore the United Kingdom, one place at a time']
    }[currentCountry] || ['Deutschland entdecken, Ort für Ort', 'Explore Germany, one place at a time'];
    var regionListTitle = {
      de: ['Die 16 Bundesländer', 'The 16 federal states'],
      cn: ['Provinzen und Regionen', 'Provinces and regions'],
      us: ['Die 50 Staaten + D.C.', 'The 50 states + D.C.'],
      es: ['Autonome Gemeinschaften, Ceuta und Melilla', 'Autonomous communities, Ceuta and Melilla'],
      it: ['Die 20 Regionen', 'The 20 regions'],
      ru: ['Die Föderationssubjekte', 'The federal subjects'],
      uk: ['Die 12 Regionen', 'The 12 regions']
    }[currentCountry] || ['Die 16 Bundesländer', 'The 16 federal states'];
    panel.innerHTML =
      '<span class="panel-kicker">Willkommen · Welcome</span>' +
      '<h2 id="panel-title"><span lang="de">' + esc(welcomeTitle[0]) + '</span> <span class="en">· ' + esc(welcomeTitle[1]) + '</span></h2>' +
      '<p class="lead" lang="de">Klicken Sie auf ein <strong>' + esc(meta.regionWordDe) + '</strong> oder einen <strong>Städtepunkt</strong> auf der Karte. Das Fenster zeigt:</p>' +
      '<p class="lead lead-en">Click any <strong>' + esc(meta.regionWordEn) + '</strong> or <strong>city dot</strong> on the map. The panel will show:</p>' +
      '<ul class="welcome-steps">' +
      '<li>🏛️ <strong lang="de">Örtliche Sehenswürdigkeiten</strong> <span class="en">· Local tourist sights</span> (mit Fotos · with photos)</li>' +
      '<li>🥨 <strong lang="de">Typisches Essen</strong> <span class="en">· Typical local food</span> (mit Fotos · with photos)</li>' +
      '<li>📸 Einen <strong lang="de">Straßenblick</strong> für jede Stadt <span class="en">· A street-view briefing for each city</span></li>' +
      '<li>💬 Ein <strong lang="de">Gespräch</strong> auf Deutsch mit englischer Übersetzung auf den Niveaus <strong>A1–C2</strong>, mit ▶ Audio <span class="en">· A German conversation with English translation at levels <strong>A1–C2</strong>, with ▶ audio</span></li>' +
      '<li>📚 Einen kleinen <strong lang="de">Wortschatz</strong> zu jedem Gespräch <span class="en">· A small vocabulary strip for each conversation</span></li>' +
      '<li>🎭 Für jede Stadt: <strong lang="de">Kultur, Politik, Bevölkerung, Wohnen, Bildung, Familiennamen</strong> und ein <strong lang="de">Zeitstrahl berühmter Menschen</strong> mit Fotos, Diagrammen und Grafiken <span class="en">· For each city: <strong>culture, politics, population, housing, education, family names</strong> and a <strong>famous-people timeline</strong> with photos, diagrams and graphs</span></li>' +
      '</ul>' +
      '<section class="section"><h3>🗺️ ' + esc(regionListTitle[0]) + ' <span class="en">· ' + esc(regionListTitle[1]) + '</span></h3>' + stateChips() + '</section>' +
      '<section class="section"><h3>📍 Städte <span class="en">· Cities</span></h3>' + cityChips(allCities) + '</section>';
    updateSpeechStatus();
  }


  function regionLabelFor(sid) {
    var meta = COUNTRY_META[currentCountry] || COUNTRY_META.de;
    var st = (DATA.states || {})[sid] || {};
    if (st.adminLabelDe && st.adminLabelEn) {
      return { de: st.adminLabelDe, en: st.adminLabelEn };
    }
    return { de: meta.regionWordDe, en: meta.regionWordEn };
  }

  function renderState(sid) {
    clearFamousBand();
    var s = DATA.states[sid];
    if (!s) return renderWelcome();
    var cityIds = citiesInState(sid);
    var isCityState = (sid === 'DE-BE' || sid === 'DE-HH' || sid === 'DE-HB');
    panel.innerHTML =
      '<span class="panel-kicker">' + esc(regionLabelFor(sid).de) + ' · ' + esc(regionLabelFor(sid).en) + '</span>' +
      '<h2 id="panel-title" lang="de">' + esc(s.name) + '</h2>' +
      (s.name !== s.nameEn ? '<p class="en-name">' + esc(s.nameEn) + '</p>' : '') +
      '<p class="meta"><span lang="de">Hauptstadt</span> · Capital: <strong>' + esc(s.capital) + '</strong>' +
      (isCityState ? ' · <span lang="de">Stadtstaat</span> · city-state' : '') + '</p>' +
      bilingualLead(s.taglineDe, s.tagline) +
      (cityIds.length ? '<section class="section"><h3>📍 Städte auf der Karte <span class="en">· Cities on the map</span></h3>' + cityChips(cityIds) + '</section>' : '') +
      '<section class="section"><h3>🏛️ Sehenswürdigkeiten <span class="en">· Tourist sights</span></h3>' + renderItems(s.sights, 'sight') + '</section>' +
      '<section class="section"><h3>🥨 Typisches Essen <span class="en">· Typical local food</span></h3>' + renderItems(s.food, 'food') + '</section>' +
      renderConversation(s);
    bindConversation(conversationFor(s, currentLevel));
  }

  function renderCity(cid) {
    var c = DATA.cities[cid];
    if (!c) return renderWelcome();
    var s = DATA.states[c.state];
    panel.innerHTML =
      '<span class="panel-kicker">Stadt · City</span>' +
      '<h2 id="panel-title" lang="de">' + esc(c.name) + '</h2>' +
      (c.name !== c.nameEn ? '<p class="en-name">' + esc(c.nameEn) + '</p>' : '') +
      '<p class="meta"><span lang="de">' + esc(regionLabelFor(c.state).de) + '</span> · ' + esc(regionLabelFor(c.state).en) + ': <button type="button" class="link-btn" data-state="' + esc(c.state) + '">' +
      esc(s.name) + (s.name !== s.nameEn ? ' (' + esc(s.nameEn) + ')' : '') + '</button></p>' +
      bilingualLead(c.taglineDe, c.tagline) +
      renderStreetView(c.streetView) +
      '<section class="section"><h3>🏛️ Sehenswürdigkeiten <span class="en">· Tourist sights</span></h3>' + renderItems(c.sights, 'sight') + '</section>' +
      '<section class="section"><h3>🥨 Typisches Essen <span class="en">· Typical local food</span></h3>' + renderItems(c.food, 'food') + '</section>' +
      renderCityLife(cid) +
      renderConversation(c);
    bindConversation(conversationFor(c, currentLevel));
    renderFamousPeople(cid);
  }

  function bindConversation(conv) {
    if (!conv) return;
    var playAll = document.getElementById('play-all');
    var stop = document.getElementById('stop-audio');
    var lineEls = panel.querySelectorAll('.dialogue .line');
    if (playAll) {
      playAll.addEventListener('click', function () {
        speakSequence(conv.lines.map(function (l, idx) {
          return { text: l.de, el: lineEls[idx], lang: 'de' };
        }));
      });
    }
    if (stop) stop.addEventListener('click', stopSpeaking);
    var lineBtns = panel.querySelectorAll('.play-line');
    for (var i = 0; i < lineBtns.length; i++) {
      lineBtns[i].addEventListener('click', function (ev) {
        var idx = parseInt(ev.currentTarget.getAttribute('data-line'), 10);
        speakSequence([{ text: conv.lines[idx].de, el: lineEls[idx], lang: 'de' }]);
      });
    }
    var vocabBtns = panel.querySelectorAll('.play-vocab');
    for (var j = 0; j < vocabBtns.length; j++) {
      vocabBtns[j].addEventListener('click', function (ev) {
        var idx = parseInt(ev.currentTarget.getAttribute('data-vocab'), 10);
        speakSequence([{ text: conv.vocab[idx].de, el: ev.currentTarget.parentNode, lang: 'de' }]);
      });
    }
    updateSpeechStatus();
  }

  /* ---------------- selection ---------------- */
  function clearMapHighlights() {
    if (!svg) return;
    var els = svg.querySelectorAll('.is-selected, .is-related');
    for (var i = 0; i < els.length; i++) { els[i].classList.remove('is-selected'); els[i].classList.remove('is-related'); }
  }

  function select(type, id, opts) {
    opts = opts || {};
    stopSpeaking();
    current = { type: type, id: id };
    clearMapHighlights();
    if (type === 'state') {
      var st = document.getElementById('state-' + id);
      if (st) st.classList.add('is-selected');
      var lbl = svg.querySelector('.state-label[data-state="' + id + '"]');
      if (lbl) lbl.classList.add('is-selected');
      renderState(id);
    } else if (type === 'city') {
      var c = DATA.cities[id];
      var cg = document.getElementById('city-' + id);
      if (cg) cg.classList.add('is-selected');
      if (c) {
        var rel = document.getElementById('state-' + c.state);
        if (rel) rel.classList.add('is-related');
      }
      renderCity(id);
    } else {
      renderWelcome();
    }
    if (!opts.keepHash) {
      writeHash(type, id);
    }
    if (opts.scrollPanel && window.matchMedia && window.matchMedia('(max-width: 980px)').matches) {
      panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function reset() {
    current = null;
    stopSpeaking();
    clearMapHighlights();
    renderWelcome();
  }

  /* ---------------- events ---------------- */
  function onActivate(target) {
    var cityEl = target.closest ? target.closest('.city') : null;
    if (cityEl) { select('city', cityEl.getAttribute('data-city'), { scrollPanel: true }); return true; }
    var stateEl = target.closest ? target.closest('.state') : null;
    if (stateEl) { select('state', stateEl.getAttribute('data-state'), { scrollPanel: true }); return true; }
    return false;
  }

  bindMap(svg);

  panel.addEventListener('click', function (ev) {
    var levelBtn = ev.target.closest ? ev.target.closest('.level-tab') : null;
    if (levelBtn) {
      setLevel(levelBtn.getAttribute('data-level'));
      return;
    }
    var stepBtn = ev.target.closest ? ev.target.closest('.level-step') : null;
    if (stepBtn && !stepBtn.disabled) {
      var step = parseInt(stepBtn.getAttribute('data-step'), 10);
      var nextIdx = LEVELS.indexOf(currentLevel) + step;
      if (nextIdx >= 0 && nextIdx < LEVELS.length) setLevel(LEVELS[nextIdx]);
      return;
    }
    var jumpBtn = ev.target.closest ? ev.target.closest('[data-life-jump]') : null;
    if (jumpBtn) {
      var target = document.getElementById(jumpBtn.getAttribute('data-life-jump'));
      if (target && typeof target.scrollIntoView === 'function') {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    var stopBtn = ev.target.closest ? ev.target.closest('#stop-desc, #stop-audio, .btn-stop-desc') : null;
    if (stopBtn) {
      stopSpeaking();
      return;
    }
    var descBtn = ev.target.closest ? ev.target.closest('.play-desc') : null;
    if (descBtn) {
      if (descBtn.classList.contains('is-active')) {
        stopSpeaking();
        return;
      }
      var wrap = descBtn.closest('.speakable');
      var textEl = wrap ? wrap.querySelector('.speak-text') : null;
      var text = textEl ? textEl.textContent : '';
      var lang = descBtn.getAttribute('data-lang') === 'en' ? 'en' : 'de';
      if (text) speakSequence([{ text: text, el: wrap, lang: lang, btn: descBtn }]);
      return;
    }
    var jumpCountry = ev.target.closest ? ev.target.closest('[data-jump-country]') : null;
    if (jumpCountry) {
      var jc = jumpCountry.getAttribute('data-jump-country');
      if (jc && COUNTRY_META[jc]) setCountry(jc);
      return;
    }
    var t = ev.target.closest ? ev.target.closest('[data-city], [data-state]') : null;
    if (!t) return;
    if (t.hasAttribute('data-city')) select('city', t.getAttribute('data-city'), { scrollPanel: true });
    else if (t.hasAttribute('data-state')) select('state', t.getAttribute('data-state'), { scrollPanel: true });
  });

  function parseHash() {
    var h = (window.location.hash || '').replace(/^#/, '');
    var out = { country: null, type: null, id: null };
    if (!h) return out;
    // legacy: #city=munich / #state=DE-BY  => Germany
    var legacy = /^(state|city)=([\w-]+)$/.exec(h);
    if (legacy) {
      out.country = 'de'; out.type = legacy[1]; out.id = legacy[2];
      return out;
    }
    h.split('&').forEach(function (part) {
      var kv = part.split('=');
      if (kv.length !== 2) return;
      var k = decodeURIComponent(kv[0]);
      var v = decodeURIComponent(kv[1]);
      if (k === 'country' && (v === 'de' || v === 'cn' || v === 'us' || v === 'es' || v === 'it' || v === 'ru' || v === 'uk' || v === 'world' || v === 'germany' || v === 'china' || v === 'usa' || v === 'spain' || v === 'italy' || v === 'russia' || v === 'united-kingdom' || v === 'britain')) {
        out.country = v === 'germany' ? 'de' : v === 'china' ? 'cn' : v === 'usa' ? 'us' : v === 'spain' ? 'es' : v === 'italy' ? 'it' : v === 'russia' ? 'ru' : (v === 'united-kingdom' || v === 'britain') ? 'uk' : v === 'world' ? 'world' : v;
      } else if (k === 'state' || k === 'city') {
        out.type = k; out.id = v;
      }
    });
    return out;
  }

  function writeHash(type, id) {
    var parts = [];
    if (currentCountry === 'world') {
      parts.push('country=world');
    } else {
      if (currentCountry !== 'de') parts.push('country=' + currentCountry);
      if (type === 'state' && id) parts.push('state=' + id);
      else if (type === 'city' && id) parts.push('city=' + id);
      // Keep Germany deep links compatible when on Germany with a selection
      if (currentCountry === 'de' && type && id) {
        parts = [type + '=' + id];
      }
    }
    var hash = parts.length ? '#' + parts.join('&') : '';
    try { history.replaceState(null, '', hash || (window.location.pathname + window.location.search)); } catch (e) { /* file:// */ }
  }

  function bindMap(svgEl) {
    if (!svgEl || svgEl._ggBound) return;
    svgEl.addEventListener('click', function (ev) { onActivate(ev.target); });
    svgEl.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Spacebar') {
        if (onActivate(ev.target)) ev.preventDefault();
      }
    });
    svgEl._ggBound = true;
  }

  function setCountry(id, opts) {
    opts = opts || {};
    if (!COUNTRY_META[id]) id = 'de';
    var prev = currentCountry;
    currentCountry = id;
    loadCountryData(id);
    var meta = COUNTRY_META[id];

    // maps / globe
    ['germany-map','china-map','usa-map','spain-map','italy-map','russia-map','uk-map','world-map'].forEach(function (mid) {
      var el = document.getElementById(mid);
      if (!el) return;
      if (mid === meta.mapId) el.removeAttribute('hidden');
      else el.setAttribute('hidden', '');
    });
    if (meta.isGlobe) {
      svg = null;
      var globe = ensureWorldGlobe();
      if (globe) globe.show();
    } else {
      if (worldGlobe) worldGlobe.hide();
      svg = document.getElementById(meta.mapId);
      bindMap(svg);
    }

    // chrome
    if (flagStripe) {
      flagStripe.className = 'flag-stripe ' + meta.flagClass;
    }
    var title = document.getElementById('site-title');
    var tagline = document.getElementById('site-tagline');
    var hint = document.getElementById('site-hint');
    if (title) { title.innerHTML = meta.titleHtml; title.classList.toggle('uk-title-oneline', id === 'uk'); }
    if (tagline) tagline.innerHTML = meta.taglineHtml;
    if (hint) hint.innerHTML = meta.hintHtml;
    var legend = document.getElementById('legend-city-label');
    if (legend) legend.textContent = meta.legendCity;
    var mapHeading = document.getElementById('map-heading');
    if (mapHeading && meta.mapHeadingHtml) mapHeading.innerHTML = meta.mapHeadingHtml;
    var legendBox = document.querySelector('.map-bilingual-legend');
    if (legendBox && meta.legendBoxHtml) legendBox.innerHTML = meta.legendBoxHtml;
    var credit = document.getElementById('map-credit');
    if (credit) {
      if (id === 'world') {
        credit.innerHTML = '<span lang="de">3D-Orthografische Weltkugel · Ländergrenzen: Natural Earth 1:110m Admin 0 (gemeinfrei), lokal eingebettet. Ziehen zum Drehen, zoomen, Klick auf hervorgehobene Länder. Längen-/Breitengrade beschriftet.</span><br><span class="en">3D orthographic world globe · country boundaries: Natural Earth 1:110m Admin 0 (public domain), embedded offline. Drag to rotate, zoom, click highlighted countries. Longitude/latitude labeled.</span>';
      } else {
        credit.innerHTML = '<span lang="de">Grenzen: Natural Earth (gemeinfrei), 1:10m Admin-1-Staaten und -Provinzen; Nachbarn und Seen: Natural Earth 1:50m / 1:10m. Lambertsche Schnittkegelprojektion.</span><br><span class="en">Boundaries: Natural Earth (public domain), 1:10m Admin-1 states &amp; provinces; neighbours and lakes: Natural Earth 1:50m / 1:10m. Lambert conformal conic projection.</span>';
      }
    }

    // tags
    var tags = document.querySelectorAll('.country-tag');
    for (var i = 0; i < tags.length; i++) {
      var on = tags[i].getAttribute('data-country') === id;
      tags[i].classList.toggle('is-active', on);
      tags[i].setAttribute('aria-selected', on ? 'true' : 'false');
    }

    famousFieldFilter = 'science';
    stopSpeaking();
    clearMapHighlights();
    current = null;

    if (opts.selectType && opts.selectId) {
      if (opts.selectType === 'state' && DATA.states[opts.selectId]) select('state', opts.selectId, { keepHash: !!opts.keepHash });
      else if (opts.selectType === 'city' && DATA.cities[opts.selectId]) select('city', opts.selectId, { keepHash: !!opts.keepHash });
      else reset();
    } else if (!opts.keepSelection) {
      reset();
      if (!opts.keepHash) writeHash(null, null);
    }

    if (prev !== id && window.GG_APP) {
      window.GG_APP.country = id;
    }
  }

  function applyHash() {
    var parsed = parseHash();
    var country = parsed.country || 'de';
    if (country !== currentCountry) {
      setCountry(country, { selectType: parsed.type, selectId: parsed.id, keepHash: true });
      return;
    }
    if (parsed.type === 'state' && parsed.id && DATA.states[parsed.id]) select('state', parsed.id, { keepHash: true });
    else if (parsed.type === 'city' && parsed.id && DATA.cities[parsed.id]) select('city', parsed.id, { keepHash: true });
    else reset();
  }
  window.addEventListener('hashchange', applyHash);

  // Country switcher clicks
  document.addEventListener('click', function (ev) {
    var tag = ev.target.closest ? ev.target.closest('.country-tag') : null;
    if (!tag) return;
    var next = tag.getAttribute('data-country');
    if (!next || next === currentCountry) return;
    setCountry(next);
  });


  // expose for testing
  function levelKey(ev) {
    if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
    var tag = (ev.target && ev.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (ev.target && ev.target.isContentEditable)) return;
    if (!current || !document.getElementById('conversation-panel')) return;
    var idx = LEVELS.indexOf(currentLevel);
    if (ev.key === 'ArrowRight' || ev.key === 'Right') {
      ev.preventDefault();
      setLevel(LEVELS[Math.min(LEVELS.length - 1, idx + 1)]);
    } else if (ev.key === 'ArrowLeft' || ev.key === 'Left') {
      ev.preventDefault();
      setLevel(LEVELS[Math.max(0, idx - 1)]);
    } else if (ev.key === 'Home' && ev.target.closest && ev.target.closest('.level-switcher')) {
      ev.preventDefault();
      setLevel(LEVELS[0]);
    } else if (ev.key === 'End' && ev.target.closest && ev.target.closest('.level-switcher')) {
      ev.preventDefault();
      setLevel(LEVELS[LEVELS.length - 1]);
    }
  }
  document.addEventListener('keydown', levelKey);

  window.GG_APP = {
    select: select,
    reset: reset,
    speech: speech,
    stopSpeaking: stopSpeaking,
    speakSequence: speakSequence,
    setLevel: setLevel,
    getLevel: function () { return currentLevel; },
    LEVELS: LEVELS,
    setCountry: setCountry,
    getCountry: function () { return currentCountry; },
    country: currentCountry
  };


  // Famous-people band sits outside the side panel; handle audio + field tags there too.
  document.addEventListener('click', function (ev) {
    var jumpBtn = ev.target.closest ? ev.target.closest('[data-life-jump]') : null;
    if (jumpBtn && jumpBtn.closest && (jumpBtn.closest('#famous-band') || jumpBtn.getAttribute('data-life-jump') === 'life-famous')) {
      var target = document.getElementById(jumpBtn.getAttribute('data-life-jump'));
      if (target && typeof target.scrollIntoView === 'function') {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      // panel handler also fires for panel jumps; fine to double-call scroll
    }
    if (!famousBand || famousBand.hidden) return;
    if (!ev.target.closest || !famousBand.contains(ev.target)) return;
    var fieldBtn = ev.target.closest('[data-famous-field]');
    if (fieldBtn) {
      var nextField = fieldBtn.getAttribute('data-famous-field');
      if (nextField && nextField !== famousFieldFilter) {
        famousFieldFilter = nextField;
        if (current && current.type === 'city' && current.id) {
          renderFamousPeople(current.id);
        }
      }
      return;
    }
    var stopBtn = ev.target.closest('#stop-desc, #stop-audio, .btn-stop-desc');
    if (stopBtn) { stopSpeaking(); return; }
    var descBtn = ev.target.closest('.play-desc');
    if (descBtn) {
      if (descBtn.classList.contains('is-active')) { stopSpeaking(); return; }
      var wrap = descBtn.closest('.speakable');
      var textEl = wrap ? wrap.querySelector('.speak-text') : null;
      var text = textEl ? textEl.textContent : '';
      var lang = descBtn.getAttribute('data-lang') === 'en' ? 'en' : 'de';
      if (text) speakSequence([{ text: text, el: wrap, lang: lang, btn: descBtn }]);
    }
  });

  applyHash();
})();
