<script lang="ts">
    import { onMount, tick } from "svelte";
    import { animate, createTimeline } from "animejs";
    import { stagger } from "animejs/utils";

    // Build-time image pipeline (vite-imagetools + sharp): every image is
    // resized to a set of widths and emitted as AVIF, WebP and JPEG, so the
    // browser downloads only the right size/format for the viewport. See
    // vite.config.js.
    // 2560w variant gives premium (4K / 2x-DPR) displays headroom over the
    // browser upscaling the 1920w fallback. NOTE: the banner source should be
    // at least 2560px wide for that variant to be truly native-res.
    import heroPicture from "./assets/banner/banner-test-1.jpg?w=640;960;1280;1600;1920;2560&format=avif;webp;jpg&as=picture";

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

    /* ---------- Welcome modal ---------- */
    // Storefront messages rotated on each open — like a video-store marquee
    // board cycling its chalkboard specials.
    const storeMessages = [
        "Welcome to the Video.8 Store",
        "New tapes in stock!",
        "Be kind, rewind.",
        "The mystery tape is back in",
        "Members save 10% on rentals",
        "Return rentals by Friday, please",
        "Frank would've wanted you to browse",
        "Fresh popcorn at the counter",
    ];
    let welcomeOpen = false;
    let welcomeMsgIndex = -1;
    let welcomeCloseBtn: HTMLButtonElement | undefined;

    function openWelcome() {
        lastFocused = document.activeElement as HTMLElement | null;
        // Rotate to the next message so the shop says something new each
        // time it opens (first open shows storeMessages[0]).
        welcomeMsgIndex = (welcomeMsgIndex + 1) % storeMessages.length;
        welcomeOpen = true;
        document.body.style.overflow = "hidden";
        landingPage.inert = true;
        tick().then(() => welcomeCloseBtn?.focus());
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
    let closeBtn: HTMLButtonElement | undefined;
    let lastFocused: HTMLElement | null = null;
    let touchStartX = 0;
    let mainLoaded = false;

    // Zoom / pan state for inspecting fine details.
    const ZOOM_LEVEL = 2.5;
    const ZOOM_MAX = 4;
    let scale = 1;
    let panX = 0;
    let panY = 0;
    let frameW = 0;
    let frameH = 0;
    let frameEl: HTMLDivElement | undefined;
    let isPanning = false;
    let isWheelZooming = false;
    let wheelTimer: number | undefined;
    let dragMoved = false;
    let showPanHint = false;
    let panHintTimer: number | undefined;
    let panStartX = 0;
    let panStartY = 0;
    let startPanX = 0;
    let startPanY = 0;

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
        link.imagesrcset = srcset;
        link.imagesizes = "min(85vw, 1600px)";
        document.head.appendChild(link);
    }

    function preloadAround(index: number) {
        preloadScreenshot(index);
        preloadScreenshot((index - 1 + screenshots.length) % screenshots.length);
        preloadScreenshot((index + 1) % screenshots.length);
    }

    function openLightbox(index: number) {
        // Reopening the already-open slide is a no-op (insurance against any
        // future caller — otherwise the keyed frame wouldn't re-render and the
        // loaded image would stay hidden behind mainLoaded = false).
        if (lightboxIndex === index) return;
        lastFocused = document.activeElement as HTMLElement | null;
        mainLoaded = false;
        resetZoom();
        lightboxIndex = index;
        // Lock scroll + make the page behind the modal unfocusable (focus trap).
        document.body.style.overflow = "hidden";
        landingPage.inert = true;
        // Start the current + neighbouring full-res images downloading now.
        preloadAround(index);
        // Focus the close button after the overlay is in the DOM.
        tick().then(() => closeBtn?.focus());
    }

    function closeLightbox() {
        if (lightboxIndex === null) return;
        endPan();
        lightboxIndex = null;
        document.body.style.overflow = "";
        landingPage.inert = false;
        lastFocused?.focus();
    }

    function nextSlide() {
        if (lightboxIndex === null) return;
        endPan();
        mainLoaded = false;
        resetZoom();
        lightboxIndex = (lightboxIndex + 1) % screenshots.length;
        preloadAround(lightboxIndex);
    }

    function prevSlide() {
        if (lightboxIndex === null) return;
        endPan();
        mainLoaded = false;
        resetZoom();
        lightboxIndex = (lightboxIndex - 1 + screenshots.length) % screenshots.length;
        preloadAround(lightboxIndex);
    }

    // Fade the sharp layer in only if this <img> is still the one on screen
    // (a detached slide's late load must not flip the flag for the new slide).
    function onMainImageLoad(event: Event) {
        if ((event.currentTarget as HTMLElement).isConnected) mainLoaded = true;
    }

    /* ---------- Zoom & pan ---------- */
    function measureFrame() {
        if (!frameEl) return;
        // offsetWidth/offsetHeight are transform-independent layout sizes —
        // getBoundingClientRect would return the zoomed rect once scaled up
        // and inflate the pan bounds.
        frameW = frameEl.offsetWidth;
        frameH = frameEl.offsetHeight;
    }

    function resetZoom() {
        scale = 1;
        panX = 0;
        panY = 0;
        showPanHint = false;
        window.clearTimeout(panHintTimer);
    }

    // Keep the panned image inside its bounds: at scale s with the transform
    // origin at the centre, the image can slide at most (s-1) * size / 2. */
    function clampPan() {
        if (scale <= 1) {
            panX = 0;
            panY = 0;
            return;
        }
        const maxX = Math.max(0, ((scale - 1) * frameW) / 2);
        const maxY = Math.max(0, ((scale - 1) * frameH) / 2);
        panX = Math.min(maxX, Math.max(-maxX, panX));
        panY = Math.min(maxY, Math.max(-maxY, panY));
    }

    function toggleZoom() {
        if (scale > 1) {
            resetZoom();
        } else {
            measureFrame();
            // Zoom so the image spans the viewport width, with ~20% extra
            // overflow so there is actually room to pan around it. (A zoom
            // that matches the screen exactly leaves nothing to pan.)
            scale =
                frameW > 0
                    ? Math.min(ZOOM_MAX, Math.max(1.15, (window.innerWidth / frameW) * 1.2))
                    : ZOOM_LEVEL;
            panX = 0;
            panY = 0;
            showPanHint = true;
            window.clearTimeout(panHintTimer);
            panHintTimer = window.setTimeout(() => {
                showPanHint = false;
            }, 2600);
        }
    }

    function onFramePointerDown(event: PointerEvent) {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        // Capture the pointer so every move/up lands on this element even if
        // the cursor leaves it mid-drag (and so nothing else can steal the
        // gesture, e.g. the browser's native image drag).
        try {
            (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
        } catch {
            /* pointer already released */
        }
        isPanning = true;
        dragMoved = false;
        panStartX = event.clientX;
        panStartY = event.clientY;
        startPanX = panX;
        startPanY = panY;
        measureFrame();
    }

    function onFramePointerMove(event: PointerEvent) {
        if (!isPanning) return;
        const dx = event.clientX - panStartX;
        const dy = event.clientY - panStartY;
        // 8px so micro-jitters while panning don't count as a click (which
        // would accidentally toggle the zoom back out).
        if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
            dragMoved = true;
            // They found the pan gesture — drop the hint.
            if (showPanHint) {
                showPanHint = false;
                window.clearTimeout(panHintTimer);
            }
        }
        if (scale > 1) {
            panX = startPanX + dx;
            panY = startPanY + dy;
            clampPan();
        }
    }

    function endPan() {
        isPanning = false;
    }

    function onFramePointerUp() {
        if (!isPanning) return;
        endPan();
        // A click (no drag) toggles zoom in/out.
        if (!dragMoved) toggleZoom();
    }

    function onFrameWheel(event: WheelEvent) {
        const factor = event.deltaY < 0 ? 1.12 : 1 / 1.12;
        const next = Math.min(ZOOM_MAX, Math.max(1, scale * factor));
        // Skip the easing transition while the wheel keeps firing so rapid
        // scrolling doesn't feel laggy; re-enable it shortly after.
        isWheelZooming = true;
        window.clearTimeout(wheelTimer);
        wheelTimer = window.setTimeout(() => {
            isWheelZooming = false;
        }, 160);
        if (next === 1) {
            resetZoom();
            return;
        }
        scale = next;
        measureFrame();
        clampPan();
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
        // so the yellow text never blends into the dark backdrop enough to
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
            // Tidy up in case the component unmounts while the lightbox is open.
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
            <div class="tagline-row">
                <p class="tagline-main wordmark-fill">V8</p>
                <button
                    class="store-enter-btn"
                    aria-label="Open the Video.8 store"
                    on:click={openWelcome}
                >
                    <!-- Marquee: the track holds two identical halves so the
                         translateX(-50%) loop is seamless. aria-hidden +
                         aria-label keep the screen-reader name clean. -->
                    <span class="store-enter-track" aria-hidden="true">
                        <span class="store-enter-item">OPEN ▶</span>
                        <span class="store-enter-item">OPEN ▶</span>
                    </span>
                </button>
            </div>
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
                loading="lazy"
            >
            </iframe>
        </div>
    </section>

    <!-- 4. SCREENSHOT GALLERY -->
    <section class="gallery">
        <div class="grid">
            {#each screenshots as img, i}
                <div
                    class="card"
                    style={`aspect-ratio: ${img.width} / ${img.height}`}
                    role="button"
                    tabindex="0"
                    aria-label={`View screenshot ${i + 1}`}
                    on:mouseenter={() => preloadScreenshot(i)}
                    on:focus={() => preloadScreenshot(i)}
                    on:click={() => openLightbox(i)}
                    on:keydown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            openLightbox(i);
                        }
                    }}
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
                            fetchpriority="low"
                            decoding="async"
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

