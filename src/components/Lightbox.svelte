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
        <button
            class="lightbox-btn lightbox-close"
            use:autofocus
            aria-label="Close preview"
            on:click={onClose}
        >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>

        <button
            class="lightbox-btn lightbox-nav lightbox-prev"
            aria-label="Previous screenshot"
            on:click={onPrev}
        >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
        </button>

        <!-- Touch swipe cycles slides (the backdrop close is guarded by the
             e.target === e.currentTarget check, so no click handler is needed
             here). The swipe is intentionally on a non-interactive element. -->
        <figure
            class="lightbox-stage"
            on:touchstart|preventDefault={(e) => {
                touchStartX = e.changedTouches[0].clientX;
            }}
            on:touchend={(e) => {
                // When zoomed, drags pan the image instead of cycling slides.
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
            {#if showPanHint}
                <span class="lightbox-pan-hint" aria-hidden="true"
                    >Drag to pan</span
                >
            {/if}
            <figcaption class="lightbox-count" aria-live="polite">
                {index + 1} / {screenshots.length}
            </figcaption>
        </figure>

        <button
            class="lightbox-btn lightbox-nav lightbox-next"
            aria-label="Next screenshot"
            on:click={onNext}
        >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
        </button>
    </div>
{/if}

<style>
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

    @media (prefers-reduced-motion: reduce) {
        .lightbox,
        .lightbox-frame,
        .lightbox-pan-hint {
            animation: none;
        }
    }
</style>
