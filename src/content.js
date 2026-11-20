// ---------------------------------------------------------------------------
// Content data for the VIDEO.8 landing page.
//
// Everything a non-developer might want to edit lives here — store links,
// socials, the rotating store messages, the trailer video, and the screenshot
// gallery. The components import from this file, so markup and behaviour stay
// untouched when copy or links change.
// ---------------------------------------------------------------------------

// Desktop banner (16:9 landscape) for wide viewports
import heroPictureDesktopSource from "./assets/Website Assets/Banner/Banner.png?w=640;960;1280;1600;1920;2560&format=avif;webp;jpg&as=picture";

// Mobile banner (9:16 portrait) for narrow viewports. This file is an SVG
// wrapping a single embedded raster image (not a native vector graphic), so
// the imagetools resize/format pipeline (?as=picture) doesn't apply to it —
// request it as a plain asset URL and render one <img>, same as the other
// hand-authored SVGs (game icon, character art).
import heroPictureMobileSrc from "./assets/Banner/Banner_Vertical.png.svg";

// The welcome modal's long-form blurb — raw text sourced from the .md file
// (the single source of truth; edit the file, not this code), parsed into
// simple blocks further down.
import websiteBlurb from "./assets/WEBSITEBLURB.md?raw";

// The game icon (V8 logo mark) — shown in the Synopsis tagline where the
// text wordmark used to be.
import gameIcon from "./assets/Game Icon/Transparent.svg";

/** @type {string} */
export const gameIconSource = gameIcon;

// Character artwork — round portraits for cards/nav, full-body art for the
// dossier popup.
// ANNE
import annePortrait from "./assets/Characters/Anne/Anne_Portrait.svg";
import anneFullBody from "./assets/Characters/Anne/Anne_Full_Body.svg";
import anneBio from "./assets/Characters/Anne/Bio.txt?raw";
// FRANK
import frankPortrait from "./assets/Characters/Frank/Frank_Portrait.svg";
import frankFullBody from "./assets/Characters/Frank/Frank_FullBody.svg";
import frankBio from "./assets/Characters/Frank/Bio.txt?raw";
// JASMINE
import jasminePortrait from "./assets/Characters/Jasmine/Jas_Headshot.png.svg";
import jasmineFullBody from "./assets/Characters/Jasmine/JasmineFullBody.svg";
import jasmineBio from "./assets/Characters/Jasmine/Bio.txt?raw";
// SABASTIAN
import sabastianPortrait from "./assets/Characters/Sabastian/Bas_Headshot.png.svg";
import sabastianFullBody from "./assets/Characters/Sabastian/Bas_FullBody.png.svg";
import sabastianBio from "./assets/Characters/Sabastian/Bio.txt?raw";
// TETSUO
import tetsuoPortait from "./assets/Characters/Tetsuo/Tetsuo_Headshot.png.svg";
import tetsuoFullBody from "./assets/Characters/Tetsuo/Tetsuo_FullBody.svg";
import tetsuoBio from "./assets/Characters/Tetsuo/Bio.txt?raw";

// Real placeholder photos filling the margin (see Synopsis.svelte /
// CharacterGallery.svelte) while the game's own art isn't ready yet. Three
// of the four already have a polaroid-style border shot into the photo
// itself, so they're rendered as-is (MarginPhoto.svelte), not re-wrapped in
// a second synthetic frame. Sized down from source (2-4MB) since these only
// ever render at a few hundred px wide.
import marginOceanPerson from "./assets/Margin images/andrea-riondino-6qXjfc8ZfhI-unsplash.jpg?w=260;520&format=avif;webp;jpg&as=picture";
import marginChurch from "./assets/Margin images/rochelle-lee-mSbDqMbHDCk-unsplash.jpg?w=260;520&format=avif;webp;jpg&as=picture";
import marginFlowers from "./assets/Margin images/rochelle-lee-CED0jZJRAuo-unsplash.jpg?w=260;520&format=avif;webp;jpg&as=picture";
import marginVhsTape from "./assets/Margin images/bruno-guerrero-BVkpwSq_MGE-unsplash.jpg?w=220;440&format=avif;webp;jpg&as=picture";

