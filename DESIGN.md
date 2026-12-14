# DESIGN.md – Gestaltungsregeln der OLV-Baselland-Webseite

Diese Datei ist die **verbindliche Vorlage** für alle Seiten. Wer etwas ändert,
egal ob von Hand oder mit Claude, hält sich daran. So sieht die Seite auch nach
Jahren und mit vielen Helferinnen und Helfern aus einem Guss aus.

> **Tipp für die Arbeit mit Claude:** Schreib zu Beginn einfach
> „Halte dich an DESIGN.md.“ Claude liest dann diese Datei und verwendet nur die
> Farben, Grössen und Bausteine, die hier stehen.

Abgeleitet aus dem Mockup vom Dezember 2026 (index, mitfahren, news-abo,
redaktion). Wo das Mockup heute noch abweicht, steht das am Schluss unter
„Offene Abweichungen“.

---

## Die 7 goldenen Regeln

1. **Rot ist unsere Farbe.** Titel, Links und normale Buttons sind rot (#D6001C), der Rest bleibt weiss oder hellgrau.
2. **Gelb gibt es pro Bildschirm nur einmal,** und zwar für die eine wichtigste Aktion (z. B. „Schnuppertraining anmelden“).
3. **Navy (dunkelblau) ist die Begleitfarbe:** für kleine Überschriften, Zwischentitel und den Footer, nie für Buttons.
4. **Zwei Schriften, nicht mehr:** Space Grotesk für Titel, Inter für alles andere.
5. **Nur Werte aus dieser Datei verwenden.** Keine „ähnlichen“ Farben oder Grössen erfinden. Fehlt etwas, wird es zuerst hier ergänzt.
6. **Lesbarkeit vor Schönheit:** Text mindestens 16 px, genug Kontrast, Buttons gross genug für den Daumen.
7. **Echte Menschen, echte Orte:** Fotos von uns schlagen jede Illustration.

---

## 1. Farben

### Hauptfarben (Vereinsdress)

| Name | Wert | Wofür | Nicht für |
|---|---|---|---|
| **Rot** | `#D6001C` | Hauptfarbe: Titel (H2), Links, Navigation, normale Buttons, roter Seitenkopf (Hero) | lange Fliesstexte |
| Rot dunkel | `#A30015` | Links und rote Buttons beim Darüberfahren mit der Maus (Hover) | Flächen |
| **Weiss** | `#FFFFFF` | Karten, Header, Formularfelder, Text auf Rot | – |
| **Navy** | `#1F3A8A` | Akzent: kleine Überschriften (Kicker), H3 in Karten, Fokus-Rahmen auf hellem Grund, Schritt „3“ | Buttons, grosse Flächen |
| Navy dunkel | `#13265A` | Hintergrund des Footers | sonst nirgends |
| **Gelb** | `#FFD200` | **nur** der wichtigste Button pro Bildschirm (Text darauf immer `#1A1C24`) | Text, Hintergründe, Deko |

### Neutrale Farben (Text, Hintergründe, Linien)

| Name | Wert | Wofür |
|---|---|---|
| Tinte | `#1A1C24` | Haupt-Textfarbe, Text auf Gelb, Entwurfs-Band oben |
| Text | `#3A3D47` | Fliesstext in Abschnitten und Karten |
| Text leise | `#5B5F6D` | Nebeninfos, Datum, kleine Beschriftungen |
| Seitengrund | `#F6F6F8` | Hintergrund der ganzen Seite |
| Fläche grau | `#F1F1F4` | ruhige Buttons, Info-Kästchen |
| Bild-Platzhalter | `#ECEDF1` | Hintergrund, solange ein Bild lädt |
| Linie | `#E3E4E9` | Rahmen von Karten, Trennlinien, Header-Unterkante |
| Linie Formular | `#858997` | Rahmen von Eingabefeldern (genug Kontrast, siehe unten) |

### Helle Tönungen (für Hinweise und Badges)

| Name | Wert | Wofür |
|---|---|---|
| Rot hell | `#FDE8EA` | Hinweis-Box (z. B. Anmeldung), rote Badges |
| Rot hell Rand | `#F5B8C0` | Rahmen von Erfolgs-/Hinweis-Boxen |
| Gelb hell | `#FFF6CC` | gelbe Badges („3 Plätze frei“), Text darauf `#5E4B00` |
| Text auf Rot | `#FFF1F2` | Einleitungstext im roten Hero |
| Kicker auf Rot | `#FFF0A8` | kleine Überschrift im roten Hero |
| Footer-Text | `#FFE3E6` | Text und Links im Footer |
| Footer leise | `#B4BEDA` | Copyright-Zeile im Footer; Trennlinie dort `#2B3F7A` |

### Kontrast (geprüft)

Text muss sich klar vom Hintergrund abheben (Norm WCAG AA: mindestens 4.5 : 1, grosser Text 3 : 1).

| Kombination | Verhältnis | ok? |
|---|---|---|
| Weiss auf Rot | 5.4 | ✅ |
| Rot auf Seitengrund | 5.0 | ✅ |
| Rot auf Rot hell (Badge) | 4.6 | ✅ knapp, nicht heller machen |
| Kicker-Gelb `#FFF0A8` auf Rot | 4.7 | ✅ knapp |
| Navy auf Weiss | 10.3 | ✅ |
| Text leise auf Weiss | 6.4 | ✅ |
| Tinte auf Gelb | 11.7 | ✅ |
| Gelb auf Rot (als Text) | 3.7 | ❌ verboten für normalen Text |
| Formularrahmen `#858997` auf Weiss | 3.5 | ✅ (der alte Wert `#C5C8D2` hat nur 1.7 ❌) |
| Fokus-Rahmen Navy auf Rot / Footer | 1.9 / 1.4 | ❌ darum dort weisser Fokus-Rahmen |
| Weiss mit Transparenz (80 %) auf Rot | 3.8 | ❌ Text auf Rot nie durchsichtig machen |

**Faustregel:** Auf Rot nur Weiss oder die zwei hellen Töne oben. Gelb nie als Schriftfarbe.

---

## 2. Schriften

- **Space Grotesk** (Gewichte 500, 600, 700): alle Titel H1–H3, grosse Zahlen, Datum in der Trainings-Box.
- **Inter** (Gewichte 400, 500, 600, 700): Fliesstext, Navigation, Buttons, Formulare.
- Beide kommen heute von Google Fonts. (Empfehlung: später selbst hosten, siehe Datenschutz-Hinweis in der Verbesserungsliste.)

### Grössen-Skala

Nur diese Grössen verwenden. „Desktop“ = grosser Bildschirm, „Handy“ = schmaler Bildschirm.

| Stufe | Desktop | Handy | Zeilenabstand | Wofür |
|---|---|---|---|---|
| H1 Start | 76 px | 44 px | 1.02 | nur der grosse Titel auf der Startseite |
| H1 Unterseite | 56 px | 38 px | 1.05 | Titel im roten Kopf der Unterseiten |
| H2 | 48 px | 32 px | 1.08 | Abschnitts-Titel („Das passende Training für dich“) |
| H3 gross | 32 px | 26 px | 1.15 | Titel in grossen Karten/Boxen |
| H3 | 24 px | 22 px | 1.2 | Titel in Karten |
| Einleitung | 20 px | 18 px | 1.5 | Lead-Text unter H1/H2 |
| Text | 16 px | 16 px | 1.55 | normaler Fliesstext, Formularfelder |
| Klein | 15 px | 15 px | 1.5 | Navigation, Buttons, Nebeninfos |
| Mini | 13 px | 13 px | 1.4 | Badges, Feldbeschriftungen, Copyright |
| Kicker | 14 px, GROSS, Abstand 0.12em | gleich | – | kleine Überschrift über H1/H2 |

Weitere Regeln:

- Titel (H1/H2) mit leicht engerem Buchstabenabstand: H1 `-0.03em`, H2 `-0.02em`.
- Gewichte: Text 400, Navigation 500, Buttons und Beschriftungen 600, Titel 700.
- Textzeilen nicht breiter als ca. **680 px** (rund 70 Zeichen), sonst wird es mühsam zu lesen.
- Schweizer Schreibweise: **ss statt ß**, Anführungszeichen « » oder „ “ einheitlich.

---

## 3. Abstände

Alle Abstände stammen aus dieser Reihe (in Pixel):

`4 · 8 · 12 · 16 · 24 · 32 · 48 · 72 · 96`

| Wo | Wert |
|---|---|
| Innerhalb eines Bausteins (Icon ↔ Text, Badge ↔ Badge) | 8–12 |
| Zwischen Karten in einem Raster | 24 |
| Innenabstand einer Karte | 28–32 (Handy: 24) |
| Titel → Inhalt eines Abschnitts | 40–48 |
| Zwischen zwei Abschnitten (oben) | 72 (Hero-nah: 96) |
| Seitenrand links/rechts | 24 |
| Maximale Inhaltsbreite | **1240 px**, zentriert |

---

## 4. Ecken (Radien) und Schatten

| Name | Wert | Wofür |
|---|---|---|
| Klein | 10 px | Formularfelder, Buttons in Formularen |
| Mittel | 14 px | Nummern-Kacheln (1-2-3), Buttons in Karten |
| Gross | 20 px | Karten, Hinweis-Boxen, Trainings-Box |
| Pille | 999 px | Haupt-Buttons, Header-Button, Badges |

**Schatten:** grundsätzlich keiner. Karten heben sich durch weisse Fläche + feine Linie `#E3E4E9` ab.
Einzige Ausnahme: die schwebende Trainings-Box im Hero (`0 20px 50px rgba(0,0,0,.25)`).

---

## 5. Bausteine

### 5.1 Entwurfs-Band (nur solange es ein Mockup ist)
Schmale dunkle Leiste ganz oben (`#1A1C24`, weisse Schrift 13 px) mit dem Hinweis „Entwurf“. Kommt vor dem Livegang weg.

### 5.2 Header (Kopfzeile)
- Weiss, unten feine Linie `#E3E4E9`, Innenabstand 14 px / 24 px.
- Links: rotes Logo `img/logo-red.webp`, 75 × 52 px, verlinkt zur Startseite.
- Mitte: Hauptnavigation, Inter 15 px / 500, rot, 24 px Abstand zwischen den Punkten.
  Reihenfolge: *Neu hier? · Trainings · Events · Mitfahren · News · Verein*.
- **Aktuelle Seite:** fett (700) und 3 px rote Linie unten, plus `aria-current="page"`.
- Rechts: „Login“ (Textlink) und **„Gratis schnuppern“** als roter Pillen-Button.
- Gleicher Header auf jeder Seite. Ausnahme: Das Redaktions-Studio (internes Werkzeug) hat eine schlanke Werkzeug-Kopfzeile.

### 5.3 Hero (roter Seitenkopf)
- Hintergrund Rot, darüber feine weisse Höhenlinien (SVG, 22 % Deckkraft) und rechts angeschnitten die weisse Bildmarke (13 % Deckkraft). Beides rein dekorativ (`aria-hidden`).
- Inhalt: Kicker (`#FFF0A8`) → H1 weiss → Einleitung (`#FFF1F2`, max. 600–680 px breit) → Buttons.
- **Startseite:** gross (Innenabstand 96 px oben), mit gelbem Haupt-Button + weissem Umriss-Button und rechts der weissen Box „Nächstes Training“.
- **Unterseiten:** niedriger (72 px oben, 56 px unten), H1 56 px, meist ohne Buttons.

### 5.4 Abschnittskopf
Immer gleich aufgebaut:
1. Kicker – Navy, 14 px, GROSSBUCHSTABEN, Buchstabenabstand 0.12em
2. H2 – Rot, 48 px
3. optional Einleitung – `#3A3D47`, 19–20 px, max. 680 px breit
4. optional rechts ein Textlink mit Pfeil („Kalender abonnieren →“)

Linksbündig, nicht zentriert.

### 5.5 Karten
Gemeinsam: weiss, 1 px Linie `#E3E4E9`, Ecken 20 px, kein Schatten, Raster mit 24 px Abstand
(`auto-fit`, Mindestbreite 280–300 px → stapelt sich auf dem Handy automatisch).

| Kartentyp | Aufbau |
|---|---|
| **Bild-Karte** (Trainings, Events, News) | Bild oben (Seitenverhältnis 16 : 10, randlos), darunter Badges → H3 (Navy, 24 px) → Text → Textlink/Button |
| **Schritt-Karte** („In drei Schritten“) | Nummern-Kachel 52 × 52 px, Ecken 14 px (1 = Gelb, 2 = Rot, 3 = Navy) → H3 Navy → Text |
| **Hinweis-Box** | Rot hell `#FDE8EA`, ohne Rahmen, Ecken 20 px, Titel in Space Grotesk 22 px rot; für Anmeldung, Erfolgsmeldungen |
| **Listen-Zeile** (Mitfahrten, Beiträge) | Zeile in weisser Karte, Trennlinie `#EEEEF2`, links Infos, rechts Button |

Nicht jede Kartenreihe gleich machen: Eine grosse Karte neben zwei kleinen wirkt lebendiger als drei identische.

### 5.6 Buttons

| Typ | Aussehen | Wann |
|---|---|---|
| **Haupt-Button** | Gelb `#FFD200`, Text `#1A1C24`, 600, Pille, 16 × 28 px Innenabstand | die **eine** wichtigste Aktion pro Bildschirm |
| **Primär** | Rot, Text weiss, 600, Pille (im Header) bzw. Ecken 12 px (in Karten) | normale Aktionen: „Mitfahrt finden“, „Abonnieren“ |
| **Umriss** | 2 px weisser Rand, weisser Text, Pille | Zweitaktion auf rotem Hintergrund |
| **Ruhig** | Grau `#F1F1F4`, Text Tinte, Ecken 12 px | Nebenaktion: „Im Kalender“, „Abbrechen“ |
| **Textlink** | Rot, unterstrichen im Fliesstext, mit „→“ wenn er wegführt | „Alle Events →“ |

Zustände (gelten für alle):
- **Darüberfahren:** Rot → `#A30015`; Gelb → `#F2C200`.
- **Fokus (Tastatur):** 3 px Rahmen mit 2 px Abstand. Nie entfernen.
  Auf hellem Grund **Navy** (`outline: 3px solid #1F3A8A`), auf Rot, Footer und dunklen Flächen **Weiss** (`outline: 3px solid #FFFFFF`).
- **Deaktiviert:** Grau `#E6E6EA`, Text `#636776`, kein Mauszeiger-Wechsel.
- **Mindestgrösse:** 44 px hoch (Daumen!).
- Beschriftung = Verb + was passiert: „Schnuppertraining anmelden“, nicht „Senden“ oder „Hier klicken“.

### 5.7 Formulare
- Beschriftung **über** dem Feld: Inter 13 px, 600, `#3A3D47`. Platzhalter ersetzen nie die Beschriftung.
- Feld: weiss, 1 px Rahmen `#858997`, Ecken 10 px, Innenabstand 12 × 14 px, Schrift 16 px (verhindert Zoom auf dem iPhone).
- Fokus: Navy-Rahmen wie bei Buttons.
- Pflichtfelder mit „(Pflicht)“ oder „(freiwillig)“ kennzeichnen – nur das Seltenere markieren.
- Fehler: Text in Rot unter dem Feld, mit Symbol und klarer Anleitung („Bitte gib eine E-Mail oder Handynummer an.“).
- Erfolg: Hinweis-Box (Rot hell) mit Bestätigung und nächstem Schritt.
- Checkboxen 20 × 20 px, Farbe Rot (`accent-color`).
- Bei jedem Formular ein Satz, was mit den Daten passiert, mit Link zur Datenschutzerklärung.
- Passende `autocomplete`-Angaben setzen (Name, E-Mail, Telefon).

### 5.8 Badges (Etiketten)
Kleine Pillen, 13 px, 600, Innenabstand 6 × 12 px, Ecken 999 px.

| Variante | Farben | Beispiele |
|---|---|---|
| Rot | Grund `#FDE8EA`, Text `#D6001C` | Zielgruppe: „Jugend“, „Erwachsene“, „Kids“ |
| Gelb | Grund `#FFF6CC`, Text `#5E4B00` | Hinweis/Chance: „3 Plätze frei“, „Neu“ |
| Navy | Grund `#E8ECF6`, Text `#1F3A8A` | Status/Art: „Wettkampf“, „Zur Freigabe“ |
| Grau | Grund `#F1F1F4`, Text `#3A3D47` | neutral: „Entwurf“, „Archiv“ |

Höchstens drei Badges pro Karte.

### 5.9 Footer
- Hintergrund Navy dunkel `#13265A`, Text `#FFE3E6`, 15 px, Zeilenabstand 1.7.
- Oben 64 px Abstand; Raster aus 4 Spalten (stapelt sich auf dem Handy):
  1. weisses Logo (116 × 80 px) + Leitsatz,
  2. **Mitmachen**, 3. **Kontakt**, 4. **Für Mitglieder** – Spaltentitel weiss, 600.
- Unten Trennlinie `#2B3F7A`, Zeile mit © · Datenschutz · Impressum in `#B4BEDA`, 13 px.
- Gleicher Footer auf allen öffentlichen Seiten.

---

## 6. Bilder und Icons

- **Fotos zuerst:** echte Trainings, Läufe, Leute aus dem Verein. Natürliches Licht, Bewegung, Wald und Karte im Bild. Keine Stockfotos.
- Einwilligung der Abgebildeten (bei Kindern der Eltern) muss vorliegen.
- Format **WebP**, höchstens 1600 px breit, unter 250 KB. Dateinamen klein und sprechend: `img/training-liestal-2026.webp`.
- Seitenverhältnisse: Karten 16 : 10, Hero/Aufmacher 3 : 2.
- Jedes inhaltliche Bild braucht einen **Alt-Text**, der sagt, was zu sehen ist („Kinder lesen gemeinsam eine OL-Karte“). Reine Deko-Bilder bekommen `alt=""`.
- Die SVG-Illustrationen im Mockup sind Platzhalter, bis Fotos da sind.
- Deko-Motiv: Höhenlinien (wie auf der OL-Karte) und die Bildmarke – sparsam, nur im Hero.
- **Icons:** eine einzige Linien-Icon-Familie (Empfehlung: *Lucide*, 1.75 px Strich, 20–24 px, `currentColor`). **Keine Emojis als Icons.**

---

## 7. Ton der Texte

- Wir **duzen**. Kurz, freundlich, konkret. Für 12-Jährige verständlich, ohne kindisch zu sein.
- Fachbegriffe beim ersten Auftreten kurz erklären (Posten, Badge/SI-Card, Kategorie, Bahnlegung).
- Zahlen und Fakten statt Floskeln: „Mittwoch, 18:00, Gymnasium Liestal“ statt „regelmässig im Raum Liestal“.
- Buttons sagen, was passiert (siehe 5.6).

---

## 8. Barrierefreiheit – Mindeststandard

- Kontrast gemäss Tabelle in Kapitel 1.
- Jede Seite hat genau **eine H1**, Überschriften ohne Sprünge (H2 → H3).
- Ganze Seite mit der Tastatur bedienbar, Fokus immer sichtbar (Farbe je nach Grund, siehe 5.6); „Zum Inhalt springen“-Link als erstes Element.
- Jede Seite hat die Bereiche `<header>`, `<main>` und `<footer>`.
- Jede Seite enthält die Regel `[hidden]{display:none !important}`, damit ausgeblendete Teile wirklich verschwinden.
- Seite funktioniert bei 200 % Zoom und auf 320 px Breite ohne seitliches Scrollen.
- Bewegungen/Animationen nur dezent und mit `prefers-reduced-motion` abschaltbar.
- Meldungen, die per JavaScript erscheinen, mit `role="status"` bzw. `aria-live`.

---

## 9. Checkliste vor dem Veröffentlichen

- [ ] Nur Farben, Grössen und Abstände aus dieser Datei verwendet?
- [ ] Gelb höchstens einmal pro Bildschirm?
- [ ] Header, Footer und Navigation gleich wie auf den anderen Seiten?
- [ ] Bilder als WebP, mit Alt-Text, unter 250 KB?
- [ ] Auf dem Handy angeschaut (schmales Fenster)?
- [ ] Mit Tab-Taste durchgeklickt – Fokus sichtbar?
- [ ] Texte: duzen, ss statt ß, Buttons mit Verb?
- [ ] Datum, Ort, Ansprechperson stimmen?

---

## 10. Für die Technik: Namen der Werte (CSS-Variablen)

Heute stehen die Werte direkt in jedem HTML-Element. Bei der Umsetzung kommen sie in eine
gemeinsame Datei `css/olv.css`, damit eine Änderung überall wirkt. Diese Namen gelten:

```css
:root {
  /* Farben */
  --rot: #D6001C;        --rot-dunkel: #A30015;   --rot-hell: #FDE8EA;  --rot-hell-rand: #F5B8C0;
  --navy: #1F3A8A;       --navy-dunkel: #13265A;  --navy-hell: #E8ECF6;
  --gelb: #FFD200;       --gelb-hover: #F2C200;   --gelb-hell: #FFF6CC; --gelb-hell-text: #5E4B00;
  --weiss: #FFFFFF;      --tinte: #1A1C24;        --text: #3A3D47;      --text-leise: #5B5F6D;
  --grund: #F6F6F8;      --flaeche: #F1F1F4;      --platzhalter: #ECEDF1;
  --linie: #E3E4E9;      --linie-formular: #858997;
  --auf-rot-text: #FFF1F2; --auf-rot-kicker: #FFF0A8;
  --footer-text: #FFE3E6;  --footer-leise: #B4BEDA; --footer-linie: #2B3F7A;
  --deaktiviert: #E6E6EA;  --deaktiviert-text: #636776;

  /* Schriften */
  --schrift-titel: 'Space Grotesk', system-ui, sans-serif;
  --schrift-text: Inter, system-ui, sans-serif;
  --h1-start: clamp(44px, 7vw, 76px);
  --h1: clamp(38px, 5.5vw, 56px);
  --h2: clamp(32px, 4.5vw, 48px);
  --h3-gross: clamp(26px, 3vw, 32px);
  --h3: clamp(22px, 2.2vw, 24px);
  --lead: clamp(18px, 1.6vw, 20px);
  --text-gr: 16px; --klein: 15px; --mini: 13px; --kicker: 14px;

  /* Abstände */
  --a1: 4px; --a2: 8px; --a3: 12px; --a4: 16px; --a5: 24px;
  --a6: 32px; --a7: 48px; --a8: 72px; --a9: 96px;
  --breite: 1240px; --textbreite: 680px;

  /* Ecken und Schatten */
  --r-klein: 10px; --r-mittel: 14px; --r-gross: 20px; --r-pille: 999px;
  --schatten-box: 0 20px 50px rgba(0,0,0,.25);
  --fokus: 3px solid #1F3A8A;        /* auf hellem Grund */
  --fokus-dunkel: 3px solid #FFFFFF; /* auf Rot, Footer, dunklen Flächen */
}
```

---

## Offene Abweichungen im heutigen Mockup

Diese Punkte widersprechen den Regeln oben und werden bei der Umsetzung bereinigt:

- Alle Styles stehen inline in jedem Element → in `css/olv.css` auslagern (siehe Kapitel 10).
- Rahmen der Formularfelder `#C5C8D2` (zu wenig Kontrast) → `#858997`.
- Ecken 12 px und 16 px kommen zusätzlich vor → auf 10 / 14 / 20 / 999 vereinheitlichen.
- Schriftgrössen 17, 18, 19, 21, 26, 28, 30, 36 px kommen vereinzelt vor → auf die Skala in Kapitel 2 runden.
- Zwei fast gleiche Schwarztöne (`#1A1A1A` und `#1A1C24`) → nur noch `#1A1C24`.
- H1 hat eine feste Grösse (76 px) und ist auf dem Handy zu gross → `clamp()` wie in Kapitel 10.
- Fokus-Rahmen ist überall Navy und darum auf Rot und im Footer unsichtbar → dort Weiss.
- `<main>` und „Zum Inhalt springen“ fehlen auf index, mitfahren und news-abo.
- Gelb wird auf allen Seiten mehrfach im selben Bildschirm verwendet (z. B. Start: Hero-Button, Schritt „1“, Anmelde-Button, News-Box; Mitfahren: Umschalter und jedes „Platz anfragen“) → pro Bildschirm nur einmal.
- H3 sind mal Navy, mal Rot, mal Schwarz → in Karten immer Navy.
