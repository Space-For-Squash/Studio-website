<script lang="ts">
    import { onMount } from "svelte";
    import { animate, createTimeline } from "animejs";
    import { stagger } from "animejs/utils";

    // Site data (links, socials, media) lives in src/content.js;
    // section markup lives in src/components/.
    import { heroPicture, screenshots } from "./content";
    import Hero from "./components/Hero.svelte";
    import Synopsis from "./components/Synopsis.svelte";
    import Trailer from "./components/Trailer.svelte";
    import Gallery from "./components/Gallery.svelte";
    import Lightbox from "./components/Lightbox.svelte";
    import WelcomeModal from "./components/WelcomeModal.svelte";
    import Footer from "./components/Footer.svelte";

    let startBtn: HTMLButtonElement;
    let splashScreen: HTMLDivElement;
    let landingPage: HTMLDivElement;

    /* ---------- Press Start hover droplet ---------- */
    // Track the cursor in button-local coordinates so the accent circle
    // (positioned via --liquid-x/--liquid-y CSS vars) follows the pointer
    // inside the button bounds — plain follow, no stretch animation.
    function trackStartCursor(event: MouseEvent) {
        const rect = startBtn.getBoundingClientRect();
        startBtn.style.setProperty("--liquid-x", `${event.clientX - rect.left}px`);
        startBtn.style.setProperty("--liquid-y", `${event.clientY - rect.top}px`);
    }

    /* ---------- Press Start click splash ---------- */
    // On press, an accent ring bursts from the click point (clipped to the
    // button bounds) before the intro zooms the button away. Keyboard-
    // triggered clicks report (0, 0), so the ring starts from the center.
    let ringBurst = false; // drives the .ring-burst class on the button

    function handleStartClick(event: MouseEvent) {
        const rect = startBtn.getBoundingClientRect();
        const isKeyboard = event.clientX === 0 && event.clientY === 0;
        startBtn.style.setProperty(
            "--ring-x",
            `${isKeyboard ? rect.width / 2 : event.clientX - rect.left}px`
        );
        startBtn.style.setProperty(
            "--ring-y",
            `${isKeyboard ? rect.height / 2 : event.clientY - rect.top}px`
        );
        ringBurst = true;
        // Let the burst play out before the intro zoom begins.
        setTimeout(() => (ringBurst = false), 450);
        setTimeout(startOrchestrationTimeline, 180);
    }

    /* ---------- Welcome modal ---------- */
    let welcomeOpen = false;
    let lastFocused: HTMLElement | null = null;

    function openWelcome() {
        lastFocused = document.activeElement as HTMLElement | null;
        welcomeOpen = true;
        document.body.style.overflow = "hidden";
        landingPage.inert = true;
    }

    function closeWelcome() {
        if (!welcomeOpen) return;
        welcomeOpen = false;
        document.body.style.overflow = "";
        landingPage.inert = false;
        lastFocused?.focus();
    }

    /* ---------- Screenshot lightbox ---------- */
    let lightboxIndex: number | null = null;

    // Full-res screenshot URLs that have already been preloaded, so we never
    // request the same variant twice.
    const preloaded = new Set<string>();

    function preloadScreenshot(index: number) {
        const picture = screenshots[index]?.picture;
        if (!picture) return;
        // A preload <link> with a type + imagesrcset only fetches the format
        // the browser actually supports, using the same srcset the lightbox
        // renders with — so the preview is already downloaded when it opens.
        preloadPicture(picture.sources.avif, "image/avif");
        preloadPicture(picture.sources.webp, "image/webp");
        preloadPicture(picture.sources.jpg, "image/jpeg");
    }

    function preloadPicture(srcset: string, type: string) {
        if (preloaded.has(type + srcset)) return;
        preloaded.add(type + srcset);
        const link = document.createElement("link");
        link.rel = "preload";
        link.as = "image";
        link.type = type;
        // TS's DOM lib predates these attributes — set them via setAttribute.
        link.setAttribute("imagesrcset", srcset);
        link.setAttribute("imagesizes", "min(85vw, 1600px)");
        document.head.appendChild(link);
    }

    function preloadAround(index: number) {
        preloadScreenshot(index);
        preloadScreenshot((index - 1 + screenshots.length) % screenshots.length);
        preloadScreenshot((index + 1) % screenshots.length);
    }

    function openLightbox(index: number) {
        // Reopening the already-open slide is a no-op (insurance against any
        // future caller — otherwise the keyed frame wouldn't re-render).
        if (lightboxIndex === index) return;
        lastFocused = document.activeElement as HTMLElement | null;
        lightboxIndex = index;
        // Lock scroll + make the page behind the modal unfocusable (focus trap).
        document.body.style.overflow = "hidden";
        landingPage.inert = true;
        // Start the current + neighbouring full-res images downloading now.
        preloadAround(index);
    }

    function closeLightbox() {
        if (lightboxIndex === null) return;
        lightboxIndex = null;
        document.body.style.overflow = "";
        landingPage.inert = false;
        lastFocused?.focus();
    }

    function nextSlide() {
        if (lightboxIndex === null) return;
        lightboxIndex = (lightboxIndex + 1) % screenshots.length;
        preloadAround(lightboxIndex);
    }

    function prevSlide() {
        if (lightboxIndex === null) return;
        lightboxIndex = (lightboxIndex - 1 + screenshots.length) % screenshots.length;
        preloadAround(lightboxIndex);
    }

    function onLightboxKeydown(event: KeyboardEvent) {
        if (event.key === "Escape") {
            if (welcomeOpen) {
                closeWelcome();
            } else if (lightboxIndex !== null) {
                closeLightbox();
            }
            return;
        }
        if (lightboxIndex === null) return;
        if (event.key === "ArrowRight") {
            event.preventDefault();
            nextSlide();
        } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            prevSlide();
        }
    }

    onMount(() => {
        // Retro flicker on the splash button. The floor is 0.6 (not lower)
        // so the accent text never blends into the dark backdrop enough to
        // fail the 3:1 large-text contrast ratio mid-pulse — Lighthouse
        // samples the button at random animation phases and flagged 0.3.
        const pulseAnimation = animate(startBtn, {
            opacity: [1, 0.6],
            duration: 800,
            alternate: true,
            loop: true,
            ease: "inOutSine",
        });

        window.addEventListener("keydown", onLightboxKeydown);

        return () => {
            pulseAnimation.pause();
            window.removeEventListener("keydown", onLightboxKeydown);
            // Tidy up in case the component unmounts while a modal is open.
            document.body.style.overflow = "";
            if (landingPage) landingPage.inert = false;
        };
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
            "-=100"
        );

        introTimeline.add(
            ".brand-credits",
            {
                translateY: [-50, 0],
                opacity: [0, 1],
                duration: 800,
                ease: "outElastic(1, .6)",
            },
            "-=300"
        );

        introTimeline.add(
            ".status-badge",
            {
                scale: [0.7, 1],
                opacity: [0, 1],
                duration: 500,
                ease: "outBack(1.7)",
            },
            "-=400"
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
            "-=300"
        );
    }
