/**
 * MeanduneIcons — Zeichenwerkzeuge im modernen iPad-App-Stil
 *
 * Design-Regeln (in allen Icons hart eingehalten):
 *  - 24 × 24 Raster, Inhalt innerhalb 2..22 (≈80 % Fläche, Apple-HIG-Empfehlung)
 *  - EINE Strichstärke (1.7) für jedes Element, keine Füllungen, keine Effekte
 *  - alle Enden und Ecken rund (stroke-linecap/linejoin: round)
 *  - Perspektive der Stift-Familie: Spitze immer unten-links (45°)
 *  - gleiche Detailtiefe, gleicher optischer Abstand zum Rand
 */

export const STROKE = 1.7;

/** Optische Zentrierung: [dx, dy] in Rastereinheiten, pro Icon feinjustiert. */
export const SHIFTS = {
  pen: [0.8, -1.2],
  ballpoint: [0.8, -1.2],
  'fountain-pen': [0.8, -1.2],
  brush: [0.8, -1.2],
  highlighter: [0.8, -1.2],
  'colored-pencil': [0.8, -1.2],
  tape: [0, -0.6],
  laser: [-0.5, -0.3],
  'eraser-stroke': [0.8, -0.9],
  'eraser-partial': [0, -0.6],
  'eraser-mask': [0, -2.2],
  'lasso-freehand': [0.5, -1.4],
  'lasso-box': [0, 0],
  shapes: [0, -1.0],
  text: [0, -0.5],
  accessories: [0, 0],
  plus: [0, 0],
  undo: [0, -0.5],
  redo: [0, -0.5],
};

/** Icon-Body inklusive optischer Verschiebung. */
export function bodyOf(icon) {
  const s = SHIFTS[icon.id] || [0, 0];
  if (!s[0] && !s[1]) return icon.body;
  return `<g transform="translate(${s[0]} ${s[1]})">${icon.body}</g>`;
}
export const GRID = 24;

/* ---------- Geometrie-Helfer ---------- */

const n2 = (v) => Math.round(v * 100) / 100;
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const vadd = (a, b) => [a[0] + b[0], a[1] + b[1]];
const mul = (a, k) => [a[0] * k, a[1] * k];
const len = (a) => Math.hypot(a[0], a[1]);
const norm = (a) => mul(a, 1 / len(a));
const dot = (a, b) => a[0] * b[0] + a[1] * b[1];

