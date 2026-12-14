/* news.js – nur für news-artikel.html: Link kopieren und WhatsApp-Link. */
(function () {
  'use strict';
  var url = window.location.href.split('#')[0];
  var titel = document.title.replace(/ – OLV Baselland$/, '');

  var wa = document.querySelector('[data-teilen-whatsapp]');
  if (wa) wa.href = 'https://wa.me/?text=' + encodeURIComponent(titel + ' ' + url);

  var knopf = document.querySelector('[data-teilen-kopieren]');
  var status = document.querySelector('[data-teilen-status]');
  if (!knopf) return;

  var melden = function (text) { if (status) status.textContent = text; };
  var fallback = function () {
    var feld = document.createElement('textarea');
    feld.value = url;
    feld.setAttribute('readonly', '');
    feld.className = 'sr-only';
    document.body.appendChild(feld);
    feld.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(feld);
    return ok;
  };

  knopf.addEventListener('click', function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(
        function () { melden('Link kopiert.'); },
        function () { melden(fallback() ? 'Link kopiert.' : 'Kopieren hat nicht geklappt. Kopiere die Adresse oben im Browser.'); }
      );
    } else {
      melden(fallback() ? 'Link kopiert.' : 'Kopieren hat nicht geklappt. Kopiere die Adresse oben im Browser.');
    }
  });
})();
