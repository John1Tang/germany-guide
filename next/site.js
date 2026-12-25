/* Germany Guide pilot: level, English support, speech, progress. Classic script, works from file://. */
(function () {
  'use strict';

  // How much English the learner sees in the conversation at each level.
  // Return 'show' (always visible), 'tap' (hidden until the learner presses EN on a line) or 'hide' (only via "Show English").
  function englishSupport(level) {
    // TODO(human)
    return 'show';
  }

  var LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var LEVEL_KEY = 'gg-conversation-level';
  var DONE_KEY = 'gg-done-places';

  document.documentElement.classList.add('js');

  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }

  /* ---------- storage (blocked or corrupt storage falls back to memory) ---------- */
  var memory = {}; // only holds values that could not be saved

  function load(key) {
    if (memory.hasOwnProperty(key)) return memory[key];
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function save(key, value) {
    try {
      window.localStorage.setItem(key, value);
      delete memory[key];
    } catch (e) { memory[key] = value; }
  }
  function loadLevel() {
    var v = load(LEVEL_KEY);
    return LEVELS.indexOf(v) !== -1 ? v : 'A1';
  }
  function loadDone() {
    try {
      var list = JSON.parse(load(DONE_KEY));
      return Array.isArray(list) ? list : [];
    } catch (e) { return []; }
  }

  /* ---------- level and English support ---------- */
  var level = loadLevel();
  var override = null; // null | 'show' | 'hide', for this page view only

  // The level's own mode; anything unexpected from englishSupport() counts as 'show'.
  function ownMode() {
    var mode = englishSupport(level);
    return mode === 'tap' || mode === 'hide' ? mode : 'show';
  }

  function englishMode() {
    return override || ownMode();
  }

  function setRevealed(btn, on) {
    var li = btn.closest('li');
    if (!li) return;
    li.classList.toggle('is-revealed', on);
    btn.setAttribute('aria-expanded', String(on));
    var de = $('.de', li);
    btn.setAttribute('aria-label', (on ? 'Englisch ausblenden · Hide English' : 'Englisch zeigen · Show English') +
      (de ? ': ' + de.textContent : ''));
  }

  function applyEnglish() {
    var mode = englishMode();
    $$('.conv').forEach(function (conv) {
      conv.setAttribute('data-english', mode);
      $$('li.is-revealed', conv).forEach(function (li) { li.classList.remove('is-revealed'); });
      $$('[data-action="reveal"]', conv).forEach(function (btn) {
        btn.hidden = mode !== 'tap';
        setRevealed(btn, false);
      });
    });
    var toggle = document.getElementById('english-toggle');
    if (!toggle) return;
    var shown = mode === 'show';
    toggle.textContent = shown ? 'Englisch ausblenden · Hide English' : 'Englisch zeigen · Show English';
    toggle.setAttribute('aria-pressed', String(shown));
  }

  function showLevel() {
    $$('.level-btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-level') === level));
    });
    $$('.conv').forEach(function (conv) { conv.hidden = conv.getAttribute('data-level') !== level; });
  }

  function changeLevel(next) {
    if (next === level) return;
    stopSpeaking();
    level = next;
    override = null;
    showLevel();
    applyEnglish();
  }

  function chooseLevel(next) {
    save(LEVEL_KEY, next);
    changeLevel(next);
  }

  document.addEventListener('keydown', function (ev) {
    if (ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    var picker = ev.target && ev.target.closest ? ev.target.closest('.level-picker') : null;
    if (!picker) return;
    var from = ev.target.closest('.level-btn'); // step from the focused button, which Tab may have moved
    var i = LEVELS.indexOf(from ? from.getAttribute('data-level') : level);
    if (ev.key === 'ArrowRight') i = Math.min(LEVELS.length - 1, i + 1);
    else if (ev.key === 'ArrowLeft') i = Math.max(0, i - 1);
    else if (ev.key === 'Home') i = 0;
    else if (ev.key === 'End') i = LEVELS.length - 1;
    else return;
    ev.preventDefault();
    chooseLevel(LEVELS[i]);
    var btn = $('.level-btn[data-level="' + LEVELS[i] + '"]', picker);
    if (btn) btn.focus();
  });

  /* ---------- speech (same voice choice and warning as js/app.js) ---------- */
  var speech = {
    supported: 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window,
    voiceDe: null,
    voiceEn: null
  };
  var playToken = 0;
  var utterance = null; // kept referenced so the browser does not drop its events

  function findVoice(prefix) {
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

  function updateSpeechStatus() {
    var el = document.getElementById('speech-status');
    if (!el) return;
    el.classList.add('speech-status');
    if (!speech.supported) {
      el.classList.add('warn');
      el.innerHTML = '🔇 <span lang="de">Audio ist nicht verfügbar: Dieser Browser unterstützt keine Sprachausgabe. Sie können die deutschen Sätze und die englischen Übersetzungen trotzdem lesen.</span> ' +
        '<span class="en-label" lang="en">Audio is not available: this browser does not support speech playback. You can still read the German lines and English translations.</span>';
      return;
    }
    var parts = [];
    if (speech.voiceDe) parts.push('🔊 Deutsche Stimme · German voice: ' + speech.voiceDe.name + ' (' + speech.voiceDe.lang + ')');
    if (speech.voiceEn) parts.push('🔊 Englische Stimme · English voice: ' + speech.voiceEn.name + ' (' + speech.voiceEn.lang + ')');
    if (parts.length) {
      el.classList.remove('warn');
      el.textContent = parts.join(' · ');
      return;
    }
    el.classList.add('warn');
    el.innerHTML = '⚠️ <span lang="de">Keine passende Stimme auf diesem Gerät gefunden. ▶ versucht die Standardstimme. Sie können Stimmen in den Spracheinstellungen installieren (macOS: Systemeinstellungen → Bedienungshilfen → Gesprochene Inhalte).</span> ' +
      '<span class="en-label" lang="en">No matching voice found on this device. ▶ will try the default voice. You can install voices in your system’s speech settings (macOS: System Settings → Accessibility → Spoken Content).</span>';
  }

  function refreshVoices() {
    speech.voiceDe = findVoice('de');
    speech.voiceEn = findVoice('en');
    updateSpeechStatus();
  }

  var active = null; // the play button that currently works as a stop button, with its own markup

  function markButton(btn) {
    active = { btn: btn, html: btn.innerHTML, label: btn.getAttribute('aria-label') };
    btn.textContent = '■';
    btn.setAttribute('aria-label', 'Stopp · Stop');
  }

  function clearHighlights() {
    $$('.is-speaking').forEach(function (el) { el.classList.remove('is-speaking'); });
    if (!active) return;
    active.btn.innerHTML = active.html;
    if (active.label === null) active.btn.removeAttribute('aria-label');
    else active.btn.setAttribute('aria-label', active.label);
    active = null;
  }

  function stopSpeaking() {
    playToken++;
    if (speech.supported) {
      try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    }
    clearHighlights();
  }
  window.GG_stopSpeaking = stopSpeaking; // world.js stops the same playback, so the play button is reset too

  // items: [{ text, el, lang, btn? }]
  function speakSequence(items) {
    stopSpeaking();
    if (!speech.supported) { updateSpeechStatus(); return; }
    var token = playToken;
    var i = 0;
    function next() {
      if (token !== playToken) return;
      clearHighlights();
      if (i >= items.length) return;
      var item = items[i++];
      var en = item.lang === 'en';
      var voice = en ? speech.voiceEn : speech.voiceDe;
      var u = new window.SpeechSynthesisUtterance(item.text);
      u.lang = (voice && voice.lang) || (en ? 'en-GB' : 'de-DE');
      if (voice) u.voice = voice;
      u.rate = 0.9;
      // Events of a cancelled utterance arrive late, so each one checks the token.
      u.onend = function () {
        if (token !== playToken) return;
        clearHighlights();
        setTimeout(next, 250);
      };
      u.onerror = function () {
        if (token === playToken) clearHighlights();
      };
      item.el.classList.add('is-speaking');
      if (item.btn) markButton(item.btn);
      utterance = u;
      window.speechSynthesis.speak(u);
    }
    next();
  }

  // The German text of a dialogue line or vocabulary item.
  function germanItem(li, btn) {
    var de = li && $('.de', li);
    return de ? [{ text: de.textContent, el: li, lang: 'de', btn: btn }] : [];
  }

  if (speech.supported) {
    refreshVoices();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
    } else {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  } else {
    updateSpeechStatus();
  }
  window.addEventListener('pagehide', stopSpeaking);

  /* ---------- progress ---------- */
  function bilingual(de, en) {
    return '<span lang="de">' + de + '</span> <span class="en-label" lang="en">· ' + en + '</span>';
  }

  // The start card is written for the first city of the route; its own markup is kept for "nothing done yet".
  var startCard = document.getElementById('start-card');
  var startHtml = startCard && startCard.innerHTML;

  // Like bilingual(), for text that comes from the page's data.
  function fill(el, de, en) {
    el.innerHTML = bilingual('', '');
    el.firstChild.textContent = de;
    el.lastChild.textContent = '· ' + en;
  }

  // The city cards are in route order and carry what the start card needs.
  function showStart(done) {
    var cards = $$('li.city-card');
    if (!startCard || !cards.length) return;
    var open = cards.filter(function (li) { return done.indexOf(li.getAttribute('data-place')) === -1; });
    startCard.innerHTML = startHtml;
    startCard.classList.toggle('is-done', !open.length); // the stylesheet adds the tick
    if (open.length === cards.length) return;
    var card = open[0] || cards[0];
    var name = $('h3 [lang=de]', card).textContent;
    var en = $('h3 .en-label', card);
    var nameEn = en ? en.textContent.slice(2) : name;
    var photo = $('img', startCard);
    var from = $('img', card);
    if (photo && from) {
      ['srcset', 'src', 'width', 'height'].forEach(function (attr) {
        if (from.hasAttribute(attr)) photo.setAttribute(attr, from.getAttribute(attr));
        else photo.removeAttribute(attr);
      });
      photo.alt = name;
    }
    if (photo) photo.hidden = !from;
    startCard.setAttribute('aria-label', name + ' · ' + nameEn);
    $('.hook', startCard).textContent = card.getAttribute('data-hook-de');
    $('.hook-en', startCard).textContent = card.getAttribute('data-hook-en');
    var link = $('.start-link', startCard);
    link.setAttribute('href', $('a', card).getAttribute('href'));
    if (open.length) {
      fill($('.start-status', startCard), 'Weiter mit ' + name, 'Continue with ' + nameEn);
      link.innerHTML = bilingual('Weiter', 'Continue');
    } else {
      fill($('.start-status', startCard), 'Alle Städte fertig!', 'All cities done!');
      link.innerHTML = bilingual('Noch einmal besuchen', 'Visit again');
    }
  }

  function showProgress() {
    var done = loadDone();
    var body = document.body;
    var btn = document.getElementById('done-btn');
    if (btn) {
      var on = done.indexOf(body.getAttribute('data-place')) !== -1;
      btn.setAttribute('aria-pressed', String(on));
      btn.innerHTML = (on ? '✓ ' : '') + bilingual('Fertig', 'Done');
    }
    if (body.getAttribute('data-page') !== 'home') return;
    $$('[data-place]', body).forEach(function (el) {
      el.classList.toggle('is-done', done.indexOf(el.getAttribute('data-place')) !== -1);
    });
    showStart(done);
  }

  function toggleDone() {
    var slug = document.body.getAttribute('data-place');
    if (!slug) return;
    var list = loadDone();
    var next = list.filter(function (s) { return s !== slug; });
    if (next.length === list.length) next.push(slug);
    save(DONE_KEY, JSON.stringify(next));
    showProgress();
  }

  /* ---------- famous people filter ---------- */
  var filterEmpty = null;
  var filterBar = $('#topic-famous .field-filter');
  if (filterBar) {
    filterEmpty = document.createElement('p');
    filterEmpty.className = 'filter-empty';
    filterEmpty.setAttribute('role', 'status');
    filterEmpty.hidden = true;
    filterBar.parentNode.insertBefore(filterEmpty, filterBar.nextSibling);
  }

  function filterPeople(field) {
    var all = field === 'all';
    $$('[data-action="field"]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-field') === field));
    });
    $$('.person').forEach(function (p) {
      var fields = (p.getAttribute('data-fields') || '').split(/\s+/);
      p.hidden = !all && fields.indexOf(field) === -1;
    });
    $$('.span').forEach(function (span) {
      span.hidden = !all && !$$('.person', span).some(function (p) { return !p.hidden; });
    });
    // The span notes count people of every field, so they only hold unfiltered.
    $$('.span-note').forEach(function (note) { note.hidden = !all; });
    if (!filterEmpty) return;
    filterEmpty.hidden = all || $$('.person').some(function (p) { return !p.hidden; });
    filterEmpty.innerHTML = filterEmpty.hidden ? '' : bilingual('Keine Personen in diesem Gebiet.', 'No people in this field.');
  }

  /* ---------- clicks ---------- */
  document.addEventListener('click', function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest('button') : null;
    if (!btn) return;
    if (btn.classList.contains('level-btn')) {
      var chosen = btn.getAttribute('data-level');
      if (LEVELS.indexOf(chosen) !== -1) chooseLevel(chosen);
      return;
    }
    if (active && active.btn === btn) { stopSpeaking(); return; }
    switch (btn.getAttribute('data-action')) {
      case 'play-all':
        var conv = btn.closest('.conv');
        if (conv) speakSequence($$('li.line', conv).reduce(function (all, li) { return all.concat(germanItem(li)); }, []));
        break;
      case 'play-line':
        speakSequence(germanItem(btn.closest('li.line'), btn));
        break;
      case 'play-word':
        speakSequence(germanItem(btn.closest('li.vocab-item'), btn));
        break;
      case 'play-text':
        var block = btn.closest('.speakable');
        var text = block && $('.speak-text', block);
        if (text) speakSequence([{ text: text.textContent, el: block, lang: text.getAttribute('lang'), btn: btn }]);
        break;
      case 'stop':
        stopSpeaking();
        break;
      case 'reveal':
        var li = btn.closest('li');
        if (li) setRevealed(btn, !li.classList.contains('is-revealed'));
        break;
      case 'english-toggle':
        if (englishMode() !== 'show') override = 'show';
        else override = ownMode() === 'show' ? 'hide' : null;
        applyEnglish();
        break;
      case 'done':
        toggleDone();
        break;
      case 'field':
        filterPeople(btn.getAttribute('data-field'));
        break;
    }
  });

  /* ---------- #topic-x opens that topic ---------- */
  function openTopic() {
    var id = window.location.hash.slice(1);
    try { id = decodeURIComponent(id); } catch (e) { return; }
    var el = id.indexOf('topic-') === 0 && document.getElementById(id);
    if (el) el.open = true;
  }
  window.addEventListener('hashchange', openTopic);

  showLevel();
  applyEnglish();
  showProgress();
  openTopic();
  // Back may restore the page from cache: pick up what changed on the other page.
  window.addEventListener('pageshow', function () {
    changeLevel(loadLevel());
    showProgress();
  });
})();
