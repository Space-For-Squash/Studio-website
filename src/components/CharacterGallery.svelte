<script lang="ts">
    import { characters, marginImages } from "../content";
    import MarginPhoto from "./MarginPhoto.svelte";

    // Fired when a "View Profile" button is pressed — the parent opens the
    // CharacterDossier modal for that character.
    export let onOpenDossier: (id: string) => void;

    const revealed = characters.filter((c) => !c.locked);
    const hasLocked = characters.some((c) => c.locked);
</script>

<section class="character-gallery">
    <!-- .character-gallery-inner holds everything that stays centered at the
         shared --section-max measure. The polaroid sidebar below is a
         sibling, not a participant in that column's width, so the header
         and grid never resize or reflow to make room for it. -->
    <div class="character-gallery-inner">
        <header class="section-head section-head-row">
            <div class="section-head-text">
                <p class="section-eyebrow">Tape 02</p>
                <h2 class="section-title">Meet the Characters</h2>
                <p class="section-lede">
                    The people of Seasyde Town make this place what it is. Get to
                    know the characters, explore their stories, and see how they
                    all connect along the way.
                </p>
            </div>
            <p class="section-aside" aria-hidden="true">
                Locals, regulars, weirdos, friends. Everyone has a story.
            </p>
        </header>

        <div class="character-grid">
            {#each revealed as character (character.id)}
                <article class="character-card">
                    <div class="character-portrait-container">
                        <img
                            src={character.portrait}
                            alt={character.name}
                            class="character-portrait"
                        />
                    </div>
                    <div class="character-info">
                        <h3 class="character-name">{character.name}</h3>
                        <p class="character-tagline">{character.tagline}</p>
                        <p class="character-description">{character.cardDescription}</p>
                        <button
                            class="cta-btn character-view-btn"
                            on:click={() => onOpenDossier(character.id)}
                        >
                            View Profile ▶
                        </button>
                    </div>
                </article>
            {/each}

            {#if hasLocked}
                <article class="character-card character-card-locked" aria-hidden="true">
                    <div class="character-locked-inner">
                        <div class="tape-stack">
                            <span class="tape-case" style="--tape-rotate: -5deg; --tape-offset: 0px;">
                                <span class="tape-case-label">New Friends</span>
                            </span>
                            <span class="tape-case" style="--tape-rotate: 3deg; --tape-offset: 34px;">
                                <span class="tape-case-label">Old Tapes</span>
                            </span>
                            <span class="tape-case" style="--tape-rotate: -3deg; --tape-offset: 68px;">
                                <span class="tape-case-label">Bigger Stories</span>
                            </span>
                            <span class="tape-case" style="--tape-rotate: 4deg; --tape-offset: 102px;">
                                <span class="tape-case-label">Seasyde Town</span>
                            </span>
                        </div>
                        <p class="character-locked-label">More characters coming soon…</p>
                        <p class="hand-note" style="--hand-rotate: -2deg">People make places. ☺</p>
                    </div>
                </article>
            {/if}
        </div>
    </div>

    <!-- Decorative photos filling both margins. The right side also carries
         the two hand-notes the design pins around them — orphaned without a
         photo to anchor to, so this only renders now that MarginPhoto
         exists. Both sit in the true margin outside --section-max (see
         .character-gallery-aside below); the grid above never resizes to
         make room for either. -->
    <aside class="character-gallery-aside character-gallery-aside-left" aria-hidden="true">
        <MarginPhoto picture={marginImages.oceanPerson} rotate="-3deg" width="var(--margin-photo-size)" />
        <MarginPhoto picture={marginImages.church} rotate="2deg" width="var(--margin-photo-size)" />
    </aside>
    <aside class="character-gallery-aside character-gallery-aside-right" aria-hidden="true">
        <p class="hand-note" style="--hand-rotate: -2deg">Same Tapes
New Stories.</p>
        <MarginPhoto picture={marginImages.flowers} rotate="-2deg" width="var(--margin-photo-size)" />
        <MarginPhoto picture={marginImages.vhsTape} rotate="3deg" width="var(--margin-photo-size)" />
        <p class="hand-note" style="--hand-rotate: 2deg">Different People.
Same Town.</p>
    </aside>
</section>

<style>
    .character-gallery {
        position: relative;
        padding: clamp(4rem, 8vw, 7rem) 1.5rem;
    }

    .character-gallery-inner {
        max-width: var(--section-max);
        margin: 0 auto;
    }

    .section-head {
        margin-bottom: 3rem;
    }

    .section-lede {
        font-family: var(--font-body);
        font-size: 1.05rem;
        line-height: 1.6;
        color: var(--fg);
        max-width: 52ch;
        margin: 1rem 0 0;
    }

    .character-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 2rem;
    }

    .character-card {
        background: var(--win-well);
        border: 1px solid var(--win-shadow);
        box-shadow:
            inset 1px 1px 0 var(--win-hi),
            inset -1px -1px 0 var(--win-shadow);
        overflow: hidden;
        transition: filter 0.2s ease, box-shadow 0.2s ease;
    }

    .character-card:not(.character-card-locked):hover {
        filter: brightness(1.03);
        box-shadow:
            inset 1px 1px 0 var(--win-hi),
            inset -1px -1px 0 var(--win-shadow),
            0 4px 0 -2px rgba(0, 0, 0, 0.2);
    }

    .character-portrait-container {
        padding: 2rem;
        background: var(--bg);
        display: flex;
        justify-content: center;
        align-items: flex-start;
    }

    .character-portrait {
        /* The artwork is already a circle (orange disc baked into the SVG)
           — no frame around it, it just floats on the card background. */
        width: min(180px, 50vw);
        height: auto;
        display: block;
    }

    .character-info {
        padding: 1.5rem 2rem 2rem;
        text-align: center;
    }

    .character-name {
        font-family: var(--font-display);
        font-size: 1.5rem;
        font-weight: 900;
        color: var(--fg);
        margin: 0 0 0.5rem;
    }

    .character-tagline {
        font-family: var(--font-mono);
        font-size: 0.9rem;
        color: var(--accent);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        margin: 0 0 1rem;
    }

    .character-description {
        font-family: var(--font-body);
        font-size: 1rem;
        color: var(--fg);
        line-height: 1.6;
        margin: 0 0 1.5rem;
        max-width: 45ch;
        margin-left: auto;
        margin-right: auto;
    }

    .character-view-btn {
        font-size: 1rem;
    }

    /* Dashed "more coming soon" tile — same border-dash language the design
       uses for locked dossier slots. */
    .character-card-locked {
        background: transparent;
        border: 1px dashed var(--win-shadow);
        box-shadow: none;
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 340px;
    }

    .character-locked-inner {
        text-align: center;
        padding: 2rem;
    }

    /* A small messy pile of VHS shells, drawn entirely in CSS (no source
       art yet — this stands in for a proper illustration). Each .tape-case
       is a dark plastic case with a raised guide-rail near the top edge and
       a paper spine label, rotated + offset so the stack reads as physically
       dropped there rather than a row of UI chips. */
    .tape-stack {
        position: relative;
        height: 190px;
        margin: 0 auto 1.5rem;
        width: min(200px, 60vw);
    }

    /* Contact shadow the pile rests on. */
    .tape-stack::after {
        content: "";
        position: absolute;
        left: 50%;
        bottom: -4px;
        width: 78%;
        height: 14px;
        background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.35), transparent 70%);
        transform: translateX(-50%);
    }

    .tape-case {
        position: absolute;
        left: 50%;
        top: var(--tape-offset, 0px);
        transform: translateX(-50%) rotate(var(--tape-rotate, 0deg));
        width: 100%;
        height: 44px;
        border-radius: 2px;
        background: linear-gradient(180deg, #3a352d 0%, #211d18 85%, #17140f 100%);
        box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.08),
            inset 0 -2px 0 rgba(0, 0, 0, 0.4),
            0 5px 8px rgba(0, 0, 0, 0.4);
    }

    /* A couple of shells in a different plastic shade so the pile reads as
       assorted tapes, not four copies of the same case. */
    .tape-case:nth-child(2) {
        background: linear-gradient(180deg, #463225 0%, #2a1d14 85%, #1c130d 100%);
    }

    .tape-case:nth-child(3) {
        background: linear-gradient(180deg, #33342c 0%, #1c1d17 85%, #131410 100%);
    }

    /* The raised guide rail real VHS shells have running the width of the
       spine near the top edge. */
    .tape-case::before {
        content: "";
        position: absolute;
        top: 5px;
        left: 6px;
        right: 6px;
        height: 2px;
        background: rgba(255, 255, 255, 0.08);
        border-radius: 1px;
    }

    .tape-case-label {
        position: absolute;
        inset: 11px 8px 7px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--win-well);
        color: var(--win-face-text);
        font-family: var(--font-mono);
        font-size: 0.68rem;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.2);
    }

    .character-locked-label {
        font-family: var(--font-mono);
        font-size: 0.95rem;
        color: var(--win-shadow);
        margin: 0 0 0.75rem;
    }

    .character-locked-inner .hand-note {
        color: var(--win-shadow);
        font-size: 1.75rem;
    }

    /* Fills the true empty margin outside --section-max on BOTH sides, not
       a gutter carved out of the grid — .character-gallery-inner above is
       never resized to make room for either one. Sized off the shared
       --margin-fill-size (app.css) — halved for --margin-photo-size since
       each side holds a small stack of photos (the right side also two
       hand-notes) rather than one image, and real photos (mostly portrait
       aspect ratios, one very tall) get too tall at the full single-image
       size. Shrinks smoothly with viewport width, so both stay visible in
       the margin down to much narrower desktop widths instead of popping
       in/out at one fixed breakpoint. Below --margin-fill-breakpoint
       neither margin exists, so both drop into flow under the grid instead
       of overlapping it. */
    .character-gallery-aside {
        --margin-photo-size: calc(var(--margin-fill-size) * 0.55);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.25rem;
        margin: 2.5rem auto 0;
    }

    .character-gallery-aside .hand-note {
        font-size: 1.6rem;
        text-align: center;
    }

    @media (min-width: 1400px) {
        .character-gallery-aside {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            margin: 0;
        }

        .character-gallery-aside-left {
            left: 1.5rem;
        }

        .character-gallery-aside-right {
            right: 1.5rem;
        }
    }

    @media (max-width: 600px) {
        .character-grid {
            grid-template-columns: 1fr;
        }

        .character-portrait {
            width: 140px;
        }

        .character-info {
            padding: 1.25rem 1.5rem 1.5rem;
        }
    }
</style>
