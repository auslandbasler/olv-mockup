/* trainings.js – Beispiel-Verhalten des Anmeldeformulars (sendet nichts) */
(function () {
  'use strict';
  var form = document.getElementById('kids-formular');
  if (!form) return;
  var mail = document.getElementById('eltern-email');
  var fehler = document.getElementById('eltern-email-fehler');
  var erfolg = document.getElementById('kids-erfolg');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var gueltig = form.checkValidity();
    var mailOk = mail.validity.valid && mail.value.trim() !== '';
    fehler.hidden = mailOk;
    mail.setAttribute('aria-invalid', mailOk ? 'false' : 'true');
    mail.closest('.feld').classList.toggle('feld--fehler', !mailOk);
    if (!gueltig) {
      var erstes = form.querySelector(':invalid');
      if (erstes) erstes.focus();
      erfolg.hidden = true;
      return;
    }
    erfolg.hidden = false;
  });
})();
