# BAUKASTEN – Variante B

So baust du eine Seite für Variante B. Alles Aussehen steckt in **`css/site.css`**,
die kleinen Helfer in **`js/site.js`**. Du schreibst nur HTML mit den Klassen unten.
Die Regeln (Farben, Schriften, Abstände) stehen in `../DESIGN.md`.

**Die Idee:** Die Webseite ist ein OL-Lauf. Oben steht das Start-Dreieck ▲, jeder
Abschnitt ist ein nummerierter Posten ○, unten wartet das Ziel ◎. Eine rote Linie
links verbindet alles – wie die Bahn auf der OL-Karte.

## Die wichtigsten Regeln

1. **Kein `style="…"` im HTML.** Gibt es etwas nicht, zuerst in `site.css` ergänzen (mit Kommentar).
2. **Gelb (`knopf--haupt`) nur einmal pro Bildschirm.** Für die eine wichtigste Aktion. Alles andere: `knopf--primaer` (rot) oder `knopf--umriss`.
3. **Eine `<h1>` pro Seite**, danach `<h2>` (Abschnitte), darin `<h3>` (Karten). Keine Stufe überspringen.
4. **Jedes Foto:** `alt`-Text (aus `img/foto/FOTOS.md`), `width` + `height` (echte Pixel), `loading="lazy"` (ausser ganz oben).
5. **Beispiel-Inhalte kennzeichnen:** `<span class="badge badge--beispiel">Beispiel</span>` oder `<span class="platzhalter-text">[Name]</span>`. Nie Namen, Preise, Daten erfinden.
6. Schweizer Schreibweise (ss, nie ß), du-Form, kurze Sätze. Fachbegriffe kurz erklären.
7. Icons nur aus `img/icons.svg` (Lucide-Stil), keine Emojis.

---

## Vorlage für eine neue Unterseite

Datei kopieren, `<title>`, `aria-current="page"` im Menü und den Inhalt anpassen.

