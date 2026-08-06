<script lang="ts">
    // Fired when the marquee "Enter" button is pressed — the parent opens the
    // store welcome modal.
    export let onOpenStore: () => void;
</script>

<section class="synopsis">
    <div class="taglines">
        <div class="tagline-row">
            <p class="tagline-main wordmark-fill">V8</p>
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
        <br /><br />
        Watch the trailer, wishlist V8 on Steam, and come hang out below!
    </p>
</section>

<style>
    .synopsis {
        max-width: 800px;
        margin: 5rem auto;
        padding: 0 1.5rem;
        line-height: 1.6;
        text-align: center;
    }

    .tagline-row {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 1.25rem;
        margin: 0 0 0.75rem;
    }

    .tagline-main {
        font-family: "Orbitron", sans-serif;
        font-weight: 900;
        font-size: clamp(2.5rem, 6vw, 4rem);
        line-height: 1;
        margin: 0;
    }

    .store-enter-btn {
        position: relative;
        width: 7.5rem;
        max-width: 100%;
        overflow: hidden;
        font-family: "VT323", monospace;
        font-size: 1.1rem;
        letter-spacing: 0.15em;
        text-transform: uppercase;
        color: var(--neon-yellow);
        background: transparent;
        border: 2px solid rgba(255, 213, 0, 0.6);
        border-radius: 8px;
        padding: 0.25rem 0.9rem;
        cursor: pointer;
        box-shadow: 0 0 10px -4px rgba(255, 213, 0, 0.4);
        transition:
            background 0.2s ease,
            box-shadow 0.2s ease,
            transform 0.2s ease;
    }

    /* Neon-marquee label: a scrolling "OPEN ▶" that draws the eye to the
       store entry point. Two identical halves make the -50% loop seamless. */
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
        background: rgba(255, 213, 0, 0.15);
        box-shadow: 0 0 18px -4px rgba(255, 213, 0, 0.7);
        transform: translateY(-1px);
    }

    .store-enter-btn:focus-visible {
        outline: 2px solid var(--neon-yellow);
        outline-offset: 2px;
    }

    .tagline-sub {
        font-family: "VT323", monospace;
        font-size: 1.6rem;
        color: rgba(241, 241, 241, 0.85);
        margin: 0 0 2.5rem;
    }

    .summary {
        font-family: "VT323", monospace;
        font-size: 1.35rem;
        color: rgba(241, 241, 241, 0.75);
        margin: 0;
    }

    @media (prefers-reduced-motion: reduce) {
        .store-enter-track {
            animation: none;
        }
    }
</style>