/** Geschlossene, organisch wirkende Schlaufe (Catmull-Rom → Bézier). */
export function blob(points) {
  const n = points.length;
  const p = (i) => points[(i + n) % n];
  let d = `M${p(0)[0]} ${p(0)[1]}`;
  for (let i = 0; i < n; i++) {
    const p0 = p(i - 1);
    const p1 = p(i);
    const p2 = p(i + 1);
    const p3 = p(i + 2);
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${n2(c1[0])} ${n2(c1[1])} ${n2(c2[0])} ${n2(c2[1])} ${p2[0]} ${p2[1]}`;
  }
  return d + 'Z';
}

/** Punkte auf einem Ring mit variierenden Radien (für handgezeichnete Formen). */
export function ring(cx, cy, radii) {
  return radii.map(([deg, r]) => {
    const a = (deg * Math.PI) / 180;
    return [n2(cx + r * Math.cos(a)), n2(cy - r * Math.sin(a))];
  });
}

/** Abgerundetes Vieleck mit echter Eckenrundung (Bögen, kein Quadratik-Fake). */
export function roundedPoly(points, r) {
  const n = points.length;
  let area = 0;
  for (let i = 0; i < n; i++) {
    const a = points[i];
    const b = points[(i + 1) % n];
    area += a[0] * b[1] - b[0] * a[1];
  }
  const sweep = area > 0 ? 1 : 0;
  let d = '';
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const v1 = norm(sub(p0, p1));
    const v2 = norm(sub(p2, p1));
    const ang = Math.acos(Math.min(1, Math.max(-1, dot(v1, v2))));
    const t = Math.min(r / Math.tan(ang / 2), len(sub(p0, p1)) / 2);
    const a = vadd(p1, mul(v1, t));
    const b = vadd(p1, mul(v2, t));
    d += `${i === 0 ? 'M' : 'L'}${n2(a[0])} ${n2(a[1])}A${r} ${r} 0 0 ${sweep} ${n2(b[0])} ${n2(b[1])}`;
  }
  return d + 'Z';
}

/**
 * Stift-Baukasten.
 * Lokales System: Spitze bei (0,0), Körper nach oben (-y).
 * translate + rotate(45)  →  Spitze unten-links, Körper oben-rechts.
 */
const pen = (tx, ty, inner) =>
  `<g transform="translate(${tx} ${ty}) rotate(45)">${inner}</g>`;

const TIP = [4.9, 19.5]; // gemeinsame Spitzenposition der Stift-Familie

const icons = [];
const add = (icon) => icons.push(icon);

/* ============================================================
   A · Stift und seine Werkzeuge
   ============================================================ */

// 01 · Stift (allgemein) — neutraler Zeichenstift
add({
  id: 'pen',
  name: 'Stift (allgemein)',
  group: 'stift',
  body: pen(
    ...TIP,
    `<path d="M0 0 L1.7 -3.0 V-16.2 A1.7 1.7 0 0 1 -1.7 -16.2 V-3.0 Z"/>
     <path d="M-1.7 -3.0 H1.7"/>`,
  ),
});

// 02 · Kugelschreiber — Klicker oben, feine Nadelspitze
add({
  id: 'ballpoint',
  name: 'Kugelschreiber',
  group: 'stift',
  body: pen(
    ...TIP,
    `<path d="M0 0 L0.62 -3.2 L2.35 -4.8 V-12.9 H-2.35 V-4.8 Z"/>
     <path d="M-2.35 -4.8 H2.35"/>
     <path d="M-1.05 -12.9 V-15.4 A1.05 1.05 0 0 1 1.05 -15.4 V-12.9"/>`,
  ),
});

// 03 · Füller — Feder mit Schlitz, Schultern breiter als der Schaft
add({
  id: 'fountain-pen',
  name: 'Füller',
  group: 'stift',
  body: pen(
    ...TIP,
    `<path d="M0 0 L1.55 -1.9 L2.95 -4.4 L2.35 -6.4 V-14.4 A2.35 2.35 0 0 1 -2.35 -14.4 V-6.4 L-2.95 -4.4 L-1.55 -1.9 Z"/>
     <path d="M0 -1.5 V-4.1"/>`,
  ),
});

// 04 · Pinsel — runder Haarkopf mit stumpfer Spitze, schmale Zwinge
add({
  id: 'brush',
  name: 'Pinsel',
  group: 'stift',
  body: pen(
    ...TIP,
    `<path d="M-1.2 0.3 C-3.0 -1.4 -3.7 -4.0 -3.7 -6.6 H3.7 C3.7 -4.0 3.0 -1.4 1.2 0.3 Q0 1.5 -1.2 0.3 Z"/>
     <path d="M-2.1 -6.6 V-10.6 H-1.35 V-16.6 A1.35 1.35 0 0 1 1.35 -16.6 V-10.6 H2.1 V-6.6"/>
     <path d="M0 -6.6 V-9.0"/>`,
  ),
});

// 05 · Textmarker — breiter Körper, keilförmige Meißelspitze
add({
  id: 'highlighter',
  name: 'Textmarker',
  group: 'stift',
  body: pen(
    ...TIP,
    `<path d="M-3.2 -9.6 V-13.8 A1.6 1.6 0 0 1 -1.6 -15.4 H1.6 A1.6 1.6 0 0 1 3.2 -13.8 V-9.6"/>
     <path d="M-3.2 -9.6 L-2.0 -1.7 L2.1 -3.4 L3.2 -9.6"/>
     <path d="M-3.2 -9.6 H3.2"/>`,
  ),
});

// 06 · Buntstift — angespitzte Mine, Holzabsatz, Farbband
add({
  id: 'colored-pencil',
  name: 'Buntstift',
  group: 'stift',
  body: pen(
    ...TIP,
    `<path d="M0 0 L0.95 -2.2 L2.55 -5.7 V-15.3 H-2.55 V-5.7 L-0.95 -2.2 Z"/>
     <path d="M-0.95 -2.2 H0.95"/>
     <path d="M-2.55 -13.4 H2.55"/>`,
  ),
});

// 07 · Klebebandrolle — gewickelte Rolle mit losem Ende
add({
  id: 'tape',
  name: 'Klebebandrolle',
  group: 'stift',
  body: `<path d="M16.7 12.6 A6.2 6.2 0 1 1 10.5 6.4 A4.7 4.7 0 1 1 10.5 15.8 A3.3 3.3 0 1 1 10.5 9.6 A2.1 2.1 0 1 1 10.5 13.6"/>
     <path d="M16.7 12.6 C18.3 13.6 19.2 15.2 19.5 16.8"/>`,
});

// 08 · Laserpointer — Gerät, Strahl, Lichtpunkt
add({
  id: 'laser',
  name: 'Laserpointer',
  group: 'stift',
  body:
    pen(
      ...TIP,
      `<path d="M0 0 L1.15 -1.5 V-7.4 A1.15 1.15 0 0 1 -1.15 -7.4 V-1.5 Z"/>
       <path d="M-1.15 -1.5 H1.15"/>`,
    ) +
    `<path d="M12.6 12.8 L17.5 7.9"/>
     <circle cx="19.1" cy="6.3" r="1.25"/>`,
});

/* ============================================================
   B · Radiergummi — drei Arbeitsweisen
   ============================================================ */

const eraser = (x, y, deg, w = 10.2, h = 4.6, cut = 3.0) =>
  `<g transform="translate(${x} ${y}) rotate(${deg})">
     <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="1.1"/>
     <path d="M${cut} ${-h / 2} V${h / 2}"/>
   </g>`;

// 09 · Ganze Linie: Strich endet unter dem Radierer
add({
  id: 'eraser-stroke',
  name: 'Radierer (ganz)',
  group: 'radierer',
  body: `<path d="M2.8 17.2 H9.8"/>
     ${eraser(13.9, 12.2, -19)}`,
});

// 10 · Teilstück: Lücke mitten im Strich
add({
  id: 'eraser-partial',
  name: 'Radierer (Teil)',
  group: 'radierer',
  body: `<path d="M2.8 17.2 H11.0 M16.6 17.2 H21.2"/>
     ${eraser(13.6, 11.6, -19)}`,
});

// 11 · Präzision / Maske: rundes Loch in der Linie, gestrichelte Maskenkante
add({
  id: 'eraser-mask',
  name: 'Radierer (Maske)',
  group: 'radierer',
  body: `<path d="M2.8 17.4 H10.0 M14.0 17.4 H21.2"/>
     <circle cx="12" cy="17.4" r="2.0"/>
     <g transform="translate(15.1 12.8) rotate(-45)">
       <rect x="-3.6" y="-1.6" width="7.2" height="3.2" rx="0.95"/>
       <path d="M1.9 -1.6 V1.6"/>
     </g>`,
});

/* ============================================================
   C · Auswahl
   ============================================================ */

// 12 · Freihandlasso — ovale Schlaufe, Seil kreuzt sich unten links
add({
  id: 'lasso-freehand',
  name: 'Freihandlasso',
  group: 'auswahl',
  body: `<path d="M5.0 13.4
              C4.6 9.6 7.8 6.2 12.2 6.1
              C16.6 6.0 20.0 8.8 20.0 12.4
              C20.0 16.0 16.8 18.6 12.6 18.6
              C9.6 18.6 7.0 17.2 6.2 15.0
              C5.6 17.2 4.4 19.2 2.6 20.8"/>`,
});

