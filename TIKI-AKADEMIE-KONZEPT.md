# TIKI AKADEMIE — Konzept für die Scroll-Experience

> Arbeitsstand: Brainstorming-Grundlage. Basiert auf dem „Koisei"-Masterprompt
> (Sakura-River-Scroll-Experience), umgeschrieben auf die Marke der TIKI GmbH,
> Weiden — Technisches Institut für angewandte Künstliche Intelligenz, seit 2017.

---

## 1. Marken-Analyse (extrahiert am 2026-07-05)

Quelle: `tiki-institut.com` (Live-CSS) + Logo `TIKIFINAL2024.png` (Pixel-Analyse).

| Rolle | Wert | Herkunft |
|---|---|---|
| Akzent (Logo) | `#F15443` | dominante Logofarbe |
| Akzent (Web) | `#E8493A` | `--accent` im Live-CSS |
| Ink / Text | `#1C1917` | `--text` im Live-CSS |
| Logo-Anthrazit | `#2E2B2B` | Logo-Pixel |
| Papier hell | `#FAF7F2` | `--bg` |
| Papier warm | `#F2ECE4` | Sektionen |
| Surface | `#FFFFFF` | `--surface` |
| Grün (sekundär) | `#1A8A55` | `--green` (Erfolgs-/Zahlen-Akzent) |