```html
<!DOCTYPE html>
<html lang="de-CH">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Trainings – OLV Baselland</title>
<meta name="description" content="Ein Satz, worum es auf der Seite geht.">
<link rel="icon" type="image/png" href="img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=Space+Grotesk:wght@500;600;700&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/site.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="skip-link" href="#inhalt">Zum Inhalt springen</a>

<div class="band">Variante B · Entwurf – Inhalte teils Beispiele. <a href="../index.html">Zur Variante A</a></div>

<header class="kopf">
  <div class="innen kopf-innen">
    <a class="kopf-logo" href="index.html"><img src="img/logo-red.webp" alt="OLV Baselland – zur Startseite" width="560" height="387"></a>
    <nav class="hauptnav" id="hauptnav" aria-label="Hauptnavigation">
      <ul>
        <li><a href="neu-hier.html">Neu hier?</a></li>
        <li><a href="trainings.html">Trainings</a></li>
        <li><a href="agenda.html">Agenda</a></li>
        <li><a href="news.html">News</a></li>
        <li><a href="mitfahren.html">Mitfahren</a></li>
        <li><a href="verein.html">Verein</a></li>
      </ul>
    </nav>
    <div class="kopf-aktionen">
      <a class="kopf-login" href="intern.html"><svg class="icon" aria-hidden="true"><use href="img/icons.svg#login"/></svg>Login</a>
      <a class="knopf knopf--primaer" href="neu-hier.html#schnuppern">Gratis schnuppern</a>
      <button class="menu-knopf" type="button" aria-expanded="false" aria-controls="hauptnav">
        <svg class="icon icon-auf" aria-hidden="true"><use href="img/icons.svg#menu"/></svg>
        <svg class="icon icon-zu" aria-hidden="true"><use href="img/icons.svg#schliessen"/></svg>
        Menü
      </button>
    </div>
  </div>
</header>

<main id="inhalt">

  <!-- Seitenkopf mit Start-Dreieck (siehe Baustein 1) -->

  <!-- Abschnitte = Posten 1, 2, 3 … (siehe Baustein 2) -->

  <!-- Ziel (siehe Baustein 13) -->

</main>

<footer class="fuss">
  <div class="innen">
    <div class="fuss-raster">
      <div class="fuss-marke">
        <img src="img/logo-white.webp" alt="OLV Baselland" width="560" height="387" loading="lazy">
        <p class="fuss-leitsatz">Orientierungslauf mit Freude und Begeisterung im Wald und in der Stadt.</p>
      </div>
      <nav aria-labelledby="fuss-mitmachen">
        <h2 id="fuss-mitmachen">Mitmachen</h2>
        <ul>
          <li><a href="neu-hier.html">Neu hier?</a></li>
          <li><a href="trainings.html">Trainings</a></li>
          <li><a href="agenda.html">Agenda</a></li>
          <li><a href="mitfahren.html">Mitfahren</a></li>
        </ul>
      </nav>
      <nav aria-labelledby="fuss-verein">
        <h2 id="fuss-verein">Verein</h2>
        <ul>
          <li><a href="verein.html">Über uns</a></li>
          <li><a href="news.html">News</a></li>
          <li><a href="verein.html#mitglied">Mitglied werden</a></li>
          <li><a href="verein.html#kontakt">Vorstand</a></li>
        </ul>
      </nav>
      <nav aria-labelledby="fuss-mitglieder">
        <h2 id="fuss-mitglieder">Für Mitglieder</h2>
        <ul>
          <li><a href="intern.html">Login intern</a></li>
          <li><a href="#kalender-abo" id="kalender-abo"><svg class="icon" aria-hidden="true"><use href="img/icons.svg#kalender-plus"/></svg>Kalender-Abo (Beispiel)</a></li>
        </ul>
      </nav>
      <div>
        <h2 id="fuss-kontakt">Kontakt</h2>
        <ul aria-labelledby="fuss-kontakt">
          <li><a href="mailto:info@olv-baselland.ch"><svg class="icon" aria-hidden="true"><use href="img/icons.svg#mail"/></svg>info@olv-baselland.ch</a></li>
          <li><a href="#"><svg class="icon" aria-hidden="true"><use href="img/icons.svg#instagram"/></svg>Instagram (Beispiel)</a></li>
        </ul>
      </div>
    </div>
    <div class="fuss-unten">
      <p>© <span data-jahr>2026</span> OLV Baselland</p>
      <ul>
        <li><a href="verein.html#datenschutz">Datenschutz</a></li>
        <li><a href="verein.html#impressum">Impressum</a></li>
      </ul>
    </div>
  </div>
</footer>

<div class="handy-leiste">
  <a class="knopf knopf--haupt" href="neu-hier.html#schnuppern">Gratis schnuppern <svg class="icon icon-pfeil" aria-hidden="true"><use href="img/icons.svg#pfeil"/></svg></a>
</div>

<script src="js/site.js" defer></script>
</body>
</html>
```

**Menü:** Auf der aktiven Seite den Link so schreiben: `<a href="trainings.html" aria-current="page">Trainings</a>`.
Unter 1024 px klappt das Menü hinter den Burger-Button (Esc schliesst). Ohne JavaScript bleibt es sichtbar.

**Handy-Leiste:** Der gelbe Balken unten erscheint nur unter 768 px und nur, wenn gerade
kein anderer gelber Button zu sehen ist. Auf Seiten, wo „Gratis schnuppern“ keinen Sinn
ergibt (z. B. intern.html), einfach weglassen.

---

## Icons

```html
<svg class="icon" aria-hidden="true"><use href="img/icons.svg#pfeil"/></svg>
```

Vorhanden: `pfeil`, `menu`, `schliessen`, `uhr`, `ort`, `kalender`, `kalender-plus`, `mail`,
`telefon`, `instagram`, `person`, `login`, `auto`, `info`, `warnung`, `haken`, `kompass`.
Neue Icons von lucide.dev als `<symbol id="…" viewBox="0 0 24 24">` in `img/icons.svg` ergänzen.

