/* neu-hier.js – Validierung der Schnupper-Anmeldung (Variante B)
   Pro Feld: aria-invalid + Fehlertext am Feld. Erfolg: Meldung in der
   dauerhaft vorhandenen role="status"-Box. Es wird noch nichts versendet
   (Beispiel), bis ein Empfang eingerichtet ist. */
(function () {
  'use strict';

  var form = document.getElementById('schnupper-formular');
  var status = document.getElementById('formular-status');
  if (!form || !status) return;

  var ICON_WARN = '<svg class="icon" aria-hidden="true"><use href="img/icons.svg#warnung"/></svg>';
  var ICON_OK = '<svg class="icon" aria-hidden="true"><use href="img/icons.svg#haken"/></svg>';

  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var TELEFON = /^\+?[0-9][0-9 ()\/.-]{7,}$/;

  var regeln = {
    'sf-vorname': function (w) {
      return w.trim().length < 2 ? 'Bitte gib den Vornamen an.' : '';
    },
    'sf-alter': function (w) {
      return w === '' ? 'Bitte wähle das Alter aus.' : '';
    },
    'sf-kontakt': function (w) {
      var t = w.trim();
      if (t === '') return 'Bitte gib eine E-Mail-Adresse oder eine Telefonnummer an.';
      if (EMAIL.test(t)) return '';
      if (TELEFON.test(t) && t.replace(/\D/g, '').length >= 9) return '';
      return 'Das sieht nicht wie eine E-Mail oder Telefonnummer aus. Beispiel: name@beispiel.ch';
    },
    'sf-training': function (w) {
      return w === '' ? 'Bitte wähle ein Training aus.' : '';
    }
  };

  function pruefe(feld) {
    var regel = regeln[feld.id];
    if (!regel) return true;
    var meldung = regel(feld.value);
    var box = feld.closest('.feld');
    var fehler = document.getElementById(feld.id + '-fehler');
    if (meldung) {
      feld.setAttribute('aria-invalid', 'true');
      box.classList.add('feld--fehler');
      fehler.innerHTML = ICON_WARN + '';
      fehler.appendChild(document.createTextNode(meldung));
      fehler.hidden = false;
      return false;
    }
    feld.removeAttribute('aria-invalid');
    box.classList.remove('feld--fehler');
    fehler.hidden = true;
    fehler.textContent = '';
    return true;
  }

  Object.keys(regeln).forEach(function (id) {
    var feld = document.getElementById(id);
    if (!feld) return;
    feld.addEventListener('blur', function () { if (feld.value !== '' || feld.hasAttribute('aria-invalid')) pruefe(feld); });
    feld.addEventListener('input', function () { if (feld.hasAttribute('aria-invalid')) pruefe(feld); });
    feld.addEventListener('change', function () { if (feld.hasAttribute('aria-invalid')) pruefe(feld); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var erstes = null;
    Object.keys(regeln).forEach(function (id) {
      var feld = document.getElementById(id);
      if (!pruefe(feld) && !erstes) erstes = feld;
    });

    if (erstes) {
      status.innerHTML = '';
      var n = form.querySelectorAll('[aria-invalid="true"]').length;
      status.textContent = 'Bitte prüfe ' + (n === 1 ? 'ein Feld' : n + ' Felder') + ' im Formular.';
      status.classList.add('nh-status--fehler');
      erstes.focus();
      return;
    }

    status.classList.remove('nh-status--fehler');
    var vorname = document.getElementById('sf-vorname').value.trim();
    var training = document.getElementById('sf-training').value;
    status.innerHTML = '';
    var box = document.createElement('div');
    box.className = 'hinweis hinweis--erfolg';
    box.innerHTML = ICON_OK + '<div><p class="hinweis-titel"></p><p class="nh-status-text"></p>' +
      '<span class="badge badge--beispiel">Beispiel</span></div>';
    box.querySelector('.hinweis-titel').textContent = 'Danke, ' + vorname + '!';
    box.querySelector('.nh-status-text').textContent =
      'Wir haben deine Anmeldung für «' + training + '» erhalten. Wir melden uns innert 48 Stunden.';
    status.appendChild(box);
    form.reset();
    status.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  });
})();
