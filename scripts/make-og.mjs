// Builds public/og-image.png (1200×630) from an SVG using sharp. Rerun: node scripts/make-og.mjs
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, 'public/og-image.png');

// Brand tokens from src/styles/global.css.
const oat = '#f4eee5', espresso = '#29251f', roast = '#6b5d4f', caramel = '#d9b08c', caramelDark = '#8a5a33', sage = '#8a9a7b', milk = '#faf7f2';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${oat}"/>
  <circle cx="1010" cy="300" r="240" fill="${caramel}" opacity="0.55"/>
  <circle cx="1110" cy="470" r="110" fill="${sage}" opacity="0.45"/>
  <rect x="860" y="165" width="290" height="290" rx="110" fill="${espresso}"/>
  <text x="1005" y="350" text-anchor="middle" font-family="Georgia, serif" font-size="130" fill="${milk}">VB</text>
  <text x="80" y="170" font-family="Arial, sans-serif" font-size="30" fill="${caramelDark}" letter-spacing="4">SPECIALTY COFFEE · JUBILEE HILLS</text>
  <text x="80" y="300" font-family="Georgia, serif" font-size="104" fill="${espresso}">The Velvet Brew</text>
  <text x="80" y="390" font-family="Georgia, serif" font-style="italic" font-size="52" fill="${caramelDark}">Make room for slow moments.</text>
  <text x="80" y="560" font-family="Arial, sans-serif" font-size="26" fill="${roast}">Concept website · illustrative · by Smanv Info Tech</text>
</svg>`;

const png = await sharp(Buffer.from(svg)).png().toBuffer();
await writeFile(out, png);
const meta = await sharp(png).metadata();
console.log(`wrote ${out} (${meta.width}×${meta.height})`);