---

## Bausteine

### 1. Seitenkopf (Unterseiten)

Heller Kopf mit Höhenlinien. Das Start-Dreieck steht vor dem Kicker, die rote Linie beginnt dort.

```html
<section class="seitenkopf" aria-labelledby="titel">
  <div class="innen lauf lauf--start">
    <div class="lauf-anker">
      <span class="lauf-start" aria-hidden="true"><svg viewBox="0 0 46 40"><path d="M23 4 42 37H4Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg></span>
      <p class="kicker">Start · Trainings</p>
      <h1 id="titel">Trainings für alle</h1>
      <p class="lead">Ein bis zwei Sätze Einleitung.</p>
    </div>
  </div>
</section>
```

Mit Foto rechts: `class="seitenkopf seitenkopf--foto"` und innen ein Raster:

```html
<div class="seitenkopf-raster">
  <div class="lauf-anker"> … Dreieck, Kicker, h1, lead … </div>
  <div class="seitenkopf-foto rote-ecke">
    <img src="img/foto/kind-am-posten.webp" alt="Junge Läuferin stempelt an einem orange-weissen Posten" width="1500" height="844">
  </div>
</div>
```

Optional über dem Kicker Brotkrumen:
`<nav class="brotkrumen" aria-label="Brotkrumen"><ol><li><a href="index.html">Start</a></li><li aria-current="page">Trainings</li></ol></nav>`

### 2. Abschnitt mit Posten-Nummer

`abschnitt` = Seitengrund (hellgrau), `abschnitt abschnitt--weiss` = weiss. Abwechseln.
`innen lauf` zeichnet die rote Linie und rückt den Inhalt ein. Der Postenkreis sitzt
automatisch auf der Linie. `posten-ort` ist die senkrechte Beschriftung (nur grosse Bildschirme).

```html
<section class="abschnitt abschnitt--weiss" aria-labelledby="p1-titel">
  <div class="innen lauf">
    <header class="abschnitt-kopf">
      <span class="posten-nr" aria-hidden="true">1</span>
      <span class="posten-ort" aria-hidden="true">Kids</span>
      <div>
        <p class="kicker">Posten 1 · Kids</p>
        <h2 id="p1-titel">Kindertraining</h2>
        <p class="lead">Optionale Einleitung, max. 680 px breit.</p>
      </div>
      <a class="link-pfeil" href="agenda.html">Alle Termine <svg class="icon" aria-hidden="true"><use href="img/icons.svg#pfeil"/></svg></a>
    </header>
    … Inhalt …
  </div>
</section>
```

Ohne Linie (z. B. ein Abschnitt ausserhalb des „Laufs“): einfach `innen` statt `innen lauf` und kein `posten-nr`.

**Layout-Helfer:** `spalten` (2 Spalten ab 900 px), `spalten spalten--breit-links` (7:5),
`spalten--breit-rechts` (5:7), `raster` (Karten, stapeln sich automatisch),
`stapel` / `stapel-gross` (Abstand zwischen Kindern), `fliesstext` (Artikeltext mit Abständen), `textbreite`.

### 3. Buttons und Links

```html
<a class="knopf knopf--haupt knopf--gross" href="neu-hier.html#schnuppern">Gratis schnuppern</a>  <!-- Gelb, 1x pro Bildschirm -->
<a class="knopf knopf--primaer" href="agenda.html">Ganze Agenda</a>                             <!-- Rot -->
<a class="knopf knopf--umriss" href="#">So funktioniert OL</a>                                 <!-- Rand; auf Rot automatisch weiss -->
<button class="knopf knopf--ruhig" type="button">Abbrechen</button>                             <!-- Grau -->
<a class="link-pfeil" href="news.html">Alle News <svg class="icon" aria-hidden="true"><use href="img/icons.svg#pfeil"/></svg></a>
```

