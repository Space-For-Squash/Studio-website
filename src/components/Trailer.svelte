<script lang="ts">
    import { trailer, trailerEmbedUrl } from "../content";
</script>

<section class="trailer-section">
    <div class="video-embed crt-scanlines">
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
</section>

<style>
    .trailer-section {
        max-width: 1000px;
        margin: 0 auto 5rem;
        padding: 0 1.5rem;
    }

    .video-embed {
        position: relative;
        padding-bottom: 56.25%;
        height: 0;
        overflow: hidden;
        border-radius: 16px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        background: #000;
        box-shadow: 0 25px 70px -25px rgba(0, 0, 0, 0.9);
    }

    .video-embed iframe {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
    }
</style>