</script>

<svelte:head>
    <!-- Preload the LCP image (hero AVIF) so it starts downloading before
         the CSS/fonts parse. imagesrcset/imagesizes mirror the picture's
         srcset so the right candidate is fetched for the viewport. -->
    <link
        rel="preload"
        as="image"
        type="image/avif"
        imagesrcset={heroPicture.sources.avif}
        imagesizes="100vw"
        fetchpriority="high"
    />
</svelte:head>

<div id="splash-screen" bind:this={splashScreen}>
    <div class="splash-fx film-grain" aria-hidden="true"></div>
    <button
        class="insert-coin-btn"
        class:ring-burst={ringBurst}
        bind:this={startBtn}
        on:click={handleStartClick}
        on:mousemove={trackStartCursor}
    >
        <span class="insert-coin-liquid" aria-hidden="true"></span>
        <span class="insert-coin-ring" aria-hidden="true"></span>
        <span class="insert-coin-label">Press Start</span>
    </button>
</div>

<div class="site-container" bind:this={landingPage}>
    <Hero />
    <Synopsis onOpenStore={openWelcome} />
    <Trailer />
    <Gallery onPreload={preloadScreenshot} onOpen={openLightbox} />
    <Footer />
</div>

<!-- Welcome modal + lightbox render outside .site-container (independently) -->
<WelcomeModal open={welcomeOpen} onClose={closeWelcome} />
<Lightbox index={lightboxIndex} onClose={closeLightbox} onPrev={prevSlide} onNext={nextSlide} />