Mehrere Buttons nebeneinander: `<div class="knopf-reihe">…</div>`. In Karten/Formularen eckiger: zusätzlich `knopf--eckig`.

### 4. Badges

```html
<div class="badges">
  <span class="badge">Jugend</span>                         <!-- Rot: Zielgruppe -->
  <span class="badge badge--gelb">3 Plätze frei</span>      <!-- Gelb hell: Chance -->
  <span class="badge badge--navy">Wettkampf</span>          <!-- Navy: Art/Status -->
  <span class="badge badge--grau">Archiv</span>             <!-- Grau: neutral -->
  <span class="badge badge--beispiel">Beispiel</span>       <!-- Inhalt ist ein Beispiel -->
</div>
```

### 5. Bento-Raster (Kacheln verschieden gross)

Handy: untereinander. Ab 768 px Raster. Grössen: `b-gross` (2×2), `b-breit` (2×1), `b-hoch` (1×2), ohne Klasse 1×1.
Die ganze Kachel ist klickbar über `karten-link` im Titel.

```html
<div class="bento">
  <article class="kachel b-gross" data-einblenden>
    <img src="img/foto/kind-am-posten.webp" alt="Junge Läuferin stempelt an einem orange-weissen Posten" width="1500" height="844" loading="lazy">
    <div class="kachel-schild">
      <div class="badges"><span class="badge">Kids · 6–10 Jahre</span></div>
      <h3><a class="karten-link" href="trainings.html#kids">Kindertraining</a> <svg class="icon" aria-hidden="true"><use href="img/icons.svg#pfeil"/></svg></h3>
      <p class="kachel-zeit">Freitag, 17:00 bis ca. 18:00</p>
      <p class="text">Kurzer Text.</p>
    </div>
  </article>

  <!-- Kachel ohne Foto, rot -->
  <article class="kachel kachel--rot" data-einblenden data-verz="2">
    <div>
      <p class="kicker">Im Winter</p>
      <h3><a class="karten-link" href="trainings.html#halle">Hallentraining</a></h3>
    </div>
    <ul class="ablauf">
      <li><b>18:00</b> Laufschule</li>
      <li><b>19:30</b> Spiel</li>
    </ul>
  </article>
</div>
```

Kopf abgeschnitten? `class="bild-oben"` aufs `<img>`.

### 6. Foto-Karte

```html
<div class="raster">
  <article class="foto-karte">
    <div class="foto-karte-bild rote-ecke">   <!-- rote-ecke ist optional -->
      <img src="img/foto/siegerehrung-jugend.webp" alt="Junge Athletinnen und Athleten mit Medaillen und Blumen bei der Siegerehrung" width="1000" height="667" loading="lazy">
    </div>
    <div class="foto-karte-text">
      <p class="datumzeile"><time datetime="2025-08-06">6. August 2025</time> · Jugend</p>
      <h3><a class="karten-link" href="news-artikel.html">Grosse Erfolge an der EYOC 2025</a></h3>
      <p class="text">Kurzer Anriss.</p>
    </div>
  </article>
</div>
```

Varianten: `foto-karte--gross` (Aufmacher, Bild 3:2), `foto-karte--quer` (Bild links).
Eine grosse + zwei kleine: Karten in `<div class="aufmacher-raster">` stellen (die erste wird gross).
Teaser auf Rot: `<article class="teaser flaeche-rot">` (Beispiel „Mitfahren“ in index.html).
Foto rund wie ein Postenkreis: `<div class="postenkreis-foto"><img …></div>`.
Freies Foto mit runden Ecken: `<figure class="foto-rahmen"><img …><figcaption>…</figcaption></figure>`.

### 7. Termin-Liste

