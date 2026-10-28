<script lang="ts">
    import { gameIconSource, marginImages } from "../content";
    import MarginPhoto from "./MarginPhoto.svelte";

    // Fired when the marquee "Enter" button is pressed — the parent opens the
    // store welcome modal.
    export let onOpenStore: () => void;
</script>

<section class="synopsis" id="story">
    <!-- Everything that must stay centered at the shared --section-max
         measure lives in .synopsis-inner. The polaroid below is a sibling,
         not a participant in that column, so it can sit out in the true
         empty margin beyond --section-max on wide viewports without ever
         nudging the header/taglines/summary off their original position. -->
    <div class="synopsis-inner">
        <header class="section-head section-head-row">
            <div class="section-head-text">
                <p class="section-eyebrow">Tape 01</p>
                <h2 class="section-title">The Story</h2>
            </div>
            <p class="hand-note" style="--hand-rotate: -2deg" aria-hidden="true">
                Same Tapes
                New Stories.
            </p>
        </header>

        <div class="taglines">
            <div class="tagline-row">
                <img
                    class="tagline-main"
                    src={gameIconSource}
                    alt="V8"
                    width="720"
                    height="327"
                />
                <button
                    class="store-enter-btn"
                    aria-label="Open the Video.8 store"
                    on:click={onOpenStore}
                >
                    <!-- Marquee: the track holds two identical halves so the
                         translateX(-50%) loop is seamless. aria-hidden +
                         aria-label keep the screen-reader name clean. -->
                    <span class="store-enter-track" aria-hidden="true">
                        <span class="store-enter-item">OPEN ▶</span>
                        <span class="store-enter-item">OPEN ▶</span>
                    </span>
                </button>
            </div>
            <p class="tagline-sub">
                Frank is missing. The tape is playing. Someone's watching..
            </p>
        </div>
        <p class="summary">
            In a cosy, first-person shop sim set in a sleepy seaside town, you
            take over Uncle Frank's old video store.
            <br /><br />
            Restore the dusty tapes, curate the shelves, and haggle with the
            oddballs who wander in. You can even lose an afternoon fishing the
            pond, and stroll into town for some ramen as you settle into the
            slow life.
            <br /><br />
            There are no timers and no rush. Just the store, the stock, and the
            customer in front of you. Well… that, and one mystery tape that's
            about to make things more interesting.
        </p>
        <!-- <div class="synopsis-ctas">
            <a class="cta-btn" href="#trailer">▶ Watch the Trailer</a>
        </div> -->
    </div>

    <div class="story-polaroid story-polaroid-left">
        <MarginPhoto picture={marginImages.oceanPerson} rotate="-3deg" width="var(--margin-photo-size)" />
        <MarginPhoto picture={marginImages.flowers} rotate="2deg" width="var(--margin-photo-size)" />
    </div>
    <div class="story-polaroid story-polaroid-right">
        <MarginPhoto picture={marginImages.church} rotate="2deg" width="var(--margin-photo-size)" />
        <MarginPhoto picture={marginImages.vhsTape} rotate="-3deg" width="var(--margin-photo-size)" />
    </div>
</section>

<style>
    .synopsis {
        position: relative;
        padding: clamp(4rem, 8vw, 7rem) 1.5rem;
        text-align: center;
        scroll-margin-top: 90px;
    }

    .synopsis-inner {
        max-width: var(--section-max);
        margin: 0 auto;
    }

    .section-head {
        margin-bottom: 2rem;
    }

    .tagline-row {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 1.25rem;
        margin: 0 0 0.75rem;
    }

    .tagline-main {
        /* The game icon (Transparent.svg) replaces the text wordmark. The
           SVG's viewBox is cropped to the artwork (2.2:1), so cap the width
           and let the height follow — no dead space around the icon. */
        width: min(170px, 50vw);
        height: auto;
        display: block;
        margin: 0;
    }

    /* Raised Win95 marquee button — same bevel language as .cta-btn. */
    .store-enter-btn {
        position: relative;
        width: 7.5rem;
        max-width: 100%;
        overflow: hidden;
        font-family: var(--font-mono);
        font-size: 1.1rem;
        letter-spacing: 0.15em;
        text-transform: uppercase;
        color: var(--win-face-text);
        background: var(--win-face);
        border: none;
        border-radius: 0;
        padding: 0.35rem 0.9rem;
        cursor: pointer;
        box-shadow:
            inset 2px 2px 0 var(--win-hi),
            inset -2px -2px 0 var(--win-lo),
            0 3px 0 rgba(0, 0, 0, 0.45);
        transition:
            filter 0.15s ease,
            box-shadow 0.15s ease,
            transform 0.15s ease;
    }

    /* Marquee label: a scrolling "OPEN ▶" that draws the eye to the store
       entry point. Two identical halves make the -50% loop seamless. */
    .store-enter-track {
        display: inline-flex;
        align-items: center;
        white-space: nowrap;
        animation: store-marquee 5.5s linear infinite;
    }

    .store-enter-item {
        flex: 0 0 auto;
        padding: 0 1.75rem;
    }

    @keyframes store-marquee {
        from {
            transform: translateX(0);
        }
        to {
            transform: translateX(-50%);
        }
    }

    .store-enter-btn:hover {
        filter: brightness(1.06);
    }

    .store-enter-btn:active {
        transform: translateY(2px);
        box-shadow:
            inset -2px -2px 0 var(--win-hi),
            inset 2px 2px 0 var(--win-lo),
            0 1px 0 rgba(0, 0, 0, 0.45);
    }

    .store-enter-btn:focus-visible {
        outline: 1px dotted var(--cream);
        outline-offset: 3px;
    }

    .tagline-sub {
        font-family: var(--font-mono);
        font-size: 1.6rem;
        color: var(--fg);
        margin: 0 0 2.5rem;
    }

    .summary {
        font-family: var(--font-body);
        font-size: 1.15rem;
        color: var(--fg);
        max-width: 62ch;
        margin: 0 auto;
    }

    /* Fills the true empty margin outside --section-max on BOTH sides, not
       a gutter carved out of the centered column — .synopsis-inner above is
       never resized or shifted to make room for either one. Sized off the
       shared --margin-fill-size (app.css) — halved for --margin-photo-size
       since each side holds a small stack of photos rather than one, and
       real photos (mostly portrait aspect ratios, one very tall) get too
       tall at the full single-image size. Shrinks smoothly with viewport
       width, so both stay visible in the margin down to much narrower
       desktop widths instead of popping in/out at one fixed breakpoint.
       Below --margin-fill-breakpoint neither margin exists, so both drop
       into flow below the summary instead of overlapping it. */
    .story-polaroid {
        --margin-photo-size: calc(var(--margin-fill-size) * 0.55);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.25rem;
        margin: 2.5rem 0 0;
    }

    @media (min-width: 1400px) {
        .story-polaroid {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            margin: 0;
        }

        .story-polaroid-left {
            left: 1.5rem;
        }

        .story-polaroid-right {
            right: 1.5rem;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .store-enter-track {
            animation: none;
        }
    }
</style>
