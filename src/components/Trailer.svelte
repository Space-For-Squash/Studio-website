<script lang="ts">
    import { trailer, trailerEmbedUrl } from "../content";
</script>

<section class="trailer-section" id="trailer">
    <header class="section-head">
        <p class="section-eyebrow">Tape 02</p>
        <h2 class="section-title">The Trailer</h2>
    </header>

    <div class="video-bezel">
        <div class="video-screen">
            <iframe
                src={trailerEmbedUrl}
                title={trailer.title}
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
                loading="lazy"
            >
            </iframe>
        </div>
        <div class="video-bezel-label" aria-hidden="true">
            <span>Video.8 · CRT-90</span>
            <span>▶ Play</span>
        </div>
    </div>
</section>

<style>
    .trailer-section {
        max-width: var(--section-max);
        margin: 0 auto;
        padding: 0 1.5rem clamp(4rem, 8vw, 7rem);
    }

    .section-head {
        margin-bottom: 2rem;
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    /* A plastic CRT casing: raised beveled frame around a sunken screen
       well. Sharp corners, no glow — the screen is the only "light". */
    .video-bezel {
        position: relative;
        padding: 14px 14px 10px;
        background: #3a2c1a;
        border: 1px solid var(--win-shadow);
        box-shadow:
            inset 1px 1px 0 rgba(236, 217, 168, 0.15),
            inset -1px -1px 0 var(--win-shadow),
            0 12px 0 -4px rgba(0, 0, 0, 0.55);
    }

    /* The screen is a bare well: black background + the raw iframe, with
       NOTHING layered over the video (no scanlines, no shadows, no
       pseudo-elements) — in any state. */
    .video-screen {
        position: relative;
        padding-bottom: 56.25%;
        height: 0;
        overflow: hidden;
        background: #000;
    }

    .video-screen iframe {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border: 0;
    }

    /* VCR faceplate strip under the screen. */
    .video-bezel-label {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.5rem 0.25rem 0;
        font-family: var(--font-mono);
        font-size: 1rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: rgba(195, 148, 53, 0.8);
    }
</style>
