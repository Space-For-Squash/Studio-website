<script lang="ts">
    import { afterUpdate } from "svelte";
    import { screenshots, gallerySizes } from "../content";

    export let index: number | null;
    export let onClose: () => void;
    export let onPrev: () => void;
    export let onNext: () => void;

    /* ---------- Zoom & pan state ---------- */
    const ZOOM_LEVEL = 2.5;
    const ZOOM_MAX = 4;
    let frameEl: HTMLDivElement | undefined;
    let mainLoaded = false;
    let scale = 1;
    let panX = 0;
    let panY = 0;
    let frameW = 0;
    let frameH = 0;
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
    let touchStartX = 0;
    let lastIndex: number | null = index;

    // React to slide changes only (open / next / prev): reset the per-slide
    // state. Focus moves to the Close button via the autofocus action when the
    // lightbox first opens.
    afterUpdate(() => {
        if (index === lastIndex) return;
        lastIndex = index;
        if (index === null) return;
        isPanning = false;
        mainLoaded = false;
        resetZoom();
    });

    function autofocus(node: HTMLElement) {
        node.focus();
    }

    // Fade the sharp layer in only if this <img> is still the one on screen
    // (a detached slide's late load must not flip the flag for the new slide).
    function onMainImageLoad(event: Event) {
        if ((event.currentTarget as HTMLElement).isConnected) mainLoaded = true;
    }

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
</script>

{#if index !== null && screenshots[index]}
    {@const current = screenshots[index]}
    <!-- Backdrop click-to-close is deliberate: keyboard users close via the
         Close button or Escape. tabindex=-1 makes the dialog root focusable
         for focus management without adding it to the tab order. -->
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <div
        class="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="Screenshot preview"
        tabindex="-1"
        on:click={(e) => {
            // Only close when the backdrop itself is clicked — never when a
            // child button's click bubbles up.
            if (e.target === e.currentTarget) onClose();
        }}
    >
        <div class="v8-window lightbox-window">
            <div class="v8-title-bar">
                <span class="lightbox-title">VIDEO.8 — Screenshot</span>
                <div class="lightbox-title-right">
                    <span class="lightbox-count" aria-live="polite"
                        >{index + 1} / {screenshots.length}</span
                    >
                    <button
                        class="v8-title-close"
                        use:autofocus
                        aria-label="Close preview"
                        on:click={onClose}
                    >
                        ✕
                    </button>
                </div>
            </div>

            <div class="lightbox-body">
                <button
                    class="lightbox-btn lightbox-prev"
                    aria-label="Previous screenshot"
                    on:click={onPrev}
                >
                    ◀
                </button>

                <!-- Touch swipe cycles slides (the backdrop close is guarded
                     by the e.target === e.currentTarget check, so no click
                     handler is needed here). The swipe is intentionally on a
                     non-interactive element. -->
                <figure
                    class="lightbox-stage"
                    on:touchstart|preventDefault={(e) => {
                        touchStartX = e.changedTouches[0].clientX;
                    }}
                    on:touchend={(e) => {
                        // When zoomed, drags pan the image instead of cycling
                        // slides.
                        if (scale > 1) return;
                        const dx = e.changedTouches[0].clientX - touchStartX;
                        if (Math.abs(dx) > 48) {
                            if (dx > 0) onPrev();
                            else onNext();
                        }
                    }}
                >
                    {#key index}
                        <div
                            class="lightbox-frame"
                            style={`aspect-ratio: ${current.width} / ${current.height}; max-width: min(88vw, calc(72vh * ${current.width} / ${current.height}))`}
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
                            <!-- Instant layer: the card-resolution image,
                                 already in the browser cache from the
                                 lazy-loaded gallery, so the preview paints
                                 immediately on open/cycle. -->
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
                            <!-- Sharp layer: the full-res variant, faded in
                                 over the ghost as soon as it has loaded. -->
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
                    {#if showPanHint}
                        <span class="lightbox-pan-hint" aria-hidden="true"
                            >Drag to pan</span
                        >
                    {/if}
                </figure>

                <button
                    class="lightbox-btn lightbox-next"
                    aria-label="Next screenshot"
                    on:click={onNext}
                >
                    ▶
                </button>
            </div>
        </div>
    </div>
{/if}

<style>
    /* The lightbox is a "window" floating on a Win95 desktop: a faint
       checkerboard wallpaper behind it, sharp chrome, square buttons. */
    .lightbox {
        position: fixed;
        inset: 0;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1.5rem;
        background-color: rgba(20, 14, 7, 0.96);
        background-image: repeating-conic-gradient(
            rgba(195, 148, 53, 0.06) 0% 25%,
            transparent 0% 50%
        );
        background-size: 32px 32px;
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

    .lightbox-window {
        width: min(92vw, 1200px);
        max-width: 100%;
        animation: lightbox-pop 0.18s steps(3);
    }

    .lightbox-title {
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
    }

    .lightbox-title-right {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        flex: 0 0 auto;
    }

    .lightbox-count {
        font-family: var(--font-mono);
        font-size: 0.95rem;
        letter-spacing: 0.1em;
        color: var(--win-title-text);
    }

    .lightbox-body {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.75rem;
    }

    .lightbox-stage {
        margin: 0;
        flex: 1;
        min-width: 0;
        max-height: 84vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.75rem;
    }

    /* The frame always renders at the largest box the viewport allows
       (≤88vw wide, ≤72vh tall) at the image's own aspect ratio, set inline
       via `aspect-ratio` + a height-derived max-width cap. */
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
        outline: 1px dotted var(--cream);
        outline-offset: 2px;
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

    /* Square beveled ◀ ▶ buttons, same raised language as .cta-btn. */
    .lightbox-btn {
        flex: 0 0 auto;
        width: 44px;
        height: 44px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        border: none;
        border-radius: 0;
        background: var(--win-face);
        color: var(--win-face-text);
        font-family: var(--font-mono);
        font-size: 1.15rem;
        line-height: 1;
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

    .lightbox-btn:hover {
        filter: brightness(1.08);
    }

    .lightbox-btn:active {
        transform: translateY(2px);
        box-shadow:
            inset -2px -2px 0 var(--win-hi),
            inset 2px 2px 0 var(--win-lo),
            0 1px 0 rgba(0, 0, 0, 0.45);
    }

    .lightbox-btn:focus-visible {
        outline: 1px dotted var(--cream);
        outline-offset: 2px;
    }

    .lightbox-pan-hint {
        font-family: var(--font-mono);
        font-size: 1.1rem;
        letter-spacing: 0.1em;
        color: rgba(195, 148, 53, 0.9);
        background: rgba(20, 14, 7, 0.85);
        padding: 0.15rem 0.85rem;
        border: 1px solid rgba(195, 148, 53, 0.4);
        border-radius: 0;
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
        .lightbox {
            padding: 0.75rem;
        }
        .lightbox-body {
            gap: 0.4rem;
            padding: 0.5rem;
        }
        .lightbox-btn {
            width: 38px;
            height: 38px;
        }
        .lightbox-title {
            font-size: 0.9rem;
        }
        .lightbox-count {
            font-size: 0.85rem;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .lightbox,
        .lightbox-window,
        .lightbox-frame,
        .lightbox-pan-hint {
            animation: none;
        }
    }
</style>
