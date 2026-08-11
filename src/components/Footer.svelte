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
        max-width: var(--section-max);
        margin: 0 auto;
        padding: 3rem 1.5rem;
        border-top: 1px solid var(--win-shadow);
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
        color: var(--win-face-text);
    }

    .social-link:hover {
        color: var(--win-face-text);
    }

    .social-icon {
        width: 20px;
        height: 20px;
        fill: currentColor;
    }

    /* Sunken status readout chip. */
    .content-rating {
        background: var(--win-well);
        padding: 0.4rem 1.2rem;
        font-family: var(--font-mono);
        font-size: 1.05rem;
        letter-spacing: 0.05em;
        color: rgba(232, 223, 200, 0.65);
        box-shadow:
            inset 1px 1px 0 var(--win-shadow),
            inset -1px -1px 0 rgba(236, 217, 168, 0.18);
    }

    .content-rating p {
        margin: 0;
    }

    .studio-logos {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        gap: 1.5rem;
    }

    /* Each studio logo sits in a sunken "slot". */
    .logo-link {
        display: inline-block;
        background: var(--win-well);
        padding: 0.75rem 1rem;
        box-shadow:
            inset 1px 1px 0 var(--win-shadow),
            inset -1px -1px 0 rgba(236, 217, 168, 0.18);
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
        display: block;
        transition: opacity 0.2s ease;
    }

    .logo-link:hover .studio-logo-img {
        opacity: 1;
    }

    .copyright {
        color: rgba(232, 223, 200, 0.4);
    }

    .copyright p {
        margin: 0;
    }
</style>