// 13 · Boxlasso — laufende Ameisen
add({
  id: 'lasso-box',
  name: 'Boxlasso',
  group: 'auswahl',
  body: `<rect x="3.9" y="4.9" width="16.2" height="14.2" rx="2" stroke-dasharray="2.4 2.4" stroke-linecap="butt"/>`,
});

// 14 · Formen — abgerundetes Dreieck
add({
  id: 'shapes',
  name: 'Formen (Dreieck)',
  group: 'auswahl',
  body: `<path d="${roundedPoly(
    [
      [12, 3.9],
      [20.9, 19.5],
      [3.1, 19.5],
    ],
    2.6,
  )}"/>`,
});

/* ============================================================
   D · Text, Zubehör, Plus, Verlauf
   ============================================================ */

// 15 · Text
add({
  id: 'text',
  name: 'Text',
  group: 'werkzeug',
  body: `<path d="M5.6 5.6 H18.4 M12 5.6 V19.2"/>`,
});

// 16 · Zubehör — Werkzeugkasten (öffnet Lineal, Zoom, Zeitmesser, Schreibhilfen …)
add({
  id: 'accessories',
  name: 'Zubehör',
  group: 'werkzeug',
  body: `<g transform="translate(12 12) rotate(-38)">
      <rect x="-9.6" y="-3.1" width="19.2" height="6.2" rx="1.4"/>
      <path d="M-5.6 -3.1 V-0.7 M-2.0 -3.1 V-1.7 M1.6 -3.1 V-0.7 M5.2 -3.1 V-1.7"/>
    </g>`,
});

// 17 · Plus
add({
  id: 'plus',
  name: 'Plus',
  group: 'werkzeug',
  body: `<path d="M12 5.2 V18.8 M5.2 12 H18.8"/>`,
});

// 18 · Rückgängig
add({
  id: 'undo',
  name: 'Rückgängig',
  group: 'werkzeug',
  body: `<path d="M8.4 5.4 L4.4 9.4 L8.4 13.4"/>
     <path d="M4.4 9.4 H14.4 A5.1 5.1 0 0 1 14.4 19.6 H10.2"/>`,
});

// 19 · Vorgängig — exakte Spiegelung von "Rückgängig"
add({
  id: 'redo',
  name: 'Vorgängig',
  group: 'werkzeug',
  body: `<g transform="translate(24 0) scale(-1 1)">
      <path d="M8.4 5.4 L4.4 9.4 L8.4 13.4"/>
      <path d="M4.4 9.4 H14.4 A5.1 5.1 0 0 1 14.4 19.6 H10.2"/>
    </g>`,
});

export default icons;
export { icons };