```html
<ol class="termine" aria-label="Nächste Termine">
  <li class="termin" data-kategorie="training">
    <span class="datum" aria-hidden="true"><span class="datum-tag">16</span><span class="datum-monat">Dez</span></span>
    <div class="termin-info">
      <div class="badges"><span class="badge badge--navy">Training</span></div>
      <h3><a class="karten-link" href="agenda.html#hallentraining">Winter-Hallentraining</a></h3>
      <p class="termin-meta">
        <span><span class="sr-only">Datum:</span>Mi, 16.12.2026</span>
        <span><svg class="icon" aria-hidden="true"><use href="img/icons.svg#uhr"/></svg>18:00–20:00</span>
        <span><svg class="icon" aria-hidden="true"><use href="img/icons.svg#ort"/></svg>Gymnasium Liestal</span>
      </p>
      <p class="meldeschluss"><svg class="icon" aria-hidden="true"><use href="img/icons.svg#uhr"/></svg><span>Meldeschluss: 14.06.</span></p>
    </div>
    <span class="termin-pfeil" aria-hidden="true"><svg class="icon"><use href="img/icons.svg#pfeil"/></svg></span>
  </li>
</ol>
```

Datum noch offen: `<span class="datum datum--offen">` mit Monat in `datum-tag` und Jahr in `datum-monat`.

### 8. Filter-Chips

Funktioniert mit `js/site.js`. Ein Chip ist aktiv. Einträge brauchen `data-kategorie` (mehrere mit Leerzeichen).

```html
<div class="filter" data-filter-ziel="termin-liste" role="group" aria-label="Termine filtern">
  <span class="filter-titel">Zeigen:</span>
  <button class="chip" type="button" data-filter="alle" aria-pressed="true">Alle</button>
  <button class="chip" type="button" data-filter="training" aria-pressed="false">Trainings</button>
  <button class="chip" type="button" data-filter="wettkampf" aria-pressed="false">Wettkämpfe</button>
</div>
<p class="filter-status" data-filter-status="termin-liste" role="status"></p>
<ol class="termine" id="termin-liste"> <li class="termin" data-kategorie="training">…</li> </ol>
```

### 9. Akkordeon (Fragen und Antworten)

```html
<div class="akkordeon">
  <details>
    <summary>Was muss mein Kind mitnehmen?</summary>
    <div class="akkordeon-inhalt">
      <p>Sportliche Kleidung und Schuhe mit gutem Profil.</p>
    </div>
  </details>
</div>
```

### 10. Formular

```html
<form class="formular" action="#" method="post" novalidate>
  <div class="formular-reihe">
    <div class="feld">
      <label for="vorname">Vorname</label>
      <input id="vorname" name="vorname" autocomplete="given-name" required>
    </div>
    <div class="feld feld--fehler">
      <label for="email">E-Mail</label>
      <input id="email" name="email" type="email" autocomplete="email" aria-describedby="email-fehler" aria-invalid="true">
      <p class="feld-fehler" id="email-fehler"><svg class="icon" aria-hidden="true"><use href="img/icons.svg#warnung"/></svg>Bitte gib eine gültige E-Mail an.</p>
    </div>
  </div>
  <div class="feld">
    <label for="nachricht">Nachricht <span class="feld-hilfe">(freiwillig)</span></label>
    <textarea id="nachricht" name="nachricht"></textarea>
  </div>
  <label class="auswahl"><input type="checkbox" name="news"> News per E-Mail erhalten</label>
  <p class="formular-datenschutz">Wir brauchen deine Angaben nur für die Anmeldung. Mehr in der <a href="verein.html#datenschutz">Datenschutzerklärung</a>.</p>
  <div class="knopf-reihe"><button class="knopf knopf--primaer knopf--eckig" type="submit">Schnuppertraining anmelden</button></div>
</form>
```

Radio-Gruppe: `<fieldset class="feld"><legend>…</legend><label class="auswahl"><input type="radio" …> …</label></fieldset>`.

### 11. Hinweis-Box

```html
<div class="hinweis" role="status">
  <svg class="icon" aria-hidden="true"><use href="img/icons.svg#info"/></svg>
  <div>
    <p class="hinweis-titel">Ohne Anmeldung</p>
    <p>Alle Trainings sind öffentlich. Komm einfach vorbei.</p>
  </div>
</div>
```

