/**
 * Generates the 1200×630 Open Graph social card (public/og-cover.jpg) from
 * the hero banner + a V8 branding overlay.
 *
 * Usage:  node scripts/make-og-cover.mjs
 *
 * Requires `sharp` (devDependency). Re-run after replacing the banner so the
 * social card stays in sync with the hero art.
 */
import sharp from "sharp";
import { readFile } from "node:fs/promises";

const BANNER = "src/assets/banner/banner-test-1.jpg";
const OUT = "public/og-cover.jpg";
const W = 1200;
const H = 630;

// Rasterized at build time by librsvg. Fonts used here must exist on the
// machine (Liberation Sans is metric-compatible with Arial and ships with
// most Linux distros / fontconfig).
const overlay = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0a0a0c" stop-opacity="0"/>
      <stop offset="0.55" stop-color="#0a0a0c" stop-opacity="0.6"/>
      <stop offset="1" stop-color="#0a0a0c" stop-opacity="0.95"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#shade)"/>

  <rect x="60" y="${H - 116}" width="224" height="12" rx="6" fill="#ffd500" opacity="0.9"/>
  <text x="60" y="${H - 132}"
        font-family="'Liberation Sans', 'Arial', sans-serif" font-size="30"
        font-weight="bold" letter-spacing="14" fill="#ffd500">VIDEO.8</text>

  <text x="${W - 60}" y="${H - 44}" text-anchor="end"
        font-family="'Liberation Sans', 'Arial', sans-serif" font-size="22"
        letter-spacing="6" fill="#f1f1f1" opacity="0.92">A VIDEO GAME BY SPACE FOR SQUASH</text>
  <text x="${W - 60}" y="${H - 16}" text-anchor="end"
        font-family="'Liberation Sans', 'Arial', sans-serif" font-size="18"
        letter-spacing="4" fill="#ffd500" opacity="0.85">COMING SOON</text>
</svg>
`);

const banner = await readFile(BANNER);

await sharp(banner)
    .resize(W, H, { fit: "cover", position: "attention" })
    .composite([{ input: overlay, top: 0, left: 0 }])
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(OUT);

console.log(`Wrote ${OUT} (${W}x${H})`);
