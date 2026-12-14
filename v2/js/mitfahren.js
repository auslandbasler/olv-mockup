/* =====================================================================
   mitfahren.js – Demo der Mitfahrbörse (Variante B)
   Alle Daten sind Beispiele. Eigene Fahrten und Anfragen bleiben im
   localStorage deines Browsers. Es wird nichts gesendet.
   ===================================================================== */
(function () {
  'use strict';

  var SPEICHER = 'olv-mitfahren-b-demo';

  /* Anlässe: echte Termine nur beim Hallentraining. Rest = Beispiel/Platzhalter. */
  var anlaesse = [
    { id: 'halle', datum: 'Mi, 16.12.2026', titel: 'Mittwochstraining (Halle)', ort: 'Gymnasium Liestal · 18:00–20:00' },
    { id: 'wald', datum: 'Sommerhalbjahr, jeden Mi', titel: 'Mittwochstraining im Wald', ort: 'Wälder im Baselbiet · ab Liestal · 18:00–20:00' },
    { id: 'einzel', datum: '[Datum folgt]', titel: 'Baselbieter Einzel-OL', ort: '[Ort folgt]' },
    { id: 'sprint', datum: '[Datum folgt]', titel: 'EGK Sprint Cup', ort: '[Ort folgt]' },
    { id: 'billygoat', datum: '[Datum folgt]', titel: 'Swiss Billygoat Run', ort: 'Baselbiet' },
    { id: 'staffel', datum: '[Datum folgt]', titel: '5er Staffel', ort: '[Ort folgt]' }
  ];

  /* Beispiel-Fahrten (Namen erfunden, nur für die Demo) */
  var beispiele = {
    halle: [
      { id: 'h1', vorname: 'Anna', initial: 'B', ort: 'Bahnhof Sissach', zeit: '17:20', frei: 3, total: 4, rueck: true },
      { id: 'h2', vorname: 'Beat', initial: 'K', ort: 'Bahnhof Gelterkinden', zeit: '17:10', frei: 1, total: 3, rueck: true }
    ],
    wald: [
      { id: 'w1', vorname: 'Lena', initial: 'M', ort: 'Bahnhof Liestal', zeit: '17:30', frei: 2, total: 4, rueck: true }
    ],
    einzel: [
      { id: 'e1', vorname: 'Noah', initial: 'S', ort: 'Bahnhof Liestal', zeit: '08:00', frei: 3, total: 4, rueck: true },
      { id: 'e2', vorname: 'Mia', initial: 'R', ort: 'Basel SBB', zeit: '07:40', frei: 2, total: 4, rueck: false }
    ],
    sprint: [
      { id: 's1', vorname: 'Beat', initial: 'K', ort: 'Bahnhof Muttenz', zeit: '16:15', frei: 2, total: 3, rueck: true }
    ],
    billygoat: [],
    staffel: [
      { id: 'st1', vorname: 'Lena', initial: 'M', ort: 'Bahnhof Liestal', zeit: '07:00', frei: 3, total: 4, rueck: true }
    ]
  };

  var zustand = { modus: 'suche', anlass: 'halle', angeboten: [], angefragt: {} };
  try {
    var gespeichert = JSON.parse(localStorage.getItem(SPEICHER) || 'null');
    if (gespeichert) {
      zustand.angeboten = gespeichert.angeboten || [];
      zustand.angefragt = gespeichert.angefragt || {};
    }
  } catch (e) { /* ohne Speicher weiter */ }

  function speichern() {
    try { localStorage.setItem(SPEICHER, JSON.stringify({ angeboten: zustand.angeboten, angefragt: zustand.angefragt })); } catch (e) { /* egal */ }
  }

  function $(id) { return document.getElementById(id); }
  function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
  function icon(name) { return '<svg class="icon" aria-hidden="true"><use href="img/icons.svg#' + name + '"/></svg>'; }
  function aktuellerAnlass() { return anlaesse.filter(function (a) { return a.id === zustand.anlass; })[0]; }
  function fahrtenFuer(id) { return (beispiele[id] || []).concat(zustand.angeboten.filter(function (f) { return f.anlass === id; })); }

  /* Anlass-Auswahl ----------------------------------------------------- */
  function zeichneAnlaesse() {
    $('anlass-liste').innerHTML = anlaesse.map(function (a) {
      return '<li><button class="anlass" type="button" data-anlass="' + a.id + '" aria-pressed="' + (a.id === zustand.anlass) + '">' +
        '<span class="anlass-datum">' + esc(a.datum) + '</span>' +
        '<span class="anlass-titel">' + esc(a.titel) + '</span>' +
        '<span class="anlass-ort">' + esc(a.ort) + '</span></button></li>';
    }).join('');
  }

  /* Fahrten ------------------------------------------------------------- */
  function zeichneFahrten() {
    var a = aktuellerAnlass();
    var liste = fahrtenFuer(a.id);
    $('suche-titel').textContent = 'Fahrten: ' + a.titel;
    $('suche-meta').textContent = a.datum + ' · ' + a.ort + ' · ' + (liste.length === 1 ? '1 Fahrt' : liste.length + ' Fahrten');
    $('leer').hidden = liste.length > 0;
    $('fahrten-liste').hidden = liste.length === 0;
    $('fahrten-liste').innerHTML = liste.map(fahrtHtml).join('');
  }

  function fahrtHtml(f) {
    var name = f.vorname + ' ' + f.initial + '.';
    var punkte = '';
    for (var i = 0; i < f.total; i++) punkte += '<span class="punkt' + (i < f.frei ? ' punkt--frei' : '') + '"></span>';
    var platzText = f.frei + ' von ' + f.total + (f.total === 1 ? ' Platz' : ' Plätzen') + ' frei';
    var meine = !!f.eigene;
    var aktion;
    if (meine) {
      aktion = '<button class="knopf knopf--ruhig knopf--eckig" type="button" data-zurueckziehen="' + f.id + '" aria-label="Deine Fahrt ab ' + esc(f.ort) + ' um ' + esc(f.zeit) + ' Uhr zurückziehen">Fahrt zurückziehen</button>';
    } else if (zustand.angefragt[f.id]) {
      aktion = '<div class="fahrt-gefragt"><p>' + icon('haken') + '<span>Angefragt – ' + esc(f.vorname) + ' meldet sich bei dir</span></p>' +
        '<button class="knopf knopf--umriss knopf--eckig" type="button" data-rueckgaengig="' + f.id + '" aria-label="Anfrage an ' + esc(name) + ' rückgängig machen">Rückgängig</button></div>';
    } else {
      aktion = '<button class="knopf knopf--primaer knopf--eckig" type="button" data-anfragen="' + f.id + '" aria-label="Platz anfragen bei ' + esc(name) + ', Abfahrt ' + esc(f.ort) + ' um ' + esc(f.zeit) + ' Uhr">Platz anfragen</button>';
    }
    return '<li class="fahrt' + (meine ? ' fahrt--meine' : '') + '" data-fahrt="' + f.id + '">' +
      '<div><div class="fahrt-person"><span class="initiale" aria-hidden="true">' + esc(f.vorname.charAt(0).toUpperCase()) + '</span>' +
      '<div><p class="fahrt-name">' + esc(name) + '</p><p class="leise">Fährt mit eigenem Auto</p></div></div>' +
      '<ul class="fahrt-meta"><li>' + icon('ort') + '<span>' + esc(f.ort) + '</span></li>' +
      '<li>' + icon('uhr') + '<span>Abfahrt ' + esc(f.zeit) + ' Uhr</span></li></ul></div>' +
      '<div class="fahrt-plaetze"><span class="punkte" aria-hidden="true">' + punkte + '</span><span>' + platzText + '</span>' +
      '<div class="badges">' + (f.rueck ? '<span class="badge badge--navy">Mit Rückfahrt</span>' : '<span class="badge badge--grau">Nur Hinfahrt</span>') +
      (meine ? '<span class="badge">Deine Fahrt</span>' : '<span class="badge badge--beispiel">Beispiel</span>') + '</div></div>' +
      '<div class="fahrt-aktion">' + aktion + '</div></li>';
  }

  function fokusAufFahrt(id, attr) {
    var el = document.querySelector('[' + attr + '="' + id + '"]');
    if (el) el.focus();
  }

  $('fahrten-liste').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    var id, f;
    if (b.hasAttribute('data-anfragen')) {
      id = b.getAttribute('data-anfragen');
      f = fahrtenFuer(zustand.anlass).filter(function (x) { return x.id === id; })[0];
      zustand.angefragt[id] = true; speichern(); zeichneFahrten();
      fokusAufFahrt(id, 'data-rueckgaengig');
      ansage('Angefragt. ' + f.vorname + ' meldet sich bei dir.');
    } else if (b.hasAttribute('data-rueckgaengig')) {
      id = b.getAttribute('data-rueckgaengig');
      delete zustand.angefragt[id]; speichern(); zeichneFahrten();
      fokusAufFahrt(id, 'data-anfragen');
      ansage('Anfrage zurückgezogen.');
    } else if (b.hasAttribute('data-zurueckziehen')) {
      id = b.getAttribute('data-zurueckziehen');
      zustand.angeboten = zustand.angeboten.filter(function (x) { return x.id !== id; });
      speichern(); zeichneFahrten();
      $('suche-titel').focus();
      ansage('Deine Fahrt wurde zurückgezogen.');
    }
  });

  /* Dauerhafte Statusbox ------------------------------------------------ */
  function meldung(html) { $('meldung').innerHTML = html; }
  function ansage(text) { $('ansage').textContent = text; }

  /* Modus ---------------------------------------------------------------- */
  function setzeModus(modus, fokus) {
    zustand.modus = modus;
    var suche = modus === 'suche';
    $('modus-suche').setAttribute('aria-pressed', suche);
    $('modus-biete').setAttribute('aria-pressed', !suche);
    $('ansicht-suche').hidden = !suche;
    $('ansicht-biete').hidden = suche;
    $('p2-kicker').textContent = suche ? 'Fahrten' : 'Fahrt anbieten';
    meldung('');
    zeichneAnbieten();
    if (fokus) (suche ? $('suche-titel') : $('f-vorname')).focus();
  }

  function zeichneAnbieten() {
    var a = aktuellerAnlass();
    $('biete-titel').textContent = 'Fahrt anbieten: ' + a.titel;
    $('biete-meta').textContent = a.datum + ' · ' + a.ort;
  }

  $('modus-suche').addEventListener('click', function () { setzeModus('suche', false); ansage('Ansicht: Mitfahrt suchen.'); });
  $('modus-biete').addEventListener('click', function () { setzeModus('biete', false); ansage('Ansicht: Plätze anbieten.'); });
  $('zum-anbieten').addEventListener('click', function () { setzeModus('biete', true); $('ansicht-biete').scrollIntoView({ block: 'start' }); });

  $('anlass-liste').addEventListener('click', function (e) {
    var b = e.target.closest('[data-anlass]');
    if (!b) return;
    zustand.anlass = b.getAttribute('data-anlass');
    meldung('');
    zeichneAnlaesse(); zeichneFahrten(); zeichneAnbieten();
    var neu = document.querySelector('[data-anlass="' + zustand.anlass + '"]');
    if (neu) neu.focus();
    var n = fahrtenFuer(zustand.anlass).length;
    ansage('Fahrten für ' + aktuellerAnlass().titel + ': ' + (n === 1 ? '1 Fahrt' : n + ' Fahrten') + '.');
  });

  /* Formular „Fahrt anbieten“ --------------------------------------------- */
  var form = $('fahrt-formular');
  var pruefungen = [
    { id: 'f-vorname', text: 'Bitte gib deinen Vornamen an.', ok: function (el) { return el.value.trim().length > 0; } },
    { id: 'f-initial', text: 'Bitte gib einen Buchstaben als Initial an.', ok: function (el) { return /^[A-Za-zÀ-ÿ]$/.test(el.value.trim()); } },
    { id: 'f-ort', text: 'Bitte wähle einen Abfahrtsort.', ok: function (el) { return el.value !== ''; } },
    { id: 'f-zeit', text: 'Bitte gib die Abfahrtszeit an.', ok: function (el) { return el.value !== ''; } },
    { id: 'f-plaetze', text: 'Bitte wähle die Zahl der freien Plätze.', ok: function (el) { return el.value !== ''; } },
    { id: 'f-zustimmung', text: 'Bitte stimme zu, dass dein Name angezeigt wird.', ok: function (el) { return el.checked; } }
  ];

  function feldPruefen(p) {
    var el = $(p.id), fehler = $(p.id + '-fehler'), gut = p.ok(el);
    var feld = el.closest('.feld');
    el.setAttribute('aria-invalid', gut ? 'false' : 'true');
    if (feld) feld.classList.toggle('feld--fehler', !gut);
    fehler.hidden = gut;
    fehler.querySelector('span').textContent = gut ? '' : p.text;
    return gut;
  }

  pruefungen.forEach(function (p) {
    var el = $(p.id);
    el.addEventListener('blur', function () { if (el.getAttribute('aria-invalid') === 'true') feldPruefen(p); });
    el.addEventListener(el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input', function () {
      if (el.getAttribute('aria-invalid') === 'true') feldPruefen(p);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var falsch = pruefungen.filter(function (p) { return !feldPruefen(p); });
    if (falsch.length) {
      meldung('<div class="hinweis"><svg class="icon" aria-hidden="true"><use href="img/icons.svg#warnung"/></svg><div><p class="hinweis-titel">Noch nicht fertig</p><p>' +
        (falsch.length === 1 ? 'Ein Feld braucht noch eine Angabe.' : falsch.length + ' Felder brauchen noch eine Angabe.') + '</p></div></div>');
      $(falsch[0].id).focus();
      return;
    }
    var plaetze = parseInt($('f-plaetze').value, 10);
    var f = {
      id: 'eigen-' + Date.now(), anlass: zustand.anlass, eigene: true,
      vorname: $('f-vorname').value.trim(), initial: $('f-initial').value.trim().toUpperCase(),
      ort: $('f-ort').value, zeit: $('f-zeit').value, frei: plaetze, total: plaetze,
      rueck: form.elements.rueck.value === 'ja'
    };
    zustand.angeboten.push(f);
    speichern();
    zeichneFahrten();
    var a = aktuellerAnlass();
    meldung('<div class="hinweis hinweis--erfolg"><svg class="icon" aria-hidden="true"><use href="img/icons.svg#haken"/></svg><div>' +
      '<p class="hinweis-titel">Fahrt veröffentlicht</p>' +
      '<p>Deine Fahrt ab ' + esc(f.ort) + ' um ' + esc(f.zeit) + ' Uhr mit ' + plaetze + (plaetze === 1 ? ' freiem Platz' : ' freien Plätzen') +
      ' zu «' + esc(a.titel) + '» ist sichtbar. Demo: Es wurde nichts gesendet.</p>' +
      '<div class="knopf-reihe mt-a4"><button class="knopf knopf--primaer knopf--eckig" type="button" data-aktion="ansehen">Fahrten ansehen</button>' +
      '<button class="knopf knopf--umriss knopf--eckig" type="button" data-aktion="weitere">Weitere Fahrt erfassen</button></div></div></div>');
    form.reset();
    pruefungen.forEach(function (p) { $(p.id).removeAttribute('aria-invalid'); var fe = $(p.id).closest('.feld'); if (fe) fe.classList.remove('feld--fehler'); $(p.id + '-fehler').hidden = true; });
    $('meldung').querySelector('.hinweis-titel').scrollIntoView({ block: 'center' });
  });

  $('meldung').addEventListener('click', function (e) {
    var b = e.target.closest('[data-aktion]');
    if (!b) return;
    if (b.getAttribute('data-aktion') === 'ansehen') { setzeModus('suche', true); }
    else { meldung(''); $('f-vorname').focus(); }
  });

  zeichneAnlaesse();
  zeichneFahrten();
  zeichneAnbieten();
})();