Tonalität der Marke: direkt, selbstbewusst, anti-Buzzword („Kein Pitch"),
Ergebnis-orientiert. Tagline: **„KI kann alles. Nur nicht sich selbst einführen."**

Glücksfall: Das Torii-Rot des Koisei-Prompts (`#C4472F`) entspricht fast dem
Tiki-Akzent. Die gesamte Washi/Ink/Vermilion-Logik des Originals funktioniert
mit den Tiki-Farben ohne Bruch.

---

## 2. Leitidee — drei Kandidaten

### A · „Die Überfahrt" (Empfehlung)

Der Name **Tiki** trägt die Metapher schon in sich: **Kon-Tiki** — die Expedition,
die bewiesen hat, dass die Überfahrt möglich ist. Genau das ist das Versprechen
der Akademie: *Wir machen Ihre Mannschaft bereit für die Überfahrt in die KI-Zukunft.*

- Die Reise: **Hafen im Morgenlicht → offene See → Nachtüberfahrt → Lichter der
  neuen Küste.** Der Tag-zu-Nacht-Übergang des Originals wird zur Überfahrt
  Gegenwart → Zukunft.
- Die drei Ebenen werden zu **drei Decks eines Schiffs**:
  - **Die Brücke** — Management (Kurs, Strategie, Entscheidungen)
  - **Der Maschinenraum** — Entwickler (Antrieb, 3× Geschwindigkeit)
  - **Das Deck** — die Mannschaft (jeder Handgriff zählt)
- „Mannschaft" (das Wort des Auftraggebers!) ist im Schiffskontext wörtlich.
- Art Direction bleibt nahe am Original: **Ukiyo-e / Holzschnitt-Ästhetik
  funktioniert für See-Motive perfekt** (Hokusais Große Welle ist *das*
  Holzschnitt-Bild überhaupt). Die **korallrote Sonne** ersetzt das Torii als
  wiederkehrendes Markenzeichen — und ist exakt `#E8493A`.
- Partikel: Sakura-Blüten → **Gischt/Papierfragmente** am Tag, nachts
  **Biolumineszenz/Sternenfunken** in Koralle-Amber, aufwärts treibend.

### B · „Vom Papier zum Licht" (abstrakt-minimal)

Keine Szenerie, reine Material-Metamorphose: Papier, Tusche, Linienraster →
aufglühende Punkte, Signale, Netze. Näher an der bestehenden, nüchternen
Tiki-Website. Weniger emotional, dafür null Kitsch-Risiko. Die drei Ebenen
werden als drei typografische Kapitel erzählt.

### C · „Werkhalle → Zukunftsfabrik" (Mittelstands-realistisch)

Reise durch ein fiktives mittelständisches Unternehmen (passt zu Referenzen wie
Zollner, Krones, Bosch): Empfang → Führungsetage → Entwicklung → Halle. Der
Dissolve zeigt dieselbe Halle heute vs. KI-augmentiert. Am konkretesten fürs
Zielpublikum, aber visuell am schwersten konsistent zu generieren.

**Empfehlung: A.** Es ist ownable (der Firmenname!), trägt die Drei-Ebenen-Story
strukturell, erlaubt die stärkste Scroll-Dramaturgie (Tag→Nacht = Überfahrt)
und bleibt am nächsten an der bewährten Koisei-Mechanik.

---

## 3. Seitenstruktur (7 Sektionen, gemappt auf Koisei)

| # | Koisei | Tiki Akademie („Die Überfahrt") |
|---|---|---|
| 0 | Preloader | Papier-Bg, korallrote Sonne (SVG-Kreis) über **TIKI AKADEMIE**, Tracking-in, echte Ladeleiste |
| 1 | Hero „Where Petals Drift" | **„Machen Sie Ihre Mannschaft *bereit* für die Überfahrt."** Hafen/See im Morgenlicht als WebGL-Plane mit Wasser-Ripple-Shader, Gischt-Partikel |
| 2 | Manifesto „A River Remembers" | **„Seit neun Jahren kartieren wir dieses Meer."** Institut seit 2017, kein Pitch. Inline-Bild-Tokens in der Headline. Zahlen-Counter: `9 Jahre` / `seit 2017` / `3× schneller` / `−30 % Kosten` |
| 3 | Scroll-Film I | **„Das Ablegen"** — 12s-Film, scroll-gescrubbt: Hafen verlassen, offene See. 3 Kapitel: `DER ENTSCHLUSS` / `DAS ABLEGEN` / `OFFENE SEE` |
| 4 | Horizontal-Galerie „Stations" | **„Drei Decks, eine Crew"** — 3 Karten horizontal gepinnt: `01 Die Brücke` (Management) / `02 Der Maschinenraum` (Entwickler) / `03 Das Deck` (Mannschaft). Outlined-Zahlen füllen sich in Viewport-Mitte mit Ink |
| 5 | Day-to-Night-Metamorphose | **„Die Nacht der Überfahrt"** — Papier `#FAF7F2` → Ink `#1C1917`, Dissolve-Shader (Perlin-Noise) Tagesmeer → Sternenmeer. Copy: „Die Zukunft kommt nicht. Man *fährt* ihr entgegen." Partikel kippen: Gischt → Biolumineszenz, aufwärts |
| 6 | Scroll-Film II (Nacht) | **„Die Ankunft"** — Nachtfahrt, Lichter der neuen Küste. Schluss-Quote gehalten auf letzten 15 %: **„KI kann alles. Nur nicht sich selbst einführen."** — *Dafür gibt es die Tiki Akademie.* |
| 7 | Footer | Zurück zu Papier (Morgengrauen). CTA **„Kommen Sie an *Bord*"** mit magnetischem Koralle-Kreisbutton. Riesiger Wortmarken-Baseline-Block **TIKI AKADEMIE**, Partikel setzen sich auf die Lettern. Unten: `© 2026 Tiki GmbH — Weiden i.d.OPf.` / `Gegenwart → Zukunft` |

Die drei Ebenen tauchen zweimal auf: strukturell in Sektion 4 (Galerie) und
inhaltlich in den Filmkapiteln — Management entscheidet (Film I, Kap. 1),
Entwickler treiben an, Mannschaft segelt.

---

## 4. Design-System (Mapping Koisei → Tiki)

```css
:root {
  --washi:        #FAF7F2;  /* war #F1E9DE — Tiki --bg */
  --washi-warm:   #F5EFE6;  /* Hero-Himmel-Wash */
  --washi-deep:   #F2ECE4;  /* Gradient-Partner, Tiki-Sektionsfarbe */
  --sand:         #EBDFCE;  /* Kartenfüllung */
  --river-stone:  #C3BDB4;  /* gedecktes Wassergrau */
  --ink:          #1C1917;  /* Tiki --text; Nacht-Bg-Basis */
  --night:        #201B17;  /* Nachtsektion */
  --night-deep:   #14100D;  /* Nacht-Vignette */
  --cream-text:   #F2EDE5;  /* Text auf dunkel */
  --spray:        #D9D2C7;  /* war --sakura: Gischt/Papier-Partikel Tag */
  --spray-deep:   #BFB6A9;  /* Partikel-Schatten */
  --vermilion:    #E8493A;  /* DIE Markenfarbe — Sonne, Hover, CTA, Ticks */
  --lantern:      #F0A868;  /* Nacht-Glow: Koralle Richtung Amber gezogen */
  --seagreen:     #1A8A55;  /* Tiki-Grün, NUR für Erfolgszahlen/Checks */
}
```

Regeln wie im Original: `--vermilion` nur in kleinen Dosen (Sonnen-Mark,
Link-Underlines, Section-Ticks, EIN CTA). Ränder 1px Ink bei 12–15 %.

**Typografie** (Vorschlag, Option 1): Original beibehalten —
`Cormorant Garamond` Display-Serif (Institut-Gravitas, gemischte Kursive:
„Machen Sie Ihre Mannschaft ***bereit***") + `Space Grotesk` UI.
Option 2 (technischer): Display auch grotesk, z. B. `Instrument Sans` /
`General Sans` — näher an der Tiki-Hauptseite, weniger poetisch.
Vertikale Kanji-Streifen des Originals → vertikale Mikro-Typo:
`ANGEWANDTE KÜNSTLICHE INTELLIGENZ · WEIDEN · EST. 2017`.

**Textur:** Filmkorn-Overlay, Holzschnitt-Passepartout-Rahmen (1px, 10px
Offset) und Papier-Vignetten bleiben 1:1 erhalten — sie tragen die
Ukiyo-e-Anmutung.

---

## 5. Signature-Elemente

- **Partikelsystem** (three.js InstancedMesh, 380/120 Instanzen): Tag =
  Gischt-/Papierfragmente in `--spray`, abwärts treibend mit Curl-Noise,
  Maus-Impuls. Nacht = Biolumineszenz-Funken in `--lantern`, aufwärts.
  Im Footer setzen sie sich auf die Wortmarke.
- **Korallrote Sonne** als Markenzeichen überall dort, wo Koisei das Torii
  hat: Preloader, Nav-Mark, Section-Ticks. Im Hero kann sie als flacher
  Kreis im Bild stehen (Hokusai-Sonne) — Logo und Bildwelt verschmelzen.
- **Dissolve-Shader** (Perlin-Threshold) für Tag→Nacht = Gegenwart→Zukunft.
- **Scroll-Scrubbed Videos** mit gelerptem `currentTime`, Fallback
  Canvas-Frame-Sequenz falls Video-Generierung (Veo) nicht klappt.

---

## 6. Asset-Plan (Google-Bildgenerierung, API-Key folgt)

Konsistente Art Direction über EIN Prompt-Präfix für alle Assets:

> *"Japanese ukiyo-e woodblock print style, flat color planes, visible paper
> grain, limited palette: warm cream paper #FAF7F2, warm black ink #1C1917,
> muted taupe #C3BDB4, one coral-red accent #E8493A (sun/signals only),
> night scenes on #201B17 with amber glow #F0A868. No text, no watermark,
> 16:9, cinematic composition."*

| Key | Motiv | Einsatz |
|---|---|---|
| `HERO_SEA` | Hafen/Küste im Morgenlicht, ruhige See, korallrote Sonne tief | Hero-WebGL-Plane |
| `BRIDGE_DECK` | Brücke/Steuerstand, Kartentisch, Horizont | Karte 01 Management |
| `ENGINE_ROOM` | Maschinenraum, Zahnräder/Antrieb, warmes Arbeitslicht | Karte 02 Entwickler |
| `OPEN_DECK` | Deck mit Crew-Silhouetten, Taue, Wind | Karte 03 Mannschaft |
| `DAY_SEA` | Offene See am Tag (Dissolve-Quelle) | Sektion 5 |
| `NIGHT_SEA` | Dieselbe Komposition bei Nacht, Sterne + Biolumineszenz (Dissolve-Ziel) | Sektion 5 |
| `ARRIVAL_LIGHTS` | Lichter einer Küste bei Nacht | Sektion 6 / Inline-Token |
| `SCROLL_FILM_1` | 12s: Hafen → Ablegen → offene See (Veo, keyframe-dicht) | Sektion 3 |
| `SCROLL_FILM_2` | 12s: Nachtfahrt → Küstenlichter (Veo) | Sektion 6 |

Video-Fallback: pro Film 120–180 Einzelframes generieren/interpolieren und als
Canvas-Sequenz scrubben — robuster als Video-Seeking, aber mehr Assets.

---

## 7. Technik & Repo

- Stack unverändert zum Original: **Vanilla HTML/CSS/JS, three.js r160+,
  GSAP 3 + ScrollTrigger, Lenis** (lerp 0.08). Kein Framework.
- Performance-/Responsive-/Reduced-Motion-Regeln des Originals (§13–14)
  werden übernommen.
- Ablage: eigenes Verzeichnis **`akademie/`** in diesem Repo (das Repo
  enthält aktuell das Moltboard-Projekt; nichts davon wird angefasst),
  Assets unter `akademie/assets/`.
- Branch: `claude/tiki-akademie-concept-63hbvo`.

---

## 8. Offene Fragen (Brainstorming)

1. **Leitidee:** A „Die Überfahrt" (Empfehlung), B abstrakt, C Werkhalle —
   oder eine Mischung?
2. **Typo:** Editorial-Serif wie Koisei (Cormorant) oder technischer Grotesk
   näher an der Hauptseite?
3. **Ansprache:** „Sie" (wie tiki-institut.com) oder „ihr/du"?
4. **Filme:** Veo-Videogenerierung versuchen oder gleich Frame-Sequenzen
   planen?
5. **Inhalte:** Gibt es konkrete Akademie-Angebote (Formate, Dauer, Preise,
   Termine), die als Sektion rein sollen, oder bleibt es eine reine
   Marken-/Lead-Seite mit Kontakt-CTA?