export const marginImages = {
    oceanPerson: marginOceanPerson,
    church: marginChurch,
    flowers: marginFlowers,
    vhsTape: marginVhsTape,
};

/** @typedef {{
 *   sources: Record<string, string>,
 *   img: { src: string, w: number, h: number }
 * }} PictureSet
 */

/**
 * Hero banner picture for desktop (16:9 landscape).
 * @type {PictureSet}
 */
export const heroPictureDesktop = heroPictureDesktopSource;

/**
 * Hero banner image for mobile (9:16 portrait) — a plain asset URL (see the
 * import comment above for why this one skips the picture pipeline).
 * @type {string}
 */
export const heroPictureMobile = heroPictureMobileSrc;

// Store platforms — add more entries here as the game launches on them.
// `icon` is SVG inner markup rendered inside a 24×24 outline icon.
export const platforms = [
    // TODO: re-add Steam once the game is wishlisted.
    // {
    //     name: "Steam",
    //     label: "Steam",
    //     sub: "Wishlist on",
    //     url: "",
    //     icon: `<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>`,
    // },
];

// Social links shown in the footer.
export const socials = [
    {
        name: "Instagram",
        url: "http://instagram.com/spaceforsquash",
        svg: `<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>`
    },
    {
        name: "TikTok",
        url: "http://tiktok.com/@space.for.squash",
        svg: `<path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.82.57-1.31 1.56-1.3 2.56.01.81.38 1.61.99 2.14.77.67 1.86.89 2.82.63.95-.24 1.76-.97 2.08-1.9.13-.41.17-.85.16-1.28.01-4.27.01-8.54.01-12.81z"/>`
    },
];

/** @typedef {{
 *   id: string,
 *   name?: string,
 *   tagline?: string,
 *   portrait?: string,
 *   fullBody?: string,
 *   cardDescription?: string,
 *   fullName?: string,
 *   age?: string,
 *   occupation?: string,
 *   loves?: string,
 *   hates?: string,
 *   quote?: string,
 *   bio?: string,
 *   locked?: boolean
 * }} Character */

// Cast roster for "Meet the Characters" + the character dossier popup.
// Locked entries render as "???" placeholders (more characters coming soon).
// Frank's dossier-only fields (age/occupation/loves/hates/quote) aren't
// nailed down yet — leave them unset rather than inventing lore; the dossier
// simply omits a field it doesn't have.
/** @type {Character[]} */
export const characters = [
    {
        id: "anne",
        name: "Anne",
        tagline: "Music. Tapes. Possibilities.",
        portrait: annePortrait,
        fullBody: anneFullBody,
        cardDescription:
            "Anne is new in town, but she already feels at home. Curious, creative, and always looking for the next great find.",
        fullName: "Anne Hayes",
        age: "30?",
        occupation: "Student / Part-time at the shop",
        loves: "Music, tapes, sketching, late night talks",
        hates: "Small towns, being underestimated",
        quote: "There's more to this town than people think.",
        bio: anneBio,
  },
    {
        id: "frank",
        name: "Frank",
        tagline: "Tapes. People. Good company.",
        portrait: frankPortrait,
        fullBody: frankFullBody,
        cardDescription:
            "Uncle Frank's more than a shopkeeper — he's the heart of the store. Where is he now? Maybe the tapes hold the answer.",
        bio: frankBio,
  },
    {
      id: "jasmine",
      name: "Jasmine",
      portrait: jasminePortrait,
      fullBody: jasmineFullBody,
      cardDescription: jasmineBio,
      bio: jasmineBio,
      },
      {
      id: "sabastian",
      name: "Sabastian",
      portrait: sabastianPortrait,
      fullBody: sabastianFullBody,
      cardDescription: sabastianBio,
      bio: sabastianBio,
      },
      {
        id: "tetsuo",
        name: "Tetsuo",
        portrait: tetsuoPortait,
        fullBody: tetsuoFullBody,
        cardDescription: tetsuoBio,
        bio: tetsuoBio,
        },
    { id: "locked-1", locked: true },
];

/** @typedef {{
 *   kind: "h1" | "h2" | "p",
 *   text: string
 * }} BlurbBlock */

