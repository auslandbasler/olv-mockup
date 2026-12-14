/* =====================================================================
   site.js – kleine Helfer für Variante B
   Die Seite ist auch ohne JavaScript vollständig lesbar. Dieses Skript
   macht sie nur bequemer:
     1. Handy-Menü (Burger-Button, Esc schliesst)
     2. Einblenden beim Scrollen (data-einblenden)
     3. Filter-Chips (data-filter)
     4. Jahr im Footer (data-jahr)
     5. Handy-Leiste „Gratis schnuppern“ (nie zwei gelbe Buttons im Bild)
   Einbinden am Ende von <body>:  <script src="js/site.js" defer></script>
   ===================================================================== */
(function () {
  'use strict';

  var html = document.documentElement;
  html.classList.add('js');

  /* 1. HANDY-MENÜ --------------------------------------------------- */
  var knopf = document.querySelector('.menu-knopf');
  var kopf = document.querySelector('.kopf');
  if (knopf && kopf) {
    var menu = document.getElementById(knopf.getAttribute('aria-controls'));

    var setzeMenu = function (offen, fokusZurueck) {
      knopf.setAttribute('aria-expanded', offen ? 'true' : 'false');
      kopf.classList.toggle('kopf--offen', offen);
      if (offen && menu) {
        var erster = menu.querySelector('a');
        if (erster) erster.focus();
      } else if (fokusZurueck) {
        knopf.focus();
      }
    };

    knopf.addEventListener('click', function () {
      setzeMenu(knopf.getAttribute('aria-expanded') !== 'true', false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && knopf.getAttribute('aria-expanded') === 'true') {
        setzeMenu(false, true);
      }
    });

    // Klick ausserhalb schliesst das Menü
    document.addEventListener('click', function (e) {
      if (knopf.getAttribute('aria-expanded') === 'true' && !kopf.contains(e.target)) {
        setzeMenu(false, false);
      }
    });

    // Wird das Fenster breit (Desktop), Menü-Zustand zurücksetzen
    var breit = window.matchMedia('(min-width: 1024px)');
    var aufBreite = function () { if (breit.matches) setzeMenu(false, false); };
    if (breit.addEventListener) breit.addEventListener('change', aufBreite);
  }

  /* 2. EINBLENDEN BEIM SCROLLEN ------------------------------------- */
  var einblenden = document.querySelectorAll('[data-einblenden]');
  if ('IntersectionObserver' in window) {
    var beobachter = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (eintrag) {
        if (eintrag.isIntersecting) {
          eintrag.target.classList.add('ist-sichtbar');
          beobachter.unobserve(eintrag.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    einblenden.forEach(function (el) { beobachter.observe(el); });
  } else {
    einblenden.forEach(function (el) { el.classList.add('ist-sichtbar'); });
  }

  /* 3. FILTER-CHIPS -------------------------------------------------
     HTML:
       <div class="filter" data-filter-ziel="liste-id">
         <button class="chip" type="button" data-filter="alle" aria-pressed="true">Alle</button>
         <button class="chip" type="button" data-filter="kids" aria-pressed="false">Kids</button>
       </div>
       <p class="filter-status" data-filter-status="liste-id" role="status"></p>
       <ul id="liste-id"> <li data-kategorie="kids jugend">…</li> </ul>
     Ein Chip ist aktiv; „alle“ zeigt alles. */
  document.querySelectorAll('[data-filter-ziel]').forEach(function (gruppe) {
    var zielId = gruppe.getAttribute('data-filter-ziel');
    var liste = document.getElementById(zielId);
    if (!liste) return;
    var chips = gruppe.querySelectorAll('[data-filter]');
    var status = document.querySelector('[data-filter-status="' + zielId + '"]');

    var filtern = function (wert) {
      var eintraege = liste.querySelectorAll('[data-kategorie]');
      var sichtbar = 0;
      eintraege.forEach(function (el) {
        var kategorien = (el.getAttribute('data-kategorie') || '').split(/\s+/);
        var zeigen = wert === 'alle' || kategorien.indexOf(wert) !== -1;
        el.hidden = !zeigen;
        if (zeigen) sichtbar++;
      });
      if (status) {
        status.textContent = sichtbar === 1 ? '1 Eintrag' : sichtbar + ' Einträge';
      }
    };

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
        filtern(chip.getAttribute('data-filter'));
      });
    });
  });

  /* 4. JAHR IM FOOTER ----------------------------------------------- */
  document.querySelectorAll('[data-jahr]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* 5. HANDY-LEISTE ------------------------------------------------- */
  var leiste = document.querySelector('.handy-leiste');
  if (leiste) {
    document.body.classList.add('hat-handy-leiste');
    var andereGelbe = Array.prototype.filter.call(
      document.querySelectorAll('.knopf--haupt'),
      function (el) { return !leiste.contains(el); }
    );
    /* Die Leiste zeigt sich nur, wenn kein anderer gelber Knopf im Bild ist
       (Gelb nur einmal pro Bildschirm). Bei jedem Scrollen neu geprüft. */
    var geplant = false;
    var pruefeLeiste = function () {
      geplant = false;
      var hoehe = window.innerHeight;
      var andererSichtbar = andereGelbe.some(function (el) {
        var r = el.getBoundingClientRect();
        return r.width > 0 && r.bottom > 0 && r.top < hoehe;
      });
      leiste.classList.toggle('ist-sichtbar', !andererSichtbar);
    };
    var planePruefung = function () {
      if (!geplant) { geplant = true; window.setTimeout(pruefeLeiste, 60); }
    };
    window.addEventListener('scroll', planePruefung, { passive: true });
    window.addEventListener('resize', planePruefung);
    pruefeLeiste();
  }
})();
