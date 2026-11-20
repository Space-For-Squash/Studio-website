<script lang="ts">
    import { characters } from "../content";

    // Fired when a "View Profile" button is pressed — the parent navigates
    // to the dedicated Characters page and opens that character's dossier
    // there (this teaser has no dossier of its own).
    export let onOpenDossier: (id: string) => void;
    // Fired by "View All Characters" — navigates without opening a dossier.
    export let onNavigate: (path: string) => void;

    const revealed = characters.filter((c) => !c.locked);
</script>

<section class="character-teaser" id="characters">
    <header class="section-head section-head-row">
        <div class="section-head-text">
            <p class="section-eyebrow">Tape 02</p>
            <h2 class="section-title">Meet the Characters</h2>
        </div>
        <p class="section-aside" aria-hidden="true">
            Locals, regulars, weirdos, friends. Everyone has a story.
        </p>
    </header>

    <div class="character-grid">
        {#each revealed.slice(0, 3) as character (character.id)}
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
    </div>

    <div class="teaser-footer">
        <a
            class="cta-btn teaser-view-all"
            href="/characters"
            on:click={(e) => {
                e.preventDefault();
                onNavigate("/characters");
            }}
        >
            View All Characters ▶
        </a>
    </div>
</section>

<style>
    .character-teaser {
        max-width: var(--section-max);
        margin: 0 auto;
        padding: clamp(4rem, 8vw, 7rem) 1.5rem;
        scroll-margin-top: 90px;
    }

    .section-head {
        margin-bottom: 3rem;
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

    .character-card:hover {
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

    .teaser-footer {
        display: flex;
        justify-content: center;
        margin-top: 2.5rem;
    }

    .teaser-view-all {
        font-size: 1rem;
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
