// Generates on-brand placeholder images for a case so the image pipeline is exercised
// before real exports exist. Usage: node scripts/make-placeholders.mjs
// Replace the files in src/assets/cases/<case>/ with real exports (same names) later.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const out = 'src/assets/cases/interstack';
mkdirSync(out, { recursive: true });

const items = [
  {
    name: 'cover',
    w: 2400,
    h: 1350,
    bg: '#48C962',
    ink: '#0B2410',
    label: 'Interstack — brand world (replace with hero export / video poster)',
  },
  {
    name: 'overview',
    w: 2400,
    h: 1350,
    bg: '#E3EEE5',
    ink: '#1E3A25',
    label: 'Product in context',
  },
  { name: 'jtbd', w: 1200, h: 1500, bg: '#EAF1EC', ink: '#1E3A25', label: 'Research — JTBD cards' },
  {
    name: 'positioning',
    w: 1200,
    h: 1500,
    bg: '#E1EBF4',
    ink: '#1B2B3D',
    label: 'Positioning — 3C + archetypes',
  },
  {
    name: 'screens',
    w: 2400,
    h: 1350,
    bg: '#F1F5F2',
    ink: '#1E3A25',
    label: 'Key screens — desktop + mobile',
  },
];

for (const it of items) {
  const lines = Array.from({ length: 12 }, (_, i) => {
    const x = Math.round((it.w / 12) * i);
    return `<line x1="${x}" y1="0" x2="${x}" y2="${it.h}" stroke="${it.ink}" stroke-opacity=".08"/>`;
  }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${it.w}" height="${it.h}">
    <rect width="100%" height="100%" fill="${it.bg}"/>${lines}
    <text x="48" y="${it.h - 56}" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(it.w / 60)}" fill="${it.ink}" letter-spacing="1">${it.label.toUpperCase()}</text>
  </svg>`;
  await sharp(Buffer.from(svg))
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`${out}/${it.name}.jpg`);
  console.log('wrote', `${out}/${it.name}.jpg`);
}
