<script lang="ts">
    import { socials, studioLogos } from "../content";
</script>

<footer class="footer">
    <div class="socials">
        {#each socials as social (social.name)}
            <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                class="social-link glass-btn"
            >
                <svg
                    viewBox="0 0 24 24"
                    class="social-icon"
                    aria-hidden="true"
                >
                    {@html social.svg}
                </svg>
                <span class="social-name">{social.name}</span>
            </a>
        {/each}
    </div>

    <div class="content-rating">
        <p><strong>RATING:</strong> Rate E. For Everyone</p>
    </div>

    <div class="studio-logos">
        {#each studioLogos as studio (studio.name)}
            <a
                href={studio.url}
                target="_blank"
                rel="noopener noreferrer"
                class="logo-link"
            >
                <img
                    src={studio.src}
                    alt={`${studio.name} Logo`}
                    class="studio-logo-img"
                />
            </a>
        {/each}
    </div>

    <div class="copyright">
        <p>© 2026 Space for Squash. All rights reserved.</p>
    </div>
</footer>

<style>
    .footer {
        max-width: 1200px;
        margin: 0 auto;
        padding: 3rem 1.5rem;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2rem;
        font-size: 0.9rem;
    }

    .socials {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 1rem;
    }

    .social-link {
        color: rgba(241, 241, 241, 0.75);
    }

    .social-link:hover {
        color: #fff;
    }

    .social-icon {
        width: 20px;
        height: 20px;
        fill: currentColor;
    }

    .content-rating {
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 12px;
        padding: 0.75rem 1.5rem;
        font-family: "VT323", monospace;
        font-size: 1.05rem;
        letter-spacing: 0.05em;
        color: rgba(241, 241, 241, 0.6);
    }

    .content-rating p {
        margin: 0;
    }

    .studio-logo-img {
        /* Same 200px width as the credit logos in the mixtape.game footer */
        width: 200px;
        height: auto;
        max-width: 100%;
        /* Force white — logos with baked-in dark fills stay readable on the
           dark background regardless of their original colors. */
        filter: brightness(0) invert(1);
        opacity: 0.9;
        transition: opacity 0.2s ease;
    }

    .logo-link:hover .studio-logo-img {
        opacity: 1;
    }

    .copyright {
        color: rgba(241, 241, 241, 0.4);
    }

    .copyright p {
        margin: 0;
    }
</style>
