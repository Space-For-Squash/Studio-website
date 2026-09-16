// Preflight asset checks, run before every build (see package.json "build").
// Warns when the hero banner source is too small for the 2560w pipeline
// variant (4K / 2x-DPR displays would get an upscale instead of native res),
// and verifies the OG social card is still 1200x630.
// Non-blocking: warnings print but the build continues.

import { readdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const REQUIRED_BANNER_MIN_WIDTH = 2560;
const OG_WIDTH = 1200;
const OG_HEIGHT = 630;

let warnings = 0;

// Check both desktop banner (Website Assets/Banner) and mobile banner (Banner)
const bannerDirs = [
    resolve(root, "src/assets/Website Assets/Banner"),
    resolve(root, "src/assets/Banner")
];

for (const bannerDir of bannerDirs) {
    try {
        const banners = readdirSync(bannerDir).filter((f) =>
            /\.(jpe?g|png|webp|avif|svg)$/i.test(f),
        );

        for (const file of banners) {
            const filePath = resolve(bannerDir, file);
            // Skip SVG files for width check (they scale infinitely)
            if (file.toLowerCase().endsWith('.svg')) {
                console.log(`[assets] ${file}: SVG (vector, no width limit)`);
                continue;
            }
            
            const meta = await sharp(filePath).metadata();
            if (meta.width < REQUIRED_BANNER_MIN_WIDTH) {
                warnings += 1;
                console.warn(
                    `[assets] ${file} is ${meta.width}px wide — the 2560w pipeline ` +
                        `variant is an upscale. Replace with a ≥${REQUIRED_BANNER_MIN_WIDTH}px ` +
                        `source for native-res on 4K / 2x-DPR displays.`,
                );
            } else {
                console.log(`[assets] ${file}: ${meta.width}px — OK for 4K`);
            }
        }
    } catch (err) {
        console.warn(`[assets] Could not read banner directory: ${bannerDir}`);
    }
}

const og = resolve(root, "public/og-cover.jpg");
const ogMeta = await sharp(og).metadata();
if (ogMeta.width !== OG_WIDTH || ogMeta.height !== OG_HEIGHT) {
    warnings += 1;
    console.warn(
        `[assets] public/og-cover.jpg is ${ogMeta.width}x${ogMeta.height} — ` +
            `expected ${OG_WIDTH}x${OG_HEIGHT}. Run pnpm make:og-cover.`,
    );
} else {
    console.log("[assets] og-cover.jpg: 1200x630 — OK");
}

if (warnings > 0) {
    console.warn(`[assets] ${warnings} warning(s) — non-blocking, build continues.`);
} else {
    console.log("[assets] all checks passed.");
}
