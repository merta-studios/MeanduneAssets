/**
 * Baut aus src/icons.mjs alle Ausgabedateien:
 *   icons/*.svg            einzelne Icons (24×24, weiß, transparent)
 *   MeanduneIcons.svg      komplettes Raster als SVG
 *   previews/*.png         Raster als PNG (transparent / dunkel / benannt) + Einzel-PNGs
 *
 * Aufruf: node scripts/build.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import icons, { STROKE, bodyOf } from '../src/icons.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = { icons: path.join(ROOT, 'icons'), previews: path.join(ROOT, 'previews') };
for (const d of Object.values(OUT)) fs.mkdirSync(d, { recursive: true });

const FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';
const WHITE = '#FFFFFF';

/* ---------- SVG-Bausteine ---------- */

export function iconSvg(icon) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <g stroke="${WHITE}" stroke-width="${STROKE}" stroke-linecap="round" stroke-linejoin="round">${bodyOf(icon)}</g>
</svg>`;
}

const placed = (icon, x, y, size) =>
  `<g transform="translate(${x} ${y}) scale(${size / 24})">
     <g stroke="${WHITE}" stroke-width="${STROKE}" stroke-linecap="round" stroke-linejoin="round">${bodyOf(icon)}</g>
   </g>`;

function render(svg, file, width, background) {
  const r = new Resvg(svg, {
    fitTo: { mode: 'width', value: width },
    background,
    font: { loadSystemFonts: false, fontFiles: [FONT] },
  });
  fs.writeFileSync(file, r.render().asPng());
}

/* ---------- 1) Einzeldateien ---------- */

for (const icon of icons) {
  fs.writeFileSync(path.join(OUT.icons, `${icon.id}.svg`), iconSvg(icon) + '\n');
  render(iconSvg(icon), path.join(OUT.previews, `${icon.id}.png`), 96, null);
}

/* ---------- 2) Raster ---------- */

const COLS = 5;
const ROWS = Math.ceil(icons.length / COLS);
const CELL = 128;
const ICON = 84;
const PAD = 30;

function sheet({ labels = false } = {}) {
  const labelH = labels ? 26 : 0;
  const w = COLS * CELL + 2 * PAD;
  const h = ROWS * (CELL + labelH) + 2 * PAD;
  let body = '';
  icons.forEach((icon, i) => {
    const c = i % COLS;
    const r = Math.floor(i / COLS);
    const inRow = Math.min(COLS, icons.length - r * COLS);
    const x = PAD + c * CELL + ((COLS - inRow) * CELL) / 2;
    const y = PAD + r * (CELL + labelH);
    body += placed(icon, x + (CELL - ICON) / 2, y + (CELL - ICON) / 2, ICON);
    if (labels) {
      body += `<text x="${x + CELL / 2}" y="${y + CELL + 17}" text-anchor="middle" font-family="DejaVu Sans" font-size="13" fill="#7C8698">${icon.name}</text>`;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
}

const grid = sheet();
fs.writeFileSync(path.join(ROOT, 'MeanduneIcons.svg'), grid + '\n');
render(grid, path.join(OUT.previews, 'raster-1440-transparent.png'), 1440);
render(grid, path.join(OUT.previews, 'raster-1440-dunkel.png'), 1440, '#141619');
render(grid, path.join(OUT.previews, 'raster-1440-benannt.png'), 1440, '#141619');
render(sheet({ labels: true }), path.join(OUT.previews, 'raster-1440-benannt.png'), 1440, '#141619');
render(grid, path.join(OUT.previews, 'raster-2880-transparent.png'), 2880);

console.log(`OK · ${icons.length} Icons · Raster ${COLS}×${ROWS}`);