Varianten: `hinweis--erfolg` (Bestätigung nach Formular, Icon `haken`), `hinweis--info` (Navy hell).

### 12. Ansprechperson und Zitat

```html
<div class="person">
  <div class="person-bild"><svg class="icon" aria-hidden="true"><use href="img/icons.svg#person"/></svg></div>
  <!-- mit Foto: <div class="person-bild"><img src="…" alt="" width="200" height="200" loading="lazy"></div> -->
  <div>
    <p class="person-name"><span class="platzhalter-text">[Name]</span></p>
    <p class="person-funktion">Nachwuchsförderung</p>
  </div>
  <ul class="person-kontakt">
    <li><a href="mailto:nachwuchs@olv-baselland.ch"><svg class="icon" aria-hidden="true"><use href="img/icons.svg#mail"/></svg>nachwuchs@olv-baselland.ch</a></li>
  </ul>
</div>

<blockquote class="zitat">
  <p>Nur echte Zitate mit Einverständnis der Person.</p>
  <footer><cite>[Name]</cite>, Funktion</footer>
</blockquote>
```

### 13. Ziel (Abschluss vor dem Footer)

Die rote Linie endet hier im Doppelkreis. Gute Stelle für die eine gelbe Aktion.

```html
<section class="ziel" aria-labelledby="ziel-titel">
  <div class="innen lauf lauf--ende">
    <span class="lauf-ziel" aria-hidden="true"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="26" cy="26" r="15" fill="none" stroke="currentColor" stroke-width="3"/></svg></span>
    <p class="kicker">Ziel</p>
    <h2 class="ziel-titel" id="ziel-titel">Bereit für deinen <span class="rot">ersten Posten?</span></h2>
    <p class="lead">Ein Satz Einladung.</p>
    <div class="knopf-reihe"><a class="knopf knopf--haupt knopf--gross" href="neu-hier.html#schnuppern">Gratis schnuppern</a></div>
  </div>
</section>
```

### 14. Schritte als Weg

```html
<ol class="weg weg--versetzt">   <!-- weg--versetzt: Schritte treppenartig (nur für 3 Schritte) -->
  <li><span class="weg-marke" aria-hidden="true">1</span><h3>Schnuppern</h3><p>…</p></li>
  <li><span class="weg-marke" aria-hidden="true">2</span><h3>Erster Lauf</h3><p>…</p></li>
  <li><span class="weg-marke weg-marke--ziel" aria-hidden="true"></span><h3>Mitglied werden</h3><p>…</p></li>
</ol>
```

Für 4 oder 5 Schritte: ohne `weg--versetzt`, dafür `class="weg weg--4"` bzw. `weg--5`.

### 15. Wegweiser („Ich bin …“)

Grosse Link-Liste, siehe Posten 1 in `index.html` (`ul.wegweiser` mit `wegweiser-titel`, `wegweiser-satz`, `wegweiser-pfeil`).

---

## Einblenden beim Scrollen

`data-einblenden` auf ein Element setzen – es gleitet sanft herein. Nacheinander:
`data-verz="1"`, `"2"`, `"3"`. Bei „Bewegung reduzieren“ im Betriebssystem ist alles sofort da.
Nicht auf Seitenkopf oder Header setzen (die sollen sofort sichtbar sein).

## Kurz prüfen, bevor du fertig bist

- [ ] Eine `<h1>`, Überschriften ohne Sprünge, `<main id="inhalt">` vorhanden?
- [ ] Gelb höchstens einmal pro Bildschirm?
- [ ] Mit Tab durchgeklickt, Fokus immer sichtbar?
- [ ] Auf 320 px kein seitliches Scrollen?
- [ ] `grep -n "ß\|style=" deine-seite.html` findet nichts?
- [ ] Beispiel-Inhalte gekennzeichnet?
