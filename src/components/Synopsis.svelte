<script lang="ts">
    import { gameIconSource, platforms } from "../content";

    // Fired when the marquee "Enter" button is pressed — the parent opens the
    // store welcome modal.
    export let onOpenStore: () => void;
</script>

<section class="synopsis">
    <header class="section-head">
        <p class="section-eyebrow">Tape 01</p>
        <h2 class="section-title">The Story</h2>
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
    <div class="synopsis-ctas">
        <a class="cta-btn" href="#trailer">▶ Watch the Trailer</a>
        <a
            class="cta-btn"
            href={platforms[0].url}
            target="_blank"
            rel="noopener noreferrer"
        >
            Wishlist on Steam
        </a>
    </div>
</section>

<style>
    .synopsis {
        max-width: var(--section-max);
        margin: 0 auto;
        padding: clamp(4rem, 8vw, 7rem) 1.5rem;
        text-align: center;
    }

    .section-head {
        margin-bottom: 2rem;
        display: flex;
        flex-direction: column;
        align-items: center;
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
        width: min(240px, 50vw);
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
        color: rgba(232, 223, 200, 0.85);
        margin: 0 0 2.5rem;
    }

    .summary {
        font-family: var(--font-body);
        font-size: 1.15rem;
        color: rgba(232, 223, 200, 0.85);
        max-width: 62ch;
        margin: 0 auto;
    }

    .synopsis-ctas {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 1rem;
        margin-top: 2.5rem;
    }

    @media (prefers-reduced-motion: reduce) {
        .store-enter-track {
            animation: none;
        }
    }
</style>
