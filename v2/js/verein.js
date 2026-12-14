/* =====================================================================
   verein.js – Beispiel-Antrag „Mitgliedschaft beantragen“ (Demo)
   Prüft die Felder und zeigt eine Bestätigung. Es wird nichts gesendet.
   ===================================================================== */
(function () {
  'use strict';
  var form = document.getElementById('antrag-formular');
  var meldung = document.getElementById('antrag-meldung');
  if (!form || !meldung) return;

  function $(id) { return document.getElementById(id); }

  var pruefungen = [
    { id: 'a-vorname', text: 'Bitte gib deinen Vornamen an.', ok: function (v) { return v.trim().length > 0; } },
    { id: 'a-nachname', text: 'Bitte gib deinen Nachnamen an.', ok: function (v) { return v.trim().length > 0; } },
    { id: 'a-email', text: 'Bitte gib eine gültige E-Mail an.', ok: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); } }
  ];

  function pruefe(p) {
    var el = $(p.id), fehler = $(p.id + '-fehler'), gut = p.ok(el.value);
    el.setAttribute('aria-invalid', gut ? 'false' : 'true');
    el.closest('.feld').classList.toggle('feld--fehler', !gut);
    fehler.hidden = gut;
    fehler.querySelector('span').textContent = gut ? '' : p.text;
    return gut;
  }

  pruefungen.forEach(function (p) {
    $(p.id).addEventListener('input', function () {
      if ($(p.id).getAttribute('aria-invalid') === 'true') pruefe(p);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var falsch = pruefungen.filter(function (p) { return !pruefe(p); });
    if (falsch.length) {
      meldung.innerHTML = '<div class="hinweis"><svg class="icon" aria-hidden="true"><use href="img/icons.svg#warnung"/></svg><div><p class="hinweis-titel">Noch nicht fertig</p><p>Bitte prüfe die markierten Felder.</p></div></div>';
      $(falsch[0].id).focus();
      return;
    }
    meldung.innerHTML = '<div class="hinweis hinweis--erfolg"><svg class="icon" aria-hidden="true"><use href="img/icons.svg#haken"/></svg><div><p class="hinweis-titel">Danke!</p><p>Das ist ein Beispiel: Es wurde nichts gesendet. Schreib uns für die echte Anmeldung an <a href="mailto:info@olv-baselland.ch">info@olv-baselland.ch</a>.</p></div></div>';
    form.reset();
    pruefungen.forEach(function (p) {
      $(p.id).removeAttribute('aria-invalid');
      $(p.id).closest('.feld').classList.remove('feld--fehler');
      $(p.id + '-fehler').hidden = true;
    });
  });
})();
