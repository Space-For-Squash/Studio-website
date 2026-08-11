<script lang="ts">
    import { onMount } from "svelte";
    import { heroBannerMode, heroPicture, heroVideo, platforms } from "../content";

    // Looping background video by default; users who prefer reduced motion
    // (or browsers that can't play the video) get the static picture instead.
    // Client-only app, so matchMedia is safe to query synchronously — this
    // prevents reduced-motion users from ever mounting the <video> (and thus
    // never wasting a download on a clip they won't see).
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = reducedMotionQuery.matches;
    let videoFailed = false;

    // content.js toggle: "video" plays the loop (with image fallbacks);
    // "image" always renders the static picture and never loads the clip.
    const useVideo = heroBannerMode === "video";

    onMount(() => {
        // Re-evaluate if the OS setting changes while the page is open.
        const onChange = () => (reducedMotion = reducedMotionQuery.matches);
        reducedMotionQuery.addEventListener("change", onChange);
        return () => reducedMotionQuery.removeEventListener("change", onChange);
    });
</script>

<header class="hero">
    {#if !useVideo || reducedMotion || videoFailed}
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
    {:else}
        <!-- 2s seamless loop, audio stripped (WebM first, MP4 fallback).
             `poster` shows the same hero image the <picture> above renders,
             so the first paint is identical. `preload="auto"` lets the clip
             buffer while the Press Start splash is still up. -->
        <video
            class="hero-bg hero-bg-video"
            autoplay
            muted
            loop
            playsinline
            preload="auto"
            poster={heroPicture.img.src}
            aria-hidden="true"
            on:error={() => (videoFailed = true)}
        >
            <source src={heroVideo.webm} type="video/webm" />
            <source src={heroVideo.mp4} type="video/mp4" />
        </video>
    {/if}

    <div class="hero-content">
        <!-- Visually hidden page title: the wordmark text is no longer shown,
             but the h1 keeps the document's heading hierarchy + SEO intact. -->
        <h1 class="sr-only">VIDEO.8</h1>
        <p class="brand-credits">A Video Game by Space for Squash</p>

        <div class="hero-bottom">
            <span class="status-badge">
                <span class="badge-dot"></span>
                Coming Soon
            </span>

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

    .hero-bg img,
    .hero-bg-video {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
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
        font-family: var(--font-display);
        font-size: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 0.2em;
        opacity: 0.85;
        margin: 0;
    }

    /* Raised plastic panel behind the badge + Steam button so the light
       button reads clearly against the bright banner. */
    .hero-bottom {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.25rem;
        padding: 1.5rem 3.5rem 1.75rem;
        background: var(--win-well);
        box-shadow:
            inset 1px 1px 0 rgba(236, 217, 168, 0.28),
            inset -1px -1px 0 var(--win-shadow),
            0 10px 0 -4px rgba(0, 0, 0, 0.55);
    }

    @media (max-width: 560px) {
        .hero-bottom {
            padding: 1.25rem 1.75rem 1.5rem;
        }
    }

    /* Sunken status chip — a Win95 status-bar readout. */
    .status-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.3rem 1rem;
        background: var(--bg);
        color: var(--accent-bright);
        font-family: var(--font-display);
        font-weight: 700;
        font-size: 0.8rem;
        text-transform: uppercase;
        letter-spacing: 0.25em;
        box-shadow:
            inset 1px 1px 0 var(--win-shadow),
            inset -1px -1px 0 rgba(236, 217, 168, 0.2);
    }

    .badge-dot {
        width: 7px;
        height: 7px;
        background: var(--accent-bright);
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

    /* Same raised Win95 CTA language as .cta-btn (src/app.css) — the hero
       Steam button is the page's primary action. */
    .store-btn {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.5rem 1.1rem;
        background: var(--win-face);
        color: var(--win-face-text);
        text-decoration: none;
        cursor: pointer;
        box-shadow:
            inset 2px 2px 0 var(--win-hi),
            inset -2px -2px 0 var(--win-lo),
            0 3px 0 rgba(0, 0, 0, 0.45);
        transition:
            filter 0.15s ease,
            box-shadow 0.15s ease,
            transform 0.15s ease;
    }

    .store-btn:hover {
        filter: brightness(1.06);
    }

    .store-btn:active {
        /* The intro timeline leaves an inline transform on these buttons, so
           the lift is unreliable here — the bevel inversion + dim carry the
           pressed feel. */
        filter: brightness(0.95);
        box-shadow:
            inset -2px -2px 0 var(--win-hi),
            inset 2px 2px 0 var(--win-lo),
            0 1px 0 rgba(0, 0, 0, 0.45);
    }

    .store-btn:focus-visible {
        outline: 1px dotted var(--cream);
        outline-offset: 3px;
    }

    .store-icon {
        width: 24px;
        height: 24px;
        color: var(--win-face-text);
        opacity: 0.8;
    }

    .store-text {
        display: flex;
        flex-direction: column;
        text-align: left;
        line-height: 1.2;
    }

    .store-sub {
        font-family: var(--font-display);
        font-size: 0.6rem;
        text-transform: uppercase;
        letter-spacing: 0.15em;
        color: rgba(36, 23, 8, 0.65);
    }

    .store-label {
        font-family: var(--font-mono);
        font-size: 1.2rem;
        color: var(--win-face-text);
    }

    @media (prefers-reduced-motion: reduce) {
        .badge-dot {
            animation: none;
        }
    }
</style>
