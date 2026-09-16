<script lang="ts">
    import { screenshots, gallerySizes } from "../content";

    // Called on hover/focus so the full-res preview starts downloading before
    // the lightbox opens.
    export let onPreload: (index: number) => void;
    // Called when a card is activated (click / Enter / Space).
    export let onOpen: (index: number) => void;
</script>

<section class="gallery">
    <header class="section-head section-head-row">
        <div class="section-head-text">
            <p class="section-eyebrow">Tape 04</p>
            <h2 class="section-title">Screenshots</h2>
        </div>
        <p class="section-aside" aria-hidden="true">
            A few moments from the journey. More to discover in game.
        </p>
    </header>

    <div class="grid">
        {#each screenshots as img, i (img.id)}
            <div
                class="card"
                style={`aspect-ratio: ${img.width} / ${img.height}`}
                role="button"
                tabindex="0"
                aria-label={`View screenshot ${i + 1}`}
                on:mouseenter={() => onPreload(i)}
                on:focus={() => onPreload(i)}
                on:click={() => onOpen(i)}
                on:keydown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onOpen(i);
                    }
                }}
            >
                <picture>
                    <source
                        type="image/avif"
                        srcset={img.picture.sources.avif}
                        sizes={gallerySizes}
                    />
                    <source
                        type="image/webp"
                        srcset={img.picture.sources.webp}
                        sizes={gallerySizes}
                    />
                    <source
                        type="image/jpeg"
                        srcset={img.picture.sources.jpg}
                        sizes={gallerySizes}
                    />
                    <img
                        src={img.picture.img.src}
                        alt={img.alt}
                        loading="lazy"
                        fetchpriority="low"
                        decoding="async"
                        width={img.width}
                        height={img.height}
                    />
                </picture>
            </div>
        {/each}
    </div>
</section>

<style>
    .gallery {
        max-width: var(--section-max);
        margin: 0 auto;
        padding: 0 1.5rem clamp(4rem, 8vw, 7rem);
    }

    .section-head {
        margin-bottom: 2rem;
    }

    /* Unlike the other sections, .gallery has no top padding, so its header
       sits flush at the section's own top edge. The shared top: -1rem note
       offset (app.css) pokes far enough above that to get clipped by the
       fixed navbar while this section is scrolling into view — revert to
       the original offset here only. */
    .gallery .section-head-row > .section-aside {
        top: 0.25rem;
    }

    .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 1.5rem;
    }

    /* Sunken image wells, like icons sitting in a Win95 Explorer window.
       Hover/focus shows the classic dotted selection outline. */
    .card {
        border: 1px solid var(--win-shadow);
        background: var(--win-well);
        overflow: hidden;
        cursor: zoom-in;
        box-shadow:
            inset 1px 1px 0 var(--win-hi),
            inset -1px -1px 0 var(--win-shadow);
        transition: filter 0.2s ease;
    }

    .card:focus-visible,
    .card:hover {
        outline: 1px dotted var(--cream);
        outline-offset: 3px;
    }

    .card:hover {
        filter: brightness(1.1);
    }

    .card img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }
</style>
