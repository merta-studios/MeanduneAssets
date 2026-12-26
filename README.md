# MeanduneIcons

Icon-Set für die Werkzeugleiste einer iPad-Zeichen-App: **19 Icons**, weiß auf transparentem
Hintergrund, im Stil moderner iPad-Apps (Apple-HIG / SF-Symbols-Logik).

![Raster](previews/raster-1440-dunkel.png)

---

## Design-Regeln

Alle Icons folgen denselben Regeln — das ist der Grund, warum das Set als Reihe funktioniert:

| Regel | Wert |
| --- | --- |
| Raster | 24 × 24, Inhalt innerhalb 2–22 (≈ 80 % Fläche) |
| Strichstärke | **1,7** — überall identisch, auch bei gestrichelten Linien |
| Enden / Ecken | `stroke-linecap: round`, `stroke-linejoin: round` |
| Füllung | keine (`fill: none`), keine Effekte, keine Verläufe |
| Farbe | `#FFFFFF` (weiß), Hintergrund transparent |
| Perspektive | Stift-Familie zeigt mit der Spitze immer nach unten-links (45°) |
| Zentrierung | jedes Icon optisch auf die Rastermitte justiert (`SHIFTS` in `src/icons.mjs`) |

---

## Die Icons

### Stift und seine Werkzeuge (8)

| Datei | Icon | Bedeutung |
| --- | --- | --- |
| `pen.svg` | Stift | Allgemeiner Stift / Standardwerkzeug |
| `ballpoint.svg` | Kugelschreiber | Klickmechanik oben, feine Nadelspitze |
| `fountain-pen.svg` | Füller | Feder mit Schlitz, Schultern breiter als der Schaft |
| `brush.svg` | Pinsel | Breiter Haarkopf, schmale Zwinge, dünner Griff |
| `highlighter.svg` | Textmarker | Breiter Körper, keilförmige Meißelspitze |
| `colored-pencil.svg` | Buntstift | Angespitzte Mine, Holzabsatz, Farbband |
| `tape.svg` | Klebebandrolle | Gewickelte Rolle mit losem, abstehendem Ende |
| `laser.svg` | Laserpointer | Gerät, Strahl, Lichtpunkt |

### Radiergummi (3)

| Datei | Icon | Bedeutung |
| --- | --- | --- |
| `eraser-stroke.svg` | Ganze Linie | Der Strich endet unter dem Radierer → ganze Linie weg |
| `eraser-partial.svg` | Teilstück | Lücke mitten im Strich → Teil einer Linie weg |
| `eraser-mask.svg` | Maske / präzise | Kleiner Radierer stanzt ein rundes Loch in die Linie |

### Auswahl (3)

| Datei | Icon | Bedeutung |
| --- | --- | --- |
| `lasso-freehand.svg` | Freihandlasso | Offene Schlaufe, die ins Seil übergeht |
| `lasso-box.svg` | Boxlasso | Gestricheltes Rechteck („laufende Ameisen“, 45°) |
| `shapes.svg` | Formen | Abgerundetes Dreieck (echte Eckenrundung, Radius 2,6) |

### Werkzeuge (5)

| Datei | Icon | Bedeutung |
| --- | --- | --- |
| `text.svg` | Text | „T“ mit runden Enden |
| `accessories.svg` | Zubehör | Lineal mit Teilstrichen → öffnet Lineal, Zoom, Zeitmesser, Schreibhilfen … |
| `plus.svg` | Plus | Öffnet seltene Extras: Tabellen, Graphen, Mathe, Mindmaps, Diagramme … |
| `undo.svg` | Rückgängig | Pfeil nach links, U-Turn |
| `redo.svg` | Vorgängig | Exakte Spiegelung von `undo` |

---

## Dateien

```
icons/                      19 × SVG, 24×24, weiß auf transparent
MeanduneIcons.svg           komplettes Raster (5 × 4) als SVG
previews/
  raster-1440-transparent.png   Raster, weiß auf transparent (1440 px)
  raster-2880-transparent.png   Raster, 2× (2880 px, für Retina/Print)
  raster-1440-dunkel.png        Raster auf dunklem Hintergrund (nur zur Ansicht)
  raster-1440-benannt.png       Raster mit Beschriftungen (nur zur Übersicht)
  <icon>.png                     jedes Icon einzeln, 96 px, transparent
src/icons.mjs               Quelle: Geometrie aller Icons + Design-Parameter
scripts/build.mjs           erzeugt SVG, Raster und PNGs
```

---

## Verwendung

**Einzelnes Icon einbinden**

```html
<img src="icons/brush.svg" width="24" height="24" alt="Pinsel">
```

**Farbe anpassen** – die Icons sind bewusst auf `#FFFFFF` ausgelegt. Für Theme-Farben in der
SVG-Datei `stroke="#FFFFFF"` durch `stroke="currentColor"` ersetzen (oder im Build in
`scripts/build.mjs` ändern) und die Farbe per CSS setzen:

```css
.toolbar-icon { color: #fff; }
```

**Größeneinsatz** – das Set ist für 22–28 pt in einer Toolbar gezeichnet und bleibt durch die
24er-Rasterung bei 24/48/72 px pixelgenau. Auf dem iPad (2×/3×) immer die SVG-Variante nutzen.

---

## Neu bauen

```bash
npm install          # nur @resvg/resvg-js (SVG → PNG)
node scripts/build.mjs
```

Die Geometrie steht in `src/icons.mjs`. Jedes Icon ist ein SVG-`body` (Pfade ohne
`<svg>`-Rahmen); `<g transform="translate(...) rotate(45)">` ist der Stift-Baukasten:
lokale Koordinaten mit der Spitze bei `(0,0)`, Körper nach oben — dadurch sitzen alle Stifte
exakt im gleichen Winkel und an der gleichen Spitze.