// Minimal markdown → blocks parser (headings + paragraphs only — that's all
// the blurb uses). Dependency-free on purpose; edit WEBSITEBLURB.md to change
// the copy, not this.
function parseBlurb(raw) {
    /** @type {BlurbBlock[]} */
    const blocks = [];
    /** @type {string[]} */
    let paragraph = [];
    const flushParagraph = () => {
        if (paragraph.length) {
            blocks.push({ kind: "p", text: paragraph.join(" ") });
            paragraph = [];
        }
    };
    for (const rawLine of raw.split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line) {
            flushParagraph();
            continue;
        }
        if (line.startsWith("## ")) {
            flushParagraph();
            blocks.push({ kind: "h2", text: line.slice(3).trim() });
            continue;
        }
        if (line.startsWith("# ")) {
            flushParagraph();
            blocks.push({ kind: "h1", text: line.slice(2).trim() });
            continue;
        }
        paragraph.push(line);
    }
    flushParagraph();
    return blocks;
}

// Blocks for the welcome modal (see components/WelcomeModal.svelte). The
// first h1 is the title; any further h1s are rendered as taglines.
/** @type {BlurbBlock[]} */
export const welcomeBlurb = parseBlurb(websiteBlurb);

// Trailer — swap these for the official V8 trailer when it exists. The
// current video is a placeholder.
export const trailer = {
    videoId: "tGBnDUnvMoc",
    title: "Video.8 | Official Trailer",
};

export const trailerEmbedUrl = `https://www.youtube-nocookie.com/embed/${trailer.videoId}?autoplay=0&rel=0`;

// ---------------------------------------------------------------------------
// Screenshot gallery — auto-discovered from the folder. Drop a new .png into
// src/assets/screenshots/ and it gets the same build-time image pipeline
// (multiple widths + AVIF/WebP/JPEG) and appears in the gallery automatically.
// ---------------------------------------------------------------------------

const globImages = import.meta.glob("/src/assets/screenshots/*.png", {
    eager: true,
    import: "default",
    // Rolldown (Vite 8) processes glob query strings via this option rather
    // than embedding them in the pattern.
    query: "?w=480;800;1200;1920&format=avif;webp;jpg&as=picture",
});

const globLogos = import.meta.glob("/src/assets/Studio Logo/*.png", {
    eager: true,
    import: "default",
});

/** @typedef {{
 *   id: number,
 *   alt: string,
 *   picture: PictureSet,
 *   width: number,
 *   height: number
 * }} Screenshot
 */

// Intrinsic dimensions come straight from the pipeline output, so the browser
// reserves the right space before each image loads (no CLS).
/** @type {Screenshot[]} */
export const screenshots = Object.entries(globImages).map(([, picture], index) => {
    const pic = /** @type {PictureSet} */ (picture);
    return {
        id: index + 1,
        alt: `Screenshot ${index + 1}`,
        picture: pic,
        width: pic.img.w,
        height: pic.img.h,
    };
});

// Approximate rendered widths of the responsive gallery cards, used by the
// browser to pick the best srcset candidate for the current viewport.
export const gallerySizes =
    "(min-width: 1240px) 380px, (min-width: 900px) 30vw, (min-width: 600px) 45vw, 92vw";

export const studioLogos = Object.entries(globLogos).map(([, src]) => ({
    name: "Space for Squash",
    src: /** @type {string} */ (src),
    url: "https://spaceforsquash.com",
}));

/** @typedef {{
 *   key: string,
 *   label: string,
 *   path: string,
 *   anchor?: string
 * }} NavLink */

// Shared between NavigationBar (top nav) and Footer (footer sitemap links) so
// the two never drift out of sync. Two entries are real page navigations
// (Home, Characters); the rest are in-page anchors on the home page.
/** @type {NavLink[]} */
export const navLinks = [
    { key: "home", label: "Home", path: "/", anchor: "home" },
    { key: "story", label: "The Story", path: "/", anchor: "story" },
    { key: "characters", label: "Characters", path: "/characters" },
    { key: "trailer", label: "Media", path: "/", anchor: "trailer" },
];
