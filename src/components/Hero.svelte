<script lang="ts">
    import { heroPicture, platforms } from "../content";
    import { glitch } from "../actions/glitch";
</script>

<header class="hero">
    <picture class="hero-bg" aria-hidden="true">
        <source
            type="image/avif"
            srcset={heroPicture.sources.avif}
            sizes="100vw"
        />
        <source
            type="image/webp"
            srcset={heroPicture.sources.webp}
            sizes="100vw"
        />
        <source
            type="image/jpeg"
            srcset={heroPicture.sources.jpg}
            sizes="100vw"
        />
        <img
            src={heroPicture.img.src}
            alt=""
            class="hero-bg-img"
            fetchpriority="high"
            decoding="async"
        />
    </picture>

    <div class="hero-gradient" aria-hidden="true"></div>
    <div class="hero-glows" aria-hidden="true"></div>
    <div class="hero-fx crt-scanlines film-grain" aria-hidden="true"></div>

    <div class="hero-content">
        <p class="brand-credits">A Video Game by Space for Squash</p>

        <div class="hero-center">
            <h1 class="hero-wordmark">
                <span
                    class="wordmark-fill glitch"
                    use:glitch
                    data-text="VIDEO.8"
                    >VIDEO.8</span
                >
            </h1>

            <span class="status-badge">
                <span class="badge-dot"></span>
                Coming Soon
            </span>
        </div>

        <nav class="store-row" aria-label="Store platforms">
            {#each platforms as platform (platform.name)}
                <a
                    href={platform.url}
                    class="store-btn"
                    aria-label={platform.name}
                >
                    <svg
                        viewBox="0 0 24 24"
                        class="store-icon"
                        aria-hidden="true"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    >
                        {@html platform.icon}
                    </svg>
                    <span class="store-text">
                        <span class="store-sub">{platform.sub}</span>
                        <span class="store-label">{platform.label}</span>
                    </span>
                </a>
            {/each}
        </nav>
    </div>
</header>

<style>
    .hero {
        position: relative;
        min-height: 100vh;
        min-height: 100svh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        overflow: hidden;
    }

    .hero-bg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        margin: 0;
    }

    .hero-bg img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }

    .hero-gradient {
        position: absolute;
        inset: 0;
        z-index: 10;
        /* The fade reaches solid page-dark well above the hero's bottom edge
           (82%), so the hero melts seamlessly into the synopsis section's
           #0a0a0c background instead of showing a color seam at the edge. */
        background: linear-gradient(
            to bottom,
            rgba(10, 10, 12, 0.45) 0%,
            rgba(10, 10, 12, 0.78) 55%,
            #0a0a0c 82%
        );
    }

    .hero-glows {
        position: absolute;
        inset: 0;
        z-index: 10;
        pointer-events: none;
        background: radial-gradient(
                50% 45% at 20% 30%,
                rgba(255, 0, 85, 0.22),
                transparent 70%
            ),
            radial-gradient(
                45% 40% at 82% 25%,
                rgba(0, 243, 255, 0.2),
                transparent 70%
            ),
            radial-gradient(
                50% 34% at 50% 66%,
                rgba(255, 0, 127, 0.14),
                transparent 70%
            );
    }

    .hero-fx {
        position: absolute;
        inset: 0;
        z-index: 20;
        pointer-events: none;
    }

    .hero-content {
        position: relative;
        z-index: 40;
        width: 100%;
        max-width: 1200px;
        margin: 0 auto;
        min-height: 100vh;
        min-height: 100svh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        gap: 2rem;
        padding: 2rem 1.5rem;
        box-sizing: border-box;
        text-align: center;
    }

    .brand-credits {
        font-family: "Orbitron", sans-serif;
        font-size: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 0.2em;
        opacity: 0.85;
        margin: 0;
    }

    .hero-center {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.5rem;
    }

    .hero-wordmark {
        font-family: "Orbitron", sans-serif;
        font-weight: 900;
        font-size: clamp(4rem, 18vw, 13rem);
        line-height: 0.95;
        letter-spacing: -0.02em;
        margin: 0;
        /* No yellow glow — only the dark drop-shadow + outline remain. */
        filter: drop-shadow(0 4px 2px rgba(0, 0, 0, 0.9))
            drop-shadow(0 0 2px rgba(0, 0, 0, 0.9));
    }

    /* The VHS glitch on the wordmark is provided by the use:glitch action
       (src/actions/glitch.js) + the shared styles in src/app.css. */
    .status-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1.25rem;
        border-radius: 999px;
        border: 1px solid rgba(255, 213, 0, 0.5);
        background: rgba(255, 26, 26, 0.1);
        color: #ffd500;
        font-family: "Orbitron", sans-serif;
        font-weight: 700;
        font-size: 0.875rem;
        text-transform: uppercase;
        letter-spacing: 0.25em;
        backdrop-filter: blur(12px);
        box-shadow: 0 0 20px -2px rgba(255, 213, 0, 0.6);
    }

    .badge-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #ffd500;
        animation: pulse-dot 1.5s ease-in-out infinite;
    }

    @keyframes pulse-dot {
        0%,
        100% {
            opacity: 1;
        }
        50% {
            opacity: 0.3;
        }
    }

    .store-row {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 0.75rem;
        padding-bottom: 0.5rem;
    }

    .store-btn {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.75rem 1rem;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.15);
        background: rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(12px);
        color: var(--fg);
        text-decoration: none;
        transition:
            transform 0.2s ease,
            border-color 0.2s ease,
            background 0.2s ease,
            box-shadow 0.2s ease,
            color 0.2s ease;
    }

    .store-btn:hover {
        transform: translateY(-2px);
        border-color: rgba(255, 213, 0, 0.6);
        background: rgba(255, 255, 255, 0.1);
        box-shadow: 0 0 24px -4px rgba(255, 213, 0, 0.6);
    }

    .store-btn:focus-visible {
        outline: 2px solid var(--neon-yellow);
        outline-offset: 2px;
    }

    .store-icon {
        width: 24px;
        height: 24px;
        color: rgba(241, 241, 241, 0.7);
        transition: color 0.2s ease;
    }

    .store-btn:hover .store-icon {
        color: var(--fg);
    }

    .store-text {
        display: flex;
        flex-direction: column;
        text-align: left;
        line-height: 1.2;
    }

    .store-sub {
        font-family: "Orbitron", sans-serif;
        font-size: 0.6rem;
        text-transform: uppercase;
        letter-spacing: 0.15em;
        color: rgba(241, 241, 241, 0.5);
    }

    .store-label {
        font-family: "VT323", monospace;
        font-size: 1.2rem;
        color: var(--fg);
    }

    @media (prefers-reduced-motion: reduce) {
        .badge-dot {
            animation: none;
        }
    }
</style>
