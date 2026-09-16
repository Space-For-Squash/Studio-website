<script lang="ts">
    import { characters } from "../content";

    // Fired when a "View Profile" button is pressed — the parent opens the
    // CharacterDossier modal for that character.
    export let onOpenDossier: (id: string) => void;

    const revealed = characters.filter((c) => !c.locked);
    const hasLocked = characters.some((c) => c.locked);
</script>

<section class="character-gallery">
    <header class="section-head">
        <p class="section-eyebrow">Tape 02</p>
        <h2 class="section-title">Meet the Characters</h2>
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
                        <span class="tape-case" style="--tape-rotate: -5deg; --tape-offset: 0px;"
                            >New Friends</span
                        >
                        <span class="tape-case" style="--tape-rotate: 3deg; --tape-offset: 36px;"
                            >Old Tapes</span
                        >
                        <span class="tape-case" style="--tape-rotate: -2deg; --tape-offset: 72px;"
                            >Bigger Stories</span
                        >
                        <span class="tape-case" style="--tape-rotate: 4deg; --tape-offset: 108px;"
                            >Seasyde Town</span
                        >
                    </div>
                    <p class="character-locked-label">More characters coming soon…</p>
                    <p class="hand-note" style="--hand-rotate: -2deg">People make places. ☺</p>
                </div>
            </article>
        {/if}
    </div>
</section>

<style>
    .character-gallery {
        max-width: var(--section-max);
        margin: 0 auto;
        padding: clamp(4rem, 8vw, 7rem) 1.5rem;
    }

    .section-head {
        margin-bottom: 3rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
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

    /* A small messy pile of VHS spines — each .tape-case is a Win95 chip
       rotated + offset so the stack reads as physically dropped there. */
    .tape-stack {
        position: relative;
        height: 180px;
        margin: 0 auto 1.5rem;
        width: min(200px, 60vw);
    }

    .tape-case {
        position: absolute;
        left: 50%;
        top: var(--tape-offset, 0px);
        transform: translateX(-50%) rotate(var(--tape-rotate, 0deg));
        width: 100%;
        padding: 0.5rem 0.75rem;
        background: var(--win-face);
        color: var(--win-face-text);
        font-family: var(--font-mono);
        font-size: 0.8rem;
        letter-spacing: 0.05em;
        text-align: center;
        box-shadow:
            inset 1px 1px 0 var(--win-hi),
            inset -1px -1px 0 var(--win-lo),
            0 3px 0 rgba(0, 0, 0, 0.35);
    }

    .character-locked-label {
        font-family: var(--font-mono);
        font-size: 0.95rem;
        color: var(--win-shadow);
        margin: 0 0 0.75rem;
    }

    .character-locked-inner .hand-note {
        color: var(--win-shadow);
        font-size: 1.15rem;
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
