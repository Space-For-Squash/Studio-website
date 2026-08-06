<script lang="ts">
    import { screenshots, gallerySizes } from "../content";

    // Called on hover/focus so the full-res preview starts downloading before
    // the lightbox opens.
    export let onPreload: (index: number) => void;
    // Called when a card is activated (click / Enter / Space).
    export let onOpen: (index: number) => void;
</script>

<section class="gallery">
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
        max-width: 1200px;
        margin: 0 auto 5rem;
        padding: 0 1.5rem;
    }

    .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 1.5rem;
    }

    .card {
        border: 1px solid transparent;
        border-radius: 12px;
        overflow: hidden;
        cursor: zoom-in;
        transition:
            transform 0.25s ease,
            border-color 0.25s ease,
            box-shadow 0.25s ease;
    }

    .card:focus-visible {
        outline: 2px solid var(--neon-yellow);
        outline-offset: 2px;
    }

    .card:hover {
        transform: translateY(-4px);
        border-color: rgba(255, 213, 0, 0.6);
        box-shadow: 0 14px 40px -14px rgba(255, 213, 0, 0.35);
    }

    .card img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }
</style>
