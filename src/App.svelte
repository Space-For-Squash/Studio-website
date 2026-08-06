<script lang="ts">
    import { onMount } from "svelte";
    import { animate, createTimeline } from "animejs";
    import { stagger } from "animejs/utils";

    // Build-time image pipeline (vite-imagetools + sharp): every image is
    // resized to a set of widths and emitted as AVIF, WebP and JPEG, so the
    // browser downloads only the right size/format for the viewport. See
    // vite.config.js.
    import heroPicture from "./assets/banner/banner-test-1.jpg?w=640;960;1280;1600;1920&format=avif;webp;jpg&as=picture";

    /** Shape returned by vite-imagetools' `as=picture` output. */
    interface PictureSet {
        sources: Record<string, string>;
        img: { src: string; w: number; h: number };
    }

    // Store platforms. Add more entries here as the game launches on them.
    const platforms = [
        {
            name: "Steam",
            label: "Steam",
            sub: "Wishlist on",
            url: "#",
            icon: `<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>`,
        },
    ];

    const globImages = import.meta.glob(
        "/src/assets/screenshots/*.jpg",
        {
            eager: true,
            import: "default",
            // Rolldown (Vite 8) processes glob query strings via this option
            // rather than embedding them in the pattern.
            query: "?w=480;800;1200;1920&format=avif;webp;jpg&as=picture",
        },
    );

    const globLogos = import.meta.glob<string>("/src/assets/logos/*.svg", {
        eager: true,
        import: "default",
    });

    // Intrinsic dimensions come straight from the pipeline output, so the
    // browser reserves the right space before each image loads (no CLS).
    const screenshots = Object.entries(globImages).map(([path, picture], index) => {
        const pic = picture as PictureSet;
        return {
            id: index + 1,
            alt: `Screenshot ${index + 1}`,
            picture: pic,
            width: pic.img.w,
            height: pic.img.h,
        };
    });

    // Approximate rendered widths of the responsive gallery cards, used by the
    // browser to pick the best srcset candidate for the current viewport.
    const gallerySizes =
        "(min-width: 1240px) 380px, (min-width: 900px) 30vw, (min-width: 600px) 45vw, 92vw";

    const socials = [
        {
            name: "Instagram",
            url: "http://instagram.com/spaceforsquash",
            svg: `<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>`
        },
        {
            name: "TikTok",
            url: "http://tiktok.com/@space.for.squash",
            svg: `<path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.82.57-1.31 1.56-1.3 2.56.01.81.38 1.61.99 2.14.77.67 1.86.89 2.82.63.95-.24 1.76-.97 2.08-1.9.13-.41.17-.85.16-1.28.01-4.27.01-8.54.01-12.81z"/>`
        },
    ];

    const studioLogos = Object.entries(globLogos).map(([, src]) => ({
        name: "Space for Squash",
        src: src as string,
        url: "https://spaceforsquash.com",
    }));

    const videoId = "ZToicYcHIOU";
    const videoTitle =
        "Daily Calm | 10 Minute Mindfulness Meditation | Be Present";
    const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=0&rel=0`;

    let startBtn: HTMLButtonElement;
    let splashScreen: HTMLDivElement;
    let landingPage: HTMLDivElement;

    onMount(() => {
        const pulseAnimation = animate(startBtn, {
            opacity: [1, 0.3],
            duration: 800,
            alternate: true,
            loop: true,
            ease: "inOutSine",
        });

        return () => pulseAnimation.pause();
    });

    function startOrchestrationTimeline() {
        const introTimeline = createTimeline({
            defaults: {
                ease: "outExpo",
            },
        });

        introTimeline.add(startBtn, {
            scale: 4,
            opacity: 0,
            duration: 400,
            onComplete: () => {
                splashScreen.style.display = "none";
                landingPage.style.visibility = "visible";
            },
        });

        introTimeline.add(
            landingPage,
            {
                opacity: [0, 1],
                duration: 600,
            },
            "-=100",
        );

        introTimeline.add(
            ".hero-wordmark",
            {
                translateY: [-50, 0],
                opacity: [0, 1],
                duration: 800,
                ease: "outElastic(1, .6)",
            },
            "-=300",
        );

        introTimeline.add(
            ".status-badge",
            {
                scale: [0.7, 1],
                opacity: [0, 1],
                duration: 500,
                ease: "outBack(1.7)",
            },
            "-=400",
        );

        introTimeline.add(
            ".store-row a",
            {
                translateY: [30, 0],
                opacity: [0, 1],
                delay: stagger(120),
                duration: 600,
                ease: "outQuad",
            },
            "-=300",
        );
    }

</script>

<div id="splash-screen" bind:this={splashScreen}>
    <div class="splash-fx film-grain" aria-hidden="true"></div>
    <button
        class="insert-coin-btn"
        bind:this={startBtn}
        on:click={startOrchestrationTimeline}
    >
        Press Start
    </button>
</div>

<div class="site-container" bind:this={landingPage}>
    <!-- 1. HERO SECTION -->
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
            <img src={heroPicture.img.src} alt="" class="hero-bg-img" />
        </picture>

        <div class="hero-gradient" aria-hidden="true"></div>
        <div class="hero-glows" aria-hidden="true"></div>
        <div class="hero-fx crt-scanlines film-grain" aria-hidden="true"></div>

        <div class="hero-content">
            <p class="brand-credits">A Video Game by Space for Squash</p>

            <div class="hero-center">
                <h1 class="hero-wordmark">
                    <span class="wordmark-fill glow-flicker">VIDEO.8</span>
                </h1>

                <span class="status-badge">
                    <span class="badge-dot"></span>
                    Coming Soon
                </span>
            </div>

            <nav class="store-row" aria-label="Store platforms">
                {#each platforms as platform}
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

    <!-- 2. SYNOPSIS & FLAVOR TEXT -->
    <section class="synopsis">
        <div class="taglines">
            <p class="tagline-main wordmark-fill">V8</p>
            <p class="tagline-sub">
                Frank is missing. The tape is playing. Someone's watching..
            </p>
        </div>
        <p class="summary">
            In a cosy, first-person shop sim set in a sleepy seaside town, you
            take over Uncle Frank's old video store.
            <br /><br />
            Restore the dusty tapes, curate the shelves, and haggle with the
            oddballs who wander in. You can even lose an afternoon fishing the
            pond, and stroll into town for some ramen as you settle into the
            slow life.
            <br /><br />
            There are no timers and no rush. Just the store, the stock, and the
            customer in front of you. Well… that, and one mystery tape that's
            about to make things more interesting.
            <br /><br />
            Watch the trailer, wishlist V8 on Steam, and come hang out below!
        </p>
    </section>

    <!-- 3. EMBEDDED TRAILER -->
    <section class="trailer-section">
        <div class="video-embed crt-scanlines">
            <iframe
                src={embedUrl}
                title={videoTitle}
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
            >
            </iframe>
        </div>
    </section>

    <!-- 4. SCREENSHOT GALLERY -->
    <section class="gallery">
        <div class="grid">
            {#each screenshots as img}
                <div
                    class="card"
                    style={`aspect-ratio: ${img.width} / ${img.height}`}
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
                            width={img.width}
                            height={img.height}
                        />
                    </picture>
                </div>
            {/each}
        </div>
    </section>

    <!-- 5. FOOTER -->
    <footer class="footer">
        <div class="socials">
            {#each socials as social}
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
            {#each studioLogos as studio}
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
</div>

<style>
    :global(:root) {
        --neon-yellow: #ffd500;
        --bg: #0a0a0c;
        --fg: #f1f1f1;
    }

    :global(body) {
        margin: 0;
        padding: 0;
        background-color: var(--bg);
        color: var(--fg);
        font-family:
            system-ui,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            Roboto,
            sans-serif;
    }

    /* Override the Vite template's #app width so the hero is full-bleed. */
    :global(#app) {
        width: 100%;
        max-width: none;
    }

    /* ---------- Splash screen ---------- */
    #splash-screen {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: #05050a;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        z-index: 999;
    }

    .splash-fx {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 1;
    }

    .insert-coin-btn {
        position: relative;
        z-index: 2;
        background: transparent;
        border: 3px solid var(--neon-yellow);
        color: var(--neon-yellow);
        font-family: "VT323", monospace;
        font-size: 3rem;
        padding: 10px 30px;
        cursor: pointer;
        text-transform: uppercase;
        box-shadow: 0 0 15px var(--neon-yellow);
        text-shadow: 0 0 5px var(--neon-yellow);
    }

    .site-container {
        opacity: 0;
        visibility: hidden;
    }

    /* ---------- Shared mixtape-style utilities ---------- */
    .wordmark-fill {
        background-image: linear-gradient(
            to bottom,
            #ffffff 0%,
            #fff3b0 12%,
            #ffd500 42%,
            #ff6a00 72%,
            #ff1a1a 100%
        );
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        -webkit-text-fill-color: transparent;
    }

    .crt-scanlines::after {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 30;
        background-image: repeating-linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0) 0px,
            rgba(0, 0, 0, 0) 2px,
            rgba(0, 0, 0, 0.18) 3px,
            rgba(0, 0, 0, 0.18) 4px
        );
        mix-blend-mode: multiply;
        opacity: 0.5;
    }

    .film-grain::before {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 20;
        opacity: 0.09;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }

    .glow-flicker {
        animation: glow-flicker 4s ease-in-out infinite;
    }

    @keyframes glow-flicker {
        0%,
        100% {
            opacity: 1;
        }
        48% {
            opacity: 0.92;
        }
        50% {
            opacity: 0.78;
        }
        52% {
            opacity: 0.95;
        }
    }

    .glass-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.6rem 1rem;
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

    .glass-btn:hover {
        transform: translateY(-2px);
        border-color: rgba(255, 213, 0, 0.6);
        background: rgba(255, 255, 255, 0.1);
        box-shadow: 0 0 24px -4px rgba(255, 213, 0, 0.6);
        color: #fff;
    }

    .glass-btn:focus-visible {
        outline: 2px solid var(--neon-yellow);
        outline-offset: 2px;
    }

    @media (prefers-reduced-motion: reduce) {
        .glow-flicker,
        .badge-dot {
            animation: none;
        }
    }

    /* ---------- Hero ---------- */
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
        background: linear-gradient(
            to bottom,
            rgba(10, 10, 12, 0.45) 0%,
            rgba(10, 10, 12, 0.75) 55%,
            #0a0a0c 100%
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
                60% 50% at 50% 100%,
                rgba(255, 0, 127, 0.18),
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
        filter: drop-shadow(0 0 35px rgba(255, 213, 0, 0.6))
            drop-shadow(0 4px 2px rgba(0, 0, 0, 0.9))
            drop-shadow(0 0 2px rgba(0, 0, 0, 0.9));
    }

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

    /* ---------- Synopsis ---------- */
    .synopsis {
        max-width: 800px;
        margin: 5rem auto;
        padding: 0 1.5rem;
        line-height: 1.6;
        text-align: center;
    }

    .tagline-main {
        font-family: "Orbitron", sans-serif;
        font-weight: 900;
        font-size: clamp(2.5rem, 6vw, 4rem);
        line-height: 1;
        margin: 0 0 0.75rem;
    }

    .tagline-sub {
        font-family: "VT323", monospace;
        font-size: 1.6rem;
        color: rgba(241, 241, 241, 0.85);
        margin: 0 0 2.5rem;
    }

    .summary {
        font-family: "VT323", monospace;
        font-size: 1.35rem;
        color: rgba(241, 241, 241, 0.75);
        margin: 0;
    }

    /* ---------- Trailer ---------- */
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

    /* ---------- Gallery ---------- */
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
        transition:
            transform 0.25s ease,
            border-color 0.25s ease,
            box-shadow 0.25s ease;
    }

    .card:hover {
        transform: translateY(-4px);
        border-color: rgba(0, 243, 255, 0.5);
        box-shadow: 0 14px 40px -14px rgba(0, 243, 255, 0.35);
    }

    .card img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }

    /* ---------- Footer ---------- */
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