<style>
    /* Splash screen + page chrome only. Section styles live in their own
       components; shared utilities live in src/app.css. This block mirrors
       the critical splash CSS inlined in index.html — keep the two in sync
       when styling the splash (the critical CSS paints first paint, these
       styles own the rest of the lifetime). */

    #splash-screen {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: #100c07;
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

    /* A sharp rectangle (no rounded morphing), filled with the Win95 chrome
       color, with bevel edges, accent text and liquid. */
    .insert-coin-btn {
        position: relative;
        z-index: 2;
        background: var(--win-face);
        border: none;
        border-radius: 0;
        color: var(--win-face-text);
        font-family: "VT323", ui-monospace, monospace;
        font-size: 3rem;
        padding: 14px 38px;
        cursor: pointer;
        text-transform: uppercase;
        box-shadow:
            inset 2px 2px 0 var(--win-hi),
            inset -2px -2px 0 var(--win-lo),
            0 5px 0 rgba(0, 0, 0, 0.45);
        overflow: hidden; /* keep the liquid inside the button bounds */
        isolation: isolate; /* keep the blend scoped to the button */
        transition:
            filter 0.2s ease,
            box-shadow 0.15s ease,
            transform 0.15s ease;
    }

    .insert-coin-btn:hover {
        filter: brightness(1.06);
    }

    .insert-coin-btn:active {
        transform: translateY(2px);
        box-shadow:
            inset -2px -2px 0 var(--win-hi),
            inset 2px 2px 0 var(--win-lo),
            0 2px 0 rgba(0, 0, 0, 0.45);
    }

    /* A flat solid accent circle that follows the cursor inside the button
       (plain follow — no stretch animation). Its diameter equals the button
       width. mix-blend-mode: screen keeps the label legible over it. */
    .insert-coin-liquid {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        aspect-ratio: 1;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 20px rgba(195, 148, 53, 0.9);
        transform: translate(
            calc(var(--liquid-x, -999px) - 50%),
            calc(var(--liquid-y, -999px) - 50%)
        );
        transition:
            transform 0.12s ease-out,
            opacity 0.15s ease;
        mix-blend-mode: screen;
        pointer-events: none;
        opacity: 0;
        z-index: 2; /* above the label so it can blend with it */
    }

    .insert-coin-btn:hover .insert-coin-liquid {
        opacity: 1;
    }

    /* Press splash: a ring bursts from the click point (clipped by the
       button's overflow:hidden) before the intro zooms the button away. */
    .insert-coin-ring {
        position: absolute;
        left: var(--ring-x, 50%);
        top: var(--ring-y, 50%);
        width: 40px;
        height: 40px;
        margin-left: -20px;
        margin-top: -20px;
        border-radius: 50%;
        border: 3px solid var(--accent);
        box-shadow: 0 0 12px var(--accent);
        mix-blend-mode: screen;
        opacity: 0;
        pointer-events: none;
        z-index: 2;
    }

    .insert-coin-btn.ring-burst .insert-coin-ring {
        animation: liquid-ring 0.38s ease-out;
    }

    @keyframes liquid-ring {
        0% {
            opacity: 0.9;
            transform: scale(0.3);
        }
        100% {
            opacity: 0;
            transform: scale(3);
        }
    }

    .insert-coin-label {
        position: relative;
        z-index: 1; /* beneath the blending liquid/ring, so they blend with it */
    }

    .insert-coin-btn:focus-visible {
        outline: 1px dotted var(--cream);
        outline-offset: 3px;
    }

    @media (prefers-reduced-motion: reduce) {
        /* No press splash — the static bevel on hover still signals
           interactivity. */
        .insert-coin-liquid,
        .insert-coin-ring {
            display: none;
        }
        .insert-coin-btn:hover {
            filter: brightness(1.06);
        }
    }

    .site-container {
        opacity: 0;
        visibility: hidden;
    }
</style>
