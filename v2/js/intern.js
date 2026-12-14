/* =====================================================================
   intern.js – Demo des internen Redaktionsbereichs (Variante B)
   Alles läuft nur im Browser. Nichts wird gesendet.
   Ablauf: Anmelden → Übersicht → Beitrag in 3 Schritten
   ===================================================================== */
(function () {
  'use strict';

  var SS = String.fromCharCode(223); // scharfes S, als Code geschrieben - wird in der Aufbereitung zu ss
  var SPEICHER = 'olv-b-intern-beitraege';
  var FOTOS = 'img/foto/';

  /* Echte Fotos mit Alt-Texten aus img/foto/FOTOS.md. Masse = echte Pixel. */
  var BILDER = [
    { datei: 'sprint-stadt.webp', name: 'Sprint in der Stadt', b: 1500, h: 1125, alt: 'Läufer im blauen OLV-Dress sprintet mit Karte über einen Platz in der Stadt' },
    { datei: 'sprint-wm-2024.webp', name: 'Sprint-WM 2024', b: 1362, h: 2048, alt: 'Läufer im Schweizer Dress sprintet mit Karte durch eine Altstadt (Sprint-WM 2024)' },
    { datei: 'laeuferin-karte-wald.webp', name: 'Läuferin mit Karte', b: 1500, h: 844, alt: 'Junge Läuferin im OLV-Dress liest im Wald ihre Karte' },
    { datei: 'kind-am-posten.webp', name: 'Kind am Posten', b: 1500, h: 844, alt: 'Junge Läuferin stempelt an einem orange-weissen Posten' },
    { datei: 'posten-stempeln-wald.webp', name: 'Posten im Wald', b: 1000, h: 1333, alt: 'Läufer stempelt mit dem Zeitmess-Chip am Posten im Wald' },
    { datei: 'posten-winterwald.webp', name: 'Posten im Winterwald', b: 1240, h: 827, alt: 'Läufer erreicht einen Posten im verschneiten Wald' },
    { datei: 'billygoat-schnee.webp', name: 'Billygoat Run', b: 1240, h: 559, alt: 'Läuferinnen und Läufer starten im verschneiten Wald zum Swiss Billygoat Run' },
    { datei: 'massenstart-wiese.webp', name: 'Massenstart', b: 1500, h: 844, alt: 'Massenstart vieler Läuferinnen und Läufer auf einer Wiese am Waldrand' },
    { datei: 'wettkampfzentrum.webp', name: 'Wettkampfzentrum', b: 1500, h: 844, alt: 'Wettkampfzentrum mit Zelten auf einer Wiese, Berge im Hintergrund' },
    { datei: 'stadion-grossanlass.webp', name: 'Grossanlass im Stadion', b: 1000, h: 750, alt: 'Hunderte OL-Läuferinnen und -Läufer in einem Stadion bei einem Grossanlass' },
    { datei: 'zieleinlauf-laeuferinnen.webp', name: 'Zieleinlauf', b: 1500, h: 1000, alt: 'Zwei Läuferinnen mit Karte laufen nebeneinander ins Ziel' },
    { datei: 'siegerehrung-jugend.webp', name: 'Siegerehrung Jugend', b: 1000, h: 667, alt: 'Junge Athletinnen und Athleten mit Medaillen und Blumen bei der Siegerehrung' },
    { datei: 'podest-sprintstaffel-sm.webp', name: 'Podest Sprintstaffel', b: 1500, h: 1125, alt: 'Teams auf dem Podest an der Sprintstaffel-Schweizermeisterschaft in Zug' },
    { datei: 'kids-staffel-team.webp', name: 'Kids-Staffel', b: 1500, h: 847, alt: 'Kinder und Jugendliche im OLV-Dress mit Medaillen vor dem Vereinszelt' },
    { datei: 'team-wettkampfgelaende.webp', name: 'Team im Gelände', b: 1000, h: 750, alt: 'OLV-Team bereitet sich zwischen Zelten im Wettkampfgelände vor' },
    { datei: 'baumpflanzung.webp', name: 'Baumpflanzung', b: 1000, h: 1333, alt: 'Vereinsmitglieder pflanzen im Abendlicht einen Baum am Wasser' },
    { datei: 'waldweg.webp', name: 'Waldweg', b: 768, h: 1024, alt: 'Lichter Waldweg im Sommer' }
  ];

  var SAMPLE = [
    'Hallo zusammen,',
    '',
    'hier die Resultate vom Nachwuchs-OL am 08.12.2026 in Muttenz. Es war ein sehr gro' + SS + 'er Anlass mit fast 40 Kindern und Jugendlichen, und alle haben trotz Regen und teilweise recht langen Bahnen super gekämpft, wir sind wirklich sehr stolz auf euch alle!!',
    '',
    '',
    'Kategorie Kids:',
    '1. Lea 24:12',
    '2. Jonas 27:40',
    '3. Mia 31:05',
    '',
    'Ein gro' + SS + 'es Dankeschön an alle Helferinnen und Helfer beim Posten und im Ziel – ohne euch geht es nicht. Die nächsten Trainings sind wieder am Mittwoch in der Halle.',
    '',
    'Liebe Grüsse',
    'Sandra'
  ].join('\n');

  var MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

  var $ = function (id) { return document.getElementById(id); };

  /* ---------- kleine Helfer ---------- */
  function el(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function icon(name) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('aria-hidden', 'true');
    var use = document.createElementNS(ns, 'use');
    use.setAttribute('href', 'img/icons.svg#' + name);
    svg.appendChild(use);
    return svg;
  }
  function fokus(e) {
    if (!e) return;
    e.setAttribute('tabindex', '-1');
    e.focus();
  }
  function ohneSS(t) { return t.split(SS).join('ss'); }
  function grossAnfang(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function kuerzen(t, max) {
    if (t.length <= max) return t;
    var s = t.slice(0, max - 1);
    var l = s.lastIndexOf(' ');
    if (l > max * 0.5) s = s.slice(0, l);
    return s.replace(/[\s,;:.\-–]+$/, '') + '…';
  }
  function saetze(t) {
    return t.replace(/([.!?])[ ]+/g, '$1\u0001').split('\u0001');
  }
  function datumAnzeige(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    return m ? m[3] + '.' + m[2] + '.' + m[1] : '';
  }
  function datumLang(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    return m ? (+m[3]) + '. ' + MONATE[+m[2] - 1] + ' ' + m[1] : '';
  }
  function heuteIso() {
    var d = new Date();
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function bildInfo(datei) { return BILDER.filter(function (b) { return b.datei === datei; })[0]; }

  /* ---------- Speicher (localStorage, mit Rückfall) ---------- */
  var speicherRam = [];
  function ladeEintraege() {
    try {
      var roh = window.localStorage.getItem(SPEICHER);
      if (roh) return JSON.parse(roh);
    } catch (e) { return speicherRam.length ? speicherRam : null; }
    return speicherRam.length ? speicherRam : null;
  }
  function speichereEintrag(eintrag) {
    var liste = ladeEintraege() || [];
    liste.unshift(eintrag);
    liste = liste.slice(0, 20);
    speicherRam = liste;
    try { window.localStorage.setItem(SPEICHER, JSON.stringify(liste)); } catch (e) { /* läuft auch ohne Speicher */ }
  }
  var BEISPIELE = [
    { titel: 'Elite-Training: Neue Zeiten ab Januar', datum: '2026-12-02', art: 'News', modus: 'sofort', beispiel: true },
    { titel: 'Hallentraining vom 9. Dezember fällt aus', datum: '2026-12-07', art: 'Trainingsausfall', modus: 'sofort', beispiel: true }
  ];
  function zeigeListe() {
    var ul = $('liste-beitraege');
    ul.textContent = '';
    (ladeEintraege() || BEISPIELE).slice(0, 6).forEach(function (e) {
      var li = el('li');
      var links = el('div');
      links.appendChild(el('div', 'i-liste-titel', e.titel));
      links.appendChild(el('div', 'i-liste-meta', (datumAnzeige(e.datum) || 'ohne Datum') + ' · ' + e.art));
      li.appendChild(links);
      var badges = el('div', 'badges');
      if (e.beispiel) badges.appendChild(el('span', 'badge badge--beispiel', 'Beispiel'));
      badges.appendChild(el('span', 'badge ' + (e.modus === 'freigabe' ? 'badge--navy' : 'badge--grau'),
        e.modus === 'freigabe' ? 'Zur Freigabe' : 'Veröffentlicht'));
      li.appendChild(badges);
      ul.appendChild(li);
    });
  }

  /* ---------- Ansichten umschalten ---------- */
  var ANSICHTEN = { login: 'ansicht-login', uebersicht: 'ansicht-uebersicht', beitrag: 'ansicht-beitrag' };
  var HAUPT = { login: 'h-login', uebersicht: 'h-uebersicht', beitrag: 'h-beitrag' };
  var angemeldet = false;
  var vorname = '';

  function kopfAktualisieren() {
    $('kopf-name').hidden = !angemeldet;
    $('btn-abmelden').hidden = !angemeldet;
    $('kopf-name').textContent = angemeldet ? 'Hallo ' + vorname : '';
  }
  function zeige(name, fokusId) {
    Object.keys(ANSICHTEN).forEach(function (k) { $(ANSICHTEN[k]).hidden = (k !== name); });
    kopfAktualisieren();
    window.scrollTo(0, 0);
    fokus($(fokusId || HAUPT[name]));
  }

  /* ---------- Anmelden ---------- */
  function fehlerZeigen(feldId, fehlerId, text) {
    var f = $(fehlerId);
    f.querySelector('span').textContent = text || '';
    f.hidden = !text;
    var feld = $(feldId).closest('.feld');
    if (feld) feld.classList.toggle('feld--fehler', !!text);
    if (text) $(feldId).setAttribute('aria-invalid', 'true'); else $(feldId).removeAttribute('aria-invalid');
  }
  function vornameAus(mail) {
    var teil = mail.split('@')[0].split(/[._\-+]/)[0] || 'du';
    return grossAnfang(teil);
  }
  $('form-login').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var mail = $('login-mail').value.trim();
    var pw = $('login-pw').value;
    var mailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail);
    fehlerZeigen('login-mail', 'login-fehler-mail', mailOk ? '' : 'Bitte gib deine E-Mail-Adresse ein, zum Beispiel sandra@olv-baselland.ch.');
    fehlerZeigen('login-pw', 'login-fehler-pw', pw ? '' : 'Bitte gib ein Passwort ein. In der Demo geht jedes.');
    if (!mailOk) { $('login-mail').focus(); return; }
    if (!pw) { $('login-pw').focus(); return; }
    angemeldet = true;
    vorname = vornameAus(mail);
    $('login-pw').value = '';
    zeigeListe();
    zeige('uebersicht');
  });
  $('btn-abmelden').addEventListener('click', function () {
    angemeldet = false;
    vorname = '';
    clearTimeout(timer);
    zeige('login');
  });

  /* ---------- Übersicht ---------- */
  $('btn-neuer-beitrag').addEventListener('click', neuerBeitrag);
  $('btn-zur-uebersicht-1').addEventListener('click', zurUebersicht);
  $('btn-zur-uebersicht-3').addEventListener('click', zurUebersicht);
  $('btn-noch-einer').addEventListener('click', neuerBeitrag);
  function zurUebersicht() { clearTimeout(timer); statusSetzen(''); zeigeListe(); zeige('uebersicht', 'h-zuletzt'); }

  /* ---------- Schritte (Postenlinie) ---------- */
  function statusSetzen(text, laedt) {
    var s = $('lade-status');
    s.textContent = text || '';
    s.classList.toggle('i-lade--laedt', !!laedt);
  }
  function schritt(n, fokusId) {
    [1, 2, 3].forEach(function (i) {
      $('schritt-' + i).hidden = (i !== n);
      var li = $('schritt-nr-' + i);
      if (i === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
      li.classList.toggle('erledigt', i < n);
      var marke = li.querySelector('.i-marke');
      if (i < 3) marke.textContent = i < n ? '✓' : String(i);
    });
    window.scrollTo(0, 0);
    fokus($(fokusId || 'h-schritt-' + n));
  }

  function neuerBeitrag() {
    clearTimeout(timer);
    statusSetzen('');
    $('rohtext').value = '';
    fehlerZeigen('rohtext', 'rohtext-fehler', '');
    $('editor').hidden = true;
    $('lade-aktionen').hidden = true;
    $('veroeffentlichen-form').hidden = false;
    $('erfolg-box').hidden = true;
    $('erfolg-titel').textContent = '';
    $('erfolg-text').textContent = '';
    document.querySelector('input[name="art"][value="News"]').checked = true;
    document.querySelector('input[name="modus"][value="sofort"]').checked = true;
    Object.keys(ANSICHTEN).forEach(function (k) { $(ANSICHTEN[k]).hidden = (k !== 'beitrag'); });
    kopfAktualisieren();
    schritt(1, 'h-schritt-1');
  }

  /* ---------- Schritt 1: Beispieltext und Aufbereiten ---------- */
  $('btn-beispiel').addEventListener('click', function () {
    $('rohtext').value = SAMPLE;
    document.querySelector('input[name="art"][value="Resultate"]').checked = true;
    fehlerZeigen('rohtext', 'rohtext-fehler', '');
    $('rohtext').focus();
  });

  var timer = null;
  $('btn-aufbereiten').addEventListener('click', function () {
    var roh = $('rohtext').value.trim();
    if (!roh) {
      fehlerZeigen('rohtext', 'rohtext-fehler', 'Bitte füge zuerst einen Text ein. Du kannst auch den Beispieltext nehmen.');
      $('rohtext').focus();
      return;
    }
    fehlerZeigen('rohtext', 'rohtext-fehler', '');
    $('editor').hidden = true;
    $('lade-aktionen').hidden = false;
    statusSetzen('Text wird aufbereitet …', true);
    schritt(2);
    clearTimeout(timer);
    timer = setTimeout(function () {
      fuelleEditor(aufbereiten(roh));
      $('lade-aktionen').hidden = true;
      statusSetzen('Fertig. Bitte prüfe die Felder und ändere, was nicht passt.');
      $('editor').hidden = false;
      aktualisieren();
    }, 1200);
  });
  $('btn-lade-abbrechen').addEventListener('click', function () {
    clearTimeout(timer);
    statusSetzen('');
    $('lade-aktionen').hidden = true;
    schritt(1);
  });

  /* ---------- Die „KI“ (Simulation mit einfachen Regeln) ---------- */
  function aufbereiten(roh) {
    var t = ohneSS(roh.replace(/\r\n?/g, '\n'))
      .replace(/[ \t]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n')
      .replace(/([!?])\1+/g, '$1').trim();
    var abs = t.split('\n\n');

    // Anrede entfernen
    if (abs.length > 1 && abs[0].length < 60 && !/\d/.test(abs[0]) &&
        /^(hallo|hoi|sali|hi|liebe|lieber|guten|grüezi|zusammen)/i.test(abs[0])) abs.shift();
    // Grussformel und Name am Schluss entfernen
    for (var i = abs.length - 1; i > 0; i--) {
      if (/^(liebe[rn]? gr|herzliche|freundliche|beste|sportliche|mit sportlichen|gruss|lg\b|vlg|cheers|merci)/i.test(abs[i])) {
        abs = abs.slice(0, i);
        break;
      }
    }
    abs = abs.map(langeSaetzeTeilen).filter(Boolean);
    if (abs.length) abs[0] = grossAnfang(abs[0]);

    var datum = '';
    var dm = /\b(\d{1,2})\.(\d{1,2})\.(\d{4})\b/.exec(t);
    if (dm && +dm[1] >= 1 && +dm[1] <= 31 && +dm[2] >= 1 && +dm[2] <= 12) {
      datum = dm[3] + '-' + ('0' + dm[2]).slice(-2) + '-' + ('0' + dm[1]).slice(-2);
    }

    // Titel: erster Satz des ersten Absatzes
    var erster = abs[0] || '';
    var s = saetze(erster);
    var titelSatz = (s[0] || '').replace(/[.!?:\s]+$/, '').replace(/^(hier|also)\s+(sind\s+|ist\s+)?/i, '');
    var titel = kuerzen(grossAnfang(titelSatz), 70);

    // Kurztext: Rest des ersten Absatzes, sonst der nächste Absatz
    var rest = s.slice(1).join(' ').trim();
    if (!rest && abs.length > 1) rest = abs[1];
    var kurz = kuerzen(rest.replace(/\n/g, ' '), 160);

    var gesamt = abs.join('\n\n');
    var gruppen = [];
    if (/\b(kids?|kinder|kids-ol)\b/i.test(gesamt)) gruppen.push('Kids');
    if (/(jugend|junior|nachwuchs|teenager)/i.test(gesamt)) gruppen.push('Jugend');
    if (/(erwachsene|elite|aktive|senioren|veteran)/i.test(gesamt)) gruppen.push('Erwachsene');

    return { titel: titel, datum: datum, kurz: kurz, text: gesamt, gruppen: gruppen };
  }
  function langeSaetzeTeilen(absatz) {
    return saetze(absatz).map(function (s) {
      if (s.length <= 140) return s;
      var re = /, (aber|auch wenn|obwohl|weil|und|wir) /g, m;
      while ((m = re.exec(s)) !== null) {
        if (m.index >= 50) {
          var rechts = s.slice(m.index + 2);
          return s.slice(0, m.index) + '. ' + grossAnfang(rechts);
        }
      }
      return s;
    }).join(' ');
  }

  /* ---------- Schritt 2: Editor, Vorschau, Checkliste ---------- */
  function art() { return document.querySelector('input[name="art"]:checked').value; }
  function gruppenWahl() {
    return Array.prototype.map.call(document.querySelectorAll('input[name="zielgruppe"]:checked'), function (c) { return c.value; });
  }
  function bildWahl() { return document.querySelector('input[name="bild"]:checked'); }

  function baueBildwahl() {
    var box = $('bildwahl');
    BILDER.forEach(function (b) {
      var label = el('label', 'i-bild');
      var r = el('input'); r.type = 'radio'; r.name = 'bild'; r.value = b.datei;
      var rahmen = el('span', 'i-bild-rahmen');
      var img = el('img');
      img.src = FOTOS + b.datei; img.alt = ''; img.width = b.b; img.height = b.h; img.loading = 'lazy';
      rahmen.appendChild(img);
      rahmen.appendChild(el('span', 'i-bild-name', b.name));
      label.appendChild(r); label.appendChild(rahmen);
      box.appendChild(label);
    });
    box.addEventListener('change', function () {
      var b = bildInfo(bildWahl().value);
      $('f-alt').value = b.alt; // Vorschlag, bleibt änderbar
      aktualisieren();
    });
  }

  function vorschlagBild(r) {
    var kids = r.gruppen.indexOf('Kids') > -1, jugend = r.gruppen.indexOf('Jugend') > -1;
    var a = art();
    if (a === 'Resultate') return (kids || jugend) ? 'siegerehrung-jugend.webp' : 'podest-sprintstaffel-sm.webp';
    if (a === 'Trainingsausfall') return 'posten-winterwald.webp';
    if (a === 'Termin') return 'massenstart-wiese.webp';
    if (kids) return 'kind-am-posten.webp';
    if (jugend) return 'laeuferin-karte-wald.webp';
    return 'posten-stempeln-wald.webp';
  }

  function fuelleEditor(r) {
    $('f-titel').value = r.titel;
    $('f-datum').value = r.datum;
    $('f-kurz').value = r.kurz;
    $('f-text').value = r.text;
    Array.prototype.forEach.call(document.querySelectorAll('input[name="zielgruppe"]'), function (c) {
      c.checked = r.gruppen.indexOf(c.value) > -1;
    });
    var vorschlag = vorschlagBild(r);
    document.querySelector('input[name="bild"][value="' + vorschlag + '"]').checked = true;
    $('f-alt').value = bildInfo(vorschlag).alt;
  }

  function zaehler(feldId, zId, max) {
    var n = $(feldId).value.length;
    var z = $(zId);
    z.textContent = n + ' von ' + max + ' Zeichen' + (n > max ? ' – zu lang, bitte kürzen' : '');
    z.classList.toggle('zu-lang', n > max);
  }

  function aktualisieren() {
    var titel = $('f-titel').value.trim();
    var kurz = $('f-kurz').value.trim();
    var datum = $('f-datum').value;
    var alt = $('f-alt').value.trim();
    var bild = bildWahl();
    zaehler('f-titel', 'z-titel', 70);
    zaehler('f-kurz', 'z-kurz', 160);
    $('h-datum').textContent = datum ? 'Angezeigt als ' + datumAnzeige(datum) + '.' : 'Bitte wähle ein Datum.';

    // Vorschau im Look der News-Karten von index.html
    var gruppen = gruppenWahl();
    var meta = $('v-meta');
    meta.textContent = '';
    if (datum) {
      var zeit = el('time', '', datumLang(datum));
      zeit.setAttribute('datetime', datum);
      meta.appendChild(zeit);
    } else {
      meta.appendChild(document.createTextNode('Datum fehlt'));
    }
    meta.appendChild(document.createTextNode(' · ' + art()));
    var b = $('v-badges');
    b.textContent = '';
    gruppen.slice(0, 3).forEach(function (g) { b.appendChild(el('span', 'badge', g)); });
    $('v-titel').textContent = titel || 'Titel fehlt';
    $('v-kurz').textContent = kurz || 'Kurztext fehlt';
    if (bild) {
      var info = bildInfo(bild.value);
      var vb = $('v-bild');
      vb.width = info.b; vb.height = info.h;
      vb.src = FOTOS + bild.value;
      vb.alt = alt;
      $('v-bild-unter').textContent = 'Foto: ' + info.name + '. Alt-Text: ' + (alt || 'fehlt');
    }

    // Checkliste
    var alles = $('f-titel').value + $('f-kurz').value + $('f-text').value + $('f-alt').value;
    var punkte = [
      { ok: titel.length > 0 && titel.length <= 70, text: 'Titel ist da und höchstens 70 Zeichen lang' },
      { ok: !!datum, text: 'Datum ist vorhanden' },
      { ok: !!bild && alt.length > 0, text: 'Foto ist gewählt und hat einen Alt-Text' },
      { ok: alles.indexOf(SS) === -1, text: 'Kein scharfes S (Schweizer Schreibweise: ss)' },
      { ok: kurz.length > 0 && kurz.length <= 160, text: 'Kurztext ist da und höchstens 160 Zeichen lang' }
    ];
    var ul = $('pruefliste');
    ul.textContent = '';
    var offen = 0;
    punkte.forEach(function (p) {
      var li = el('li', p.ok ? 'ok' : 'offen');
      li.appendChild(icon(p.ok ? 'haken' : 'warnung'));
      li.appendChild(el('span', 'sr-only', p.ok ? 'Erfüllt: ' : 'Offen: '));
      li.appendChild(el('span', '', p.text));
      ul.appendChild(li);
      if (!p.ok) offen++;
    });
    $('btn-weiter-3').disabled = offen > 0;
    $('weiter-hilfe').textContent = offen > 0 ? 'Noch ' + offen + (offen === 1 ? ' Punkt' : ' Punkte') + ' offen – siehe Checkliste.' : '';
  }
  ['f-titel', 'f-datum', 'f-kurz', 'f-text', 'f-alt'].forEach(function (id) {
    $(id).addEventListener('input', aktualisieren);
  });
  Array.prototype.forEach.call(document.querySelectorAll('input[name="zielgruppe"]'), function (c) {
    c.addEventListener('change', aktualisieren);
  });
  baueBildwahl();

  $('btn-zurueck-1').addEventListener('click', function () { statusSetzen(''); schritt(1); });
  $('btn-weiter-3').addEventListener('click', function () {
    if ($('btn-weiter-3').disabled) return;
    var dl = $('zusammenfassung');
    dl.textContent = '';
    var zeilen = [
      ['Art', art()],
      ['Titel', $('f-titel').value.trim()],
      ['Datum', datumAnzeige($('f-datum').value)],
      ['Zielgruppen', gruppenWahl().join(', ') || 'keine'],
      ['Foto', bildInfo(bildWahl().value).name + ' (Alt-Text: ' + $('f-alt').value.trim() + ')']
    ];
    zeilen.forEach(function (z) {
      dl.appendChild(el('dt', '', z[0]));
      dl.appendChild(el('dd', '', z[1]));
    });
    statusSetzen('');
    schritt(3);
  });
  $('btn-zurueck-2').addEventListener('click', function () {
    statusSetzen('Bitte prüfe die Felder und ändere, was nicht passt.');
    schritt(2);
  });

  /* ---------- Schritt 3: Veröffentlichen ---------- */
  $('btn-veroeffentlichen').addEventListener('click', function () {
    var modus = document.querySelector('input[name="modus"]:checked').value;
    speichereEintrag({
      titel: $('f-titel').value.trim(),
      datum: $('f-datum').value || heuteIso(),
      art: art(),
      modus: modus
    });
    $('veroeffentlichen-form').hidden = true;
    var box = $('erfolg-box');
    box.hidden = false;
    if (modus === 'freigabe') {
      $('erfolg-titel').textContent = 'Zur Freigabe eingereicht!';
      $('erfolg-text').textContent = 'Der Vorstand schaut sich den Beitrag an. Sobald er freigegeben ist, erscheint er auf der Startseite.';
    } else {
      $('erfolg-titel').textContent = 'Veröffentlicht!';
      $('erfolg-text').textContent = 'In etwa einer Minute ist der Beitrag auf der Startseite. (Demo: Es wurde nichts wirklich veröffentlicht.)';
    }
    fokus($('erfolg-titel'));
  });

  zeigeListe();
  kopfAktualisieren();
})();
