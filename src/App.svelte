<script lang="ts">
    import { onMount } from "svelte";
    import { animate, createTimeline } from "animejs";
    import { stagger } from "animejs/utils";

    const platforms = [{ name: "Steam", url: "#" }];

    const globImages = import.meta.glob("/src/assets/screenshots/*.jpg", {
        eager: true,
        import: "default",
    });

    const screenshots = Object.entries(globImages).map(
        ([path, url], index) => ({
            id: index + 1,
            alt: `Screenshot ${index + 1}`,
            src: url as string,
        }),
    );

    const socials = [
        { name: "Instagram", url: "http://instagram.com/spaceforsquash" },
        { name: "TikTok", url: "http://tiktok.com/@space.for.squash" },
    ];

    // Test YouTube Embed Configuration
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
            ".glitch-text",
            {
                translateY: [-50, 0],
                opacity: [0, 1],
                letterSpacing: ["20px", "4px"],
                duration: 800,
                ease: "outElastic(1, .6)", // v4 syntax
            },
            "-=300",
        );

        introTimeline.add(
            ".game-card",
            {
                translateY: [60, 0],
                opacity: [0, 1],
                delay: stagger(150),
                duration: 800,
                ease: "outQuad",
            },
            "-=400",
        );
    }
</script>

<div id="splash-screen" bind:this={splashScreen}>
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
        <div class="brand-credits">
            <span>A Video Game by Space for Squash</span>
        </div>

        <h1 class="logo">Video.8</h1>

        <div class="status-badge">Coming Soon</div>

        <!-- Platform Store Links -->
        <nav class="platforms" aria-label="Store platforms">
            {#each platforms as platform}
                <a href={platform.url} class="platform-btn">{platform.name}</a>
            {/each}
        </nav>
    </header>

    <!-- 3. SYNOPSIS & FLAVOR TEXT -->
    <section class="synopsis">
        <div class="taglines">
            <p>V8</p>
            <p>Frank is missing. The tape is playing. Someone’s watching..</p>
        </div>
        <p class="summary">
            In a cosy, first-person shop sim set in a sleepy seaside town, you
            take over Uncle Frank’s old video store.
            <br /><br />
            Restore the dusty tapes, curate the shelves, and haggle with the oddballs
            who wander in. You can even lose an afternoon fishing the pond, and stroll
            into town for some ramen as you settle into the slow life.
            <br /><br />
            There are no timers and no rush. Just the store, the stock, and the customer
            in front of you. Well… that, and one mystery tape that’s about to make
            things more interesting.
            <br /><br />
            Watch the trailer, wishlist V8 on Steam, and come hang out below!
        </p>
    </section>

    <!-- 2. EMBEDDED TRAILER -->
    <section class="trailer-section">
        <div class="video-embed">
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
        <h2>Screenshots</h2>
        <div class="grid">
            {#each screenshots as img}
                <div class="card">
                    <img src={img.src} alt={img.alt} loading="lazy" />
                </div>
            {/each}
        </div>
    </section>

    <!-- 5. FOOTER -->
    <footer class="footer">
        <div class="socials">
            {#each socials as social}
                <a href={social.url}>{social.name}</a>
            {/each}
        </div>

        <div class="content-rating">
            <p><strong>RATING:</strong> Rate E. For Everyone</p>
        </div>

        <div class="copyright">
            <p>© 2026 Space for Squash. All rights reserved.</p>
        </div>
    </footer>
</div>

<style>
    :global(body) {
        margin: 0;
        padding: 0;
        background-color: #0b0b0b;
        color: #f1f1f1;
        font-family:
            system-ui,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            Roboto,
            sans-serif;
    }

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

    .insert-coin-btn {
        background: transparent;
        border: 4px solid var(--neon-pink);
        color: var(--neon-pink);
        font-family: "VT323", monospace;
        font-size: 3rem;
        padding: 10px 30px;
        cursor: pointer;
        text-transform: uppercase;
        box-shadow: 0 0 15px var(--neon-pink);
        text-shadow: 0 0 5px var(--neon-pink);
    }

    .site-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 1.5rem;
        text-align: center;
    }

    /* Hero Section */
    .hero {
        padding: 4rem 1rem 2rem;
    }

    .brand-credits {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        font-size: 0.875rem;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        opacity: 0.8;
    }

    .logo {
        font-size: clamp(3rem, 10vw, 7rem);
        font-weight: 900;
        letter-spacing: -0.02em;
        margin: 1.5rem 0;
        text-transform: uppercase;
    }

    .status-badge {
        display: inline-block;
        background-color: #ff3e3e;
        color: #fff;
        padding: 0.5rem 1.5rem;
        font-weight: bold;
        text-transform: uppercase;
        border-radius: 999px;
        margin-bottom: 2rem;
    }

    .platforms {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 0.75rem;
    }

    .platform-btn {
        background: #222;
        color: #fff;
        padding: 0.6rem 1.2rem;
        border-radius: 6px;
        text-decoration: none;
        font-size: 0.9rem;
        transition: background 0.2s ease;
    }

    .platform-btn:hover {
        background: #333;
    }

    /* Trailer */
    .trailer-section {
        margin: 3rem 0;
    }

    .video-embed {
        position: relative;
        padding-bottom: 56.25%; /* 16:9 Aspect Ratio */
        height: 0;
        overflow: hidden;
        border-radius: 12px;
        background: #000;
    }

    .video-embed iframe {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
    }

    /* Synopsis */
    .synopsis {
        max-width: 800px;
        margin: 4rem auto;
        line-height: 1.6;
    }

    .summary {
        font-size: 1.25rem;
        margin-bottom: 2rem;
    }

    .taglines p {
        font-size: 1.5rem;
        font-weight: bold;
        margin: 0.5rem 0;
        color: #ffaa00;
    }

    /* Gallery */
    .gallery {
        margin: 4rem 0;
    }

    .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 1.5rem;
        margin-top: 2rem;
    }

    .card img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 8px;
        background-color: #1a1a1a;
    }

    /* Footer */
    .footer {
        border-top: 1px solid #222;
        padding: 3rem 0;
        display: flex;
        flex-direction: column;
        gap: 2rem;
        font-size: 0.9rem;
    }

    .socials {
        display: flex;
        justify-content: center;
        gap: 1.5rem;
    }

    .socials a,
    .press-link {
        color: #888;
        text-decoration: none;
        transition: color 0.2s ease;
    }

    .socials a:hover,
    .press-link:hover {
        color: #fff;
    }

    .content-rating {
        border: 1px solid #333;
        display: inline-block;
        padding: 0.75rem 1.5rem;
        margin: 0 auto;
        font-size: 0.8rem;
        letter-spacing: 0.05em;
    }
</style>
