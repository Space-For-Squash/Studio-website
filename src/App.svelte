<script lang="ts">
    import { onMount } from "svelte";
    import { animate, createTimeline } from "animejs";
    import { stagger } from "animejs/utils";

    const platforms = [{ name: "Steam", url: "#" }];

    const globImages = import.meta.glob("/src/assets/screenshots/*.jpg", {
        eager: true,
        import: "default",
    });

    const globLogos = import.meta.glob<string>('/src/assets/logos/*.svg', {
        eager: true,
        import: 'default'
      });

    const screenshots = Object.entries(globImages).map(
        ([path, url], index) => ({
            id: index + 1,
            alt: `Screenshot ${index + 1}`,
            src: url as string,
        }),
    );

    const socials = [
        {
          name: 'Instagram',
          url: 'http://instagram.com/spaceforsquash',
          svg: `<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>`
        },
        {
          name: 'TikTok',
          url: 'http://tiktok.com/@space.for.squash',
          svg: `<path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.82.57-1.31 1.56-1.3 2.56.01.81.38 1.61.99 2.14.77.67 1.86.89 2.82.63.95-.24 1.76-.97 2.08-1.9.13-.41.17-.85.16-1.28.01-4.27.01-8.54.01-12.81z"/>`
        },
      ];

    const studioLogos = [
      { name: 'Space for Squash', src: globLogos['/assets/logos/logo-test-controller.svg'], url: 'https://spaceforsquash.com' },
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
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                class="social-link"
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
            <a href={studio.url} target="_blank" rel="noopener noreferrer" class="logo-link">
              <img src={studio.src} alt={`${studio.name} Logo`} class="studio-logo-img" />
            </a>
          {/each}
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

    .social-icon {
        width: 20px;
        height: 20px;
        fill: currentColor; /* Inherits text color dynamically */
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