<!-- Welcome modal (outside .site-container, like the lightbox) -->
{#if welcomeOpen}
    <div
        class="welcome-overlay"
        role="dialog"
        aria-modal="true"
        aria-label={storeMessages[welcomeMsgIndex]}
        on:click={(e) => {
            if (e.target === e.currentTarget) closeWelcome();
        }}
    >
        <div class="welcome-fx film-grain" aria-hidden="true"></div>
        <div class="welcome-panel">
            <p class="welcome-text">{storeMessages[welcomeMsgIndex]}</p>
            <button
                class="welcome-close"
                bind:this={welcomeCloseBtn}
                on:click={closeWelcome}
            >
                Close
            </button>
        </div>
    </div>
{/if}

<!-- Screenshot lightbox (outside .site-container so it renders independently) -->
{#if lightboxIndex !== null && screenshots[lightboxIndex]}
    {@const current = screenshots[lightboxIndex]}
    <div
        class="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="Screenshot preview"
        on:click={(e) => {
            // Only close when the backdrop itself is clicked — never when a
            // child button's click bubbles up.
            if (e.target === e.currentTarget) closeLightbox();
        }}
    >
        <button
            class="lightbox-btn lightbox-close"
            bind:this={closeBtn}
            aria-label="Close preview"
            on:click={closeLightbox}
        >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>

        <button
            class="lightbox-btn lightbox-nav lightbox-prev"
            aria-label="Previous screenshot"
            on:click={prevSlide}
        >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
        </button>

        <figure
            class="lightbox-stage"
            on:click|stopPropagation
            on:touchstart|preventDefault={(e) => {
                touchStartX = e.changedTouches[0].clientX;
            }}
            on:touchend={(e) => {
                // When zoomed, drags pan the image instead of cycling slides.
                if (scale > 1) return;
                const dx = e.changedTouches[0].clientX - touchStartX;
                if (Math.abs(dx) > 48) {
                    dx > 0 ? prevSlide() : nextSlide();
                }
            }}
        >
            {#key lightboxIndex}
                <div
                    class="lightbox-frame"
                    style={`aspect-ratio: ${current.width} / ${current.height}; max-width: min(88vw, calc(78vh * ${current.width} / ${current.height}))`}
                >
                    <div
                        class="lightbox-zoom"
                        bind:this={frameEl}
                        class:is-zoomed={scale > 1}
                        class:is-panning={isPanning}
                        role="button"
                        tabindex="0"
                        aria-label="Zoom screenshot (click to zoom, drag to pan)"
                        style={`transform: translate(${panX}px, ${panY}px) scale(${scale}); transition: ${isPanning || isWheelZooming ? "none" : "transform 0.25s ease"};`}
                        on:pointerdown={onFramePointerDown}
                        on:pointermove={onFramePointerMove}
                        on:pointerup={onFramePointerUp}
                        on:pointercancel={onFramePointerUp}
                        on:wheel|preventDefault={onFrameWheel}
                        on:keydown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                toggleZoom();
                            }
                        }}
                    >
                    <!-- Instant layer: the card-resolution image, already in
                         the browser cache from the lazy-loaded gallery, so the
                         preview paints immediately on open/cycle. -->
                    <picture class="lightbox-ghost" aria-hidden="true">
                        <source
                            type="image/avif"
                            srcset={current.picture.sources.avif}
                            sizes={gallerySizes}
                        />
                        <source
                            type="image/webp"
                            srcset={current.picture.sources.webp}
                            sizes={gallerySizes}
                        />
                        <source
                            type="image/jpeg"
                            srcset={current.picture.sources.jpg}
                            sizes={gallerySizes}
                        />
                        <img
                            src={current.picture.img.src}
                            alt=""
                            class="lightbox-img"
                            decoding="async"
                            draggable="false"
                        />
                    </picture>
                    <!-- Sharp layer: the full-res variant, faded in over the
                         ghost as soon as it has loaded. -->
                    <picture class="lightbox-main">
                        <source
                            type="image/avif"
                            srcset={current.picture.sources.avif}
                            sizes="min(85vw, 1600px)"
                        />
                        <source
                            type="image/webp"
                            srcset={current.picture.sources.webp}
                            sizes="min(85vw, 1600px)"
                        />
                        <source
                            type="image/jpeg"
                            srcset={current.picture.sources.jpg}
                            sizes="min(85vw, 1600px)"
                        />
                        <img
                            src={current.picture.img.src}
                            alt={current.alt}
                            class="lightbox-img"
                            class:is-loaded={mainLoaded}
                            on:load={onMainImageLoad}
                            decoding="async"
                            fetchpriority="high"
                            draggable="false"
                        />
                    </picture>
                    </div>
                </div>
            {/key}
            <figcaption class="lightbox-count" aria-live="polite">
                {lightboxIndex + 1} / {screenshots.length}
            </figcaption>
            {#if showPanHint}
                <span class="lightbox-pan-hint" aria-hidden="true"
                    >Drag to pan</span
                >
            {/if}
        </figure>

        <button
            class="lightbox-btn lightbox-nav lightbox-next"
            aria-label="Next screenshot"
            on:click={nextSlide}
        >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
        </button>
    </div>
{/if}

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
        .badge-dot,
        .store-enter-track,
        .lightbox,
        .lightbox-frame,
        .lightbox-pan-hint,
        .welcome-overlay,
        .welcome-panel,
        .welcome-text::after {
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

    .tagline-row {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 1.25rem;
        margin: 0 0 0.75rem;
    }

    .tagline-main {
        font-family: "Orbitron", sans-serif;
        font-weight: 900;
        font-size: clamp(2.5rem, 6vw, 4rem);
        line-height: 1;
        margin: 0;
    }

    .store-enter-btn {
        position: relative;
        width: 7.5rem;
        max-width: 100%;
        overflow: hidden;
        font-family: "VT323", monospace;
        font-size: 1.1rem;
        letter-spacing: 0.15em;
        text-transform: uppercase;
        color: var(--neon-yellow);
        background: transparent;
        border: 2px solid rgba(255, 213, 0, 0.6);
        border-radius: 8px;
        padding: 0.25rem 0.9rem;
        cursor: pointer;
        box-shadow: 0 0 10px -4px rgba(255, 213, 0, 0.4);
        transition:
            background 0.2s ease,
            box-shadow 0.2s ease,
            transform 0.2s ease;
    }

    /* Neon-marquee label: a scrolling "OPEN ▶" that draws the eye to the
       store entry point. Two identical halves make the -50% loop seamless. */
    .store-enter-track {
        display: inline-flex;
        align-items: center;
        white-space: nowrap;
        animation: store-marquee 5.5s linear infinite;
    }

    .store-enter-item {
        flex: 0 0 auto;
        padding: 0 1.75rem;
    }

    @keyframes store-marquee {
        from {
            transform: translateX(0);
        }
        to {
            transform: translateX(-50%);
        }
    }

    .store-enter-btn:hover {
        background: rgba(255, 213, 0, 0.15);
        box-shadow: 0 0 18px -4px rgba(255, 213, 0, 0.7);
        transform: translateY(-1px);
    }

    .store-enter-btn:focus-visible {
        outline: 2px solid var(--neon-yellow);
        outline-offset: 2px;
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

    /* ---------- Off-screen render skipping ---------- */
    /* Below-the-fold sections skip painting until they scroll near the
       viewport; contain-intrinsic-size reserves an estimated height so the
       scrollbar doesn't jump. */
    .synopsis,
    .trailer-section,
    .gallery,
    .footer {
        content-visibility: auto;
        contain-intrinsic-size: auto 1000px;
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
        cursor: zoom-in;
        transition:
            transform 0.25s ease,
            border-color 0.25s ease,
            box-shadow 0.25s ease;
    }

    .card:focus-visible {
        outline: 2px solid var(--neon-yellow);
        outline-offset: 2px;
    }

    .card:hover {
        transform: translateY(-4px);
        border-color: rgba(255, 213, 0, 0.6);
        box-shadow: 0 14px 40px -14px rgba(255, 213, 0, 0.35);
    }

    .card img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }

    /* ---------- Welcome modal ---------- */
    .welcome-overlay {
        position: fixed;
        inset: 0;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(5, 5, 10, 0.95);
        animation: lightbox-fade 0.2s ease;
    }

    .welcome-fx {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 1;
    }

    .welcome-panel {
        position: relative;
        z-index: 2;
        border: 2px solid rgba(255, 213, 0, 0.6);
        border-radius: 12px;
        background: rgba(10, 10, 12, 0.92);
        box-shadow: 0 0 60px -12px rgba(255, 213, 0, 0.35);
        padding: 3rem 4rem;
        max-width: min(88vw, 640px);
        text-align: center;
        box-sizing: border-box;
        animation: lightbox-pop 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .welcome-text {
        font-family: "VT323", monospace;
        font-size: clamp(1.8rem, 5vw, 3.2rem);
        line-height: 1.1;
        letter-spacing: 0.05em;
        color: var(--neon-yellow);
        text-shadow: 0 0 12px rgba(255, 213, 0, 0.5);
        margin: 0 0 2rem;
    }

    /* Blinking terminal-style cursor (CSS-drawn block, no font dependency). */
    .welcome-text::after {
        content: "";
        display: inline-block;
        width: 0.55em;
        height: 1.05em;
        margin-left: 0.2em;
        vertical-align: -0.12em;
        background: currentColor;
        animation: welcome-blink 1.1s steps(1) infinite;
    }

    @keyframes welcome-blink {
        0%,
        49% {
            opacity: 1;
        }
        50%,
        100% {
            opacity: 0;
        }
    }

    .welcome-close {
        font-family: "VT323", monospace;
        font-size: 1.2rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--neon-yellow);
        background: transparent;
        border: 2px solid rgba(255, 213, 0, 0.6);
        border-radius: 8px;
        padding: 0.4rem 1.6rem;
        cursor: pointer;
        transition:
            background 0.2s ease,
            box-shadow 0.2s ease;
    }

    .welcome-close:hover {
        background: rgba(255, 213, 0, 0.15);
        box-shadow: 0 0 18px -4px rgba(255, 213, 0, 0.7);
    }

    .welcome-close:focus-visible {
        outline: 2px solid var(--neon-yellow);
        outline-offset: 2px;
    }

    /* ---------- Lightbox ---------- */
    .lightbox {
        position: fixed;
        inset: 0;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(5, 5, 10, 0.92);
        backdrop-filter: blur(8px);
        animation: lightbox-fade 0.2s ease;
    }

    @keyframes lightbox-fade {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }

    .lightbox-btn {
        position: absolute;
        z-index: 1001;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        border: 1px solid rgba(255, 213, 0, 0.5);
        background: rgba(10, 10, 12, 0.7);
        color: var(--neon-yellow);
        cursor: pointer;
        transition:
            transform 0.2s ease,
            background 0.2s ease,
            box-shadow 0.2s ease;
    }

    .lightbox-btn svg {
        width: 22px;
        height: 22px;
        fill: none;
        stroke: currentColor;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
    }

    .lightbox-btn:hover {
        transform: scale(1.08);
        background: rgba(255, 213, 0, 0.15);
        box-shadow: 0 0 18px -2px rgba(255, 213, 0, 0.6);
    }

    .lightbox-btn:focus-visible {
        outline: 2px solid var(--neon-yellow);
        outline-offset: 2px;
    }

    .lightbox-close {
        top: 1.25rem;
        right: 1.25rem;
    }

    .lightbox-prev {
        left: 1.25rem;
        top: 50%;
        transform: translateY(-50%);
    }

    .lightbox-next {
        right: 1.25rem;
        top: 50%;
        transform: translateY(-50%);
    }

    .lightbox-prev:hover,
    .lightbox-next:hover {
        transform: translateY(-50%) scale(1.2);
    }

    /* Icon-only nav arrows: no border or pill background — just the glyph. */
    .lightbox-nav {
        border: none;
        background: transparent;
        transition:
            transform 0.2s ease,
            filter 0.2s ease;
    }

    .lightbox-nav svg {
        width: 30px;
        height: 30px;
    }

    .lightbox-nav:hover,
    .lightbox-nav:focus-visible {
        background: transparent;
        box-shadow: none;
        filter: drop-shadow(0 0 10px rgba(255, 213, 0, 0.75));
    }

    .lightbox-stage {
        margin: 0;
        width: min(88vw, 1600px);
        max-height: 86vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.75rem;
    }

    /* The frame always renders at the largest box the viewport allows
       (≤88vw wide, ≤78vh tall) at the image's own aspect ratio, set inline
       via `aspect-ratio` + a height-derived max-width cap. That makes the
       preview fill the screen regardless of the cached placeholder's source
       resolution. */
    .lightbox-frame {
        position: relative;
        width: 100%;
        animation: lightbox-pop 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    }

    /* Both layers stretch to fill the frame; object-fit: contain keeps the
       image's aspect ratio inside the bordered box. */
    .lightbox-frame picture {
        position: absolute;
        inset: 0;
        display: block;
    }

    .lightbox-frame .lightbox-img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        border-radius: 12px;
        /* Never let the browser's native image drag hijack panning. */
        -webkit-user-drag: none;
    }

    /* Zoom/pan target: scales + translates the image. Cursor reflects the
       state, and touch-action hands drags over to our pointer handlers. */
    .lightbox-zoom {
        position: absolute;
        inset: 0;
        cursor: zoom-in;
        user-select: none;
        touch-action: manipulation;
        will-change: transform;
    }

    .lightbox-zoom.is-zoomed {
        cursor: grab;
        touch-action: none;
    }

    .lightbox-zoom.is-zoomed.is-panning {
        cursor: grabbing;
    }

    .lightbox-zoom:focus-visible {
        outline: 2px solid var(--neon-yellow);
        outline-offset: 2px;
        border-radius: 12px;
    }

    /* Sharp layer fades in over the ghost once loaded. */
    .lightbox-main .lightbox-img {
        opacity: 0;
        transition: opacity 0.3s ease;
    }

    .lightbox-main .lightbox-img.is-loaded {
        opacity: 1;
    }

    @keyframes lightbox-pop {
        from {
            opacity: 0;
            transform: scale(0.96);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }

    .lightbox-count {
        font-family: "VT323", monospace;
        font-size: 1.3rem;
        letter-spacing: 0.15em;
        color: var(--neon-yellow);
    }

    .lightbox-pan-hint {
        font-family: "VT323", monospace;
        font-size: 1.1rem;
        letter-spacing: 0.1em;
        color: rgba(255, 213, 0, 0.85);
        padding: 0.15rem 0.85rem;
        border: 1px solid rgba(255, 213, 0, 0.35);
        border-radius: 999px;
        animation: pan-hint-fade 2.6s ease forwards;
    }

    @keyframes pan-hint-fade {
        0%,
        55% {
            opacity: 1;
        }
        100% {
            opacity: 0;
        }
    }

    @media (max-width: 600px) {
        .lightbox-prev {
            left: 0.75rem;
        }
        .lightbox-next {
            right: 0.75rem;
        }
        .lightbox-close {
            top: 0.75rem;
            right: 0.75rem;
        }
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
