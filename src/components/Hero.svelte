<script lang="ts">
    import { onMount } from "svelte";
    import { heroPictureDesktop, heroPictureMobile, platforms } from "../content";

    // Margin-scrawled annotations over the banner — copy differs per page
    // (App.svelte passes the Characters-page variant when route changes).
    export let leftNote = "Some places\nstay with you.";
    export let rightNote = "Tapes.\nPeople.\nA slower\nkind of life.";

    // Image-only banner (no video). Use desktop or mobile version based on viewport.
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = reducedMotionQuery.matches;
    let isMobileViewport = window.matchMedia("(max-width: 768px)").matches;

    onMount(() => {
        // Re-evaluate if the OS setting or viewport changes while the page is open.
        const onChangeMotion = () => (reducedMotion = reducedMotionQuery.matches);
        reducedMotionQuery.addEventListener("change", onChangeMotion);
        
        const onChangeViewport = () => {
            isMobileViewport = window.matchMedia("(max-width: 768px)").matches;
        };
        window.matchMedia("(max-width: 768px)").addEventListener("change", onChangeViewport);
        
        return () => {
            reducedMotionQuery.removeEventListener("change", onChangeMotion);
            window.matchMedia("(max-width: 768px)").removeEventListener("change", onChangeViewport);
        };
    });

    // Reactive: determine which banner to use based on viewport
    $: isMobile = isMobileViewport;
</script>

<svelte:head>
    {#if !isMobile}
        <!-- Preload the LCP image (hero AVIF) so it starts downloading before
             the CSS/fonts parse. imagesrcset/imagesizes mirror the picture's
             srcset so the right candidate is fetched for the viewport. The
             mobile banner is a single plain asset (see content.js), so it's
             preloaded directly via its <img src> instead. -->
        <link
            rel="preload"
            as="image"
            type="image/avif"
            imagesrcset={heroPictureDesktop.sources.avif}
            imagesizes="100vw"
            fetchpriority="high"
        />
    {/if}
</svelte:head>

<header class="hero" id="home">
    <!-- Static hero image background (no video) - responsive to viewport -->
    <picture class="hero-bg" aria-hidden="true">
        {#if isMobile}
            <!-- Mobile portrait banner: a single plain asset (an SVG
                 wrapping one embedded raster image, not a resizable
                 vector — see the import comment in content.js), so there's
                 no picture pipeline / multiple <source> formats for it. -->
            <img
                src={heroPictureMobile}
                alt="VIDEO.8 game banner"
                class="hero-bg-img"
                fetchpriority="high"
                decoding="async"
            />
        {:else}
            <!-- Desktop landscape banner -->
            <source
                type="image/avif"
                srcset={heroPictureDesktop.sources.avif}
                sizes="100vw"
            />
            <source
                type="image/webp"
                srcset={heroPictureDesktop.sources.webp}
                sizes="100vw"
            />
            <source
                type="image/jpeg"
                srcset={heroPictureDesktop.sources.jpg}
                sizes="100vw"
            />
            <img
                src={heroPictureDesktop.img.src}
                alt="VIDEO.8 game banner"
                class="hero-bg-img"
                fetchpriority="high"
                decoding="async"
            />
        {/if}
    </picture>

    <p class="hero-note hero-note-left hand-note" style="--hand-rotate: -4deg" aria-hidden="true">
        {leftNote}
        <svg class="hand-arrow" viewBox="0 0 34 22" aria-hidden="true">
            <path d="M2 4c6 2 14 4 20 10" />
            <path d="M14 15l8-1-1 8" />
        </svg>
    </p>
    <p class="hero-note hero-note-right hand-note" style="--hand-rotate: 3deg" aria-hidden="true">
        {rightNote}
        <svg class="hand-arrow" viewBox="0 0 34 22" aria-hidden="true">
            <path d="M32 4c-6 2-14 4-20 10" />
            <path d="M20 15l-8-1 1 8" />
        </svg>
    </p>

    <div class="hero-content">
        <!-- Visually hidden page title: the wordmark text is no longer shown,
             but the h1 keeps the document's heading hierarchy + SEO intact. -->
        <h1 class="sr-only">VIDEO.8</h1>
        <p class="brand-credits">A Video Game by Space for Squash</p>

        <!-- <div class="hero-bottom">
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
        </div> -->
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
        justify-content: center;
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

    /* Margin-scrawled asides over the banner photo — cream ink with a dark
       soft shadow so they read against any part of the busy photograph. */
    .hero-note {
        position: absolute;
        z-index: 41;
        top: clamp(160px, 22vh, 220px);
        margin: 0;
        color: var(--bg);
        text-shadow: 0 2px 6px rgba(0, 0, 0, 0.55);
        font-size: clamp(1.75rem, 3vw, 2.4rem);
    }

    .hero-note-left {
        left: clamp(2.5rem, 7vw, 5rem);
    }

    .hero-note-right {
        right: clamp(2.5rem, 7vw, 5rem);
        text-align: right;
    }

    .hero-note .hand-arrow {
        display: block;
        margin-top: 0.25rem;
    }

    .hero-note-right .hand-arrow {
        margin-left: auto;
    }

    @media (max-width: 768px) {
        .hero-note-right {
            display: none;
        }

        .hero-note-left {
            top: clamp(140px, 20vh, 180px);
            left: clamp(2rem, 9vw, 3rem);
            font-size: 1.7rem;
        }
    }

</style>
