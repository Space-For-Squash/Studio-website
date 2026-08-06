// ---------------------------------------------------------------------------
// use:glitch — randomized VHS-style glitch bursts (Svelte action)
//
// Drop it on any element to make it glitch at random intervals:
//
//   <h1 use:glitch data-text="VIDEO.8">VIDEO.8</h1>
//
// The action:
//   - adds the base `.glitch` class if missing (the shared visuals live in
//     src/app.css, keyed off `.glitch` + the `.glitching` class)
//   - mirrors the element's text into `data-text` if not already set (the
//     ::before/::after channel layers render it)
//   - fires bursts at random intervals while the element is on screen, and
//     pauses when it scrolls out of view
//   - per burst it randomizes --glitch-dur / --glitch-int and randomly drops
//     the --glitch-cold / --glitch-warm channels (a "0" makes that layer's
//     animation 0s, i.e. invisible — like a damaged tape head)
//   - respects prefers-reduced-motion: no bursts at all
//
// Note: the shared styles set `display: inline-block` on `.glitch` so the
// channel layers overlay inline elements correctly (the wordmark). If you
// drop use:glitch on a block-level element that shouldn't shrink-wrap,
// override the display on it in your own styles.
// ---------------------------------------------------------------------------

/** @typedef {object} GlitchOptions
 *  @property {number} [minDelay]  Minimum gap between bursts, ms. Default 1700.
 *  @property {number} [maxDelay]  Maximum gap between bursts, ms. Default 6700.
 *  @property {number} [firstMin]  Delay before the first burst (min), ms. Default 500.
 *  @property {number} [firstMax]  Delay before the first burst (max), ms. Default 3000.
 *  @property {number} [minDur]    Shortest normal burst, seconds. Default 0.32.
 *  @property {number} [maxDur]    Longest normal burst, seconds. Default 0.52.
 *  @property {number} [bigChance] Probability (0–1) of a stronger "big" burst. Default 0.15.
 *  @property {number} [bigMinDur] Shortest big burst, seconds. Default 0.5.
 *  @property {number} [bigMaxDur] Longest big burst, seconds. Default 0.6.
 *  @property {number} [dropout]   Per-channel dropout probability (0–1). Default 0.18.
 */

const DEFAULTS = {
    minDelay: 1700,
    maxDelay: 6700,
    firstMin: 500,
    firstMax: 3000,
    minDur: 0.32,
    maxDur: 0.52,
    bigChance: 0.15,
    bigMinDur: 0.5,
    bigMaxDur: 0.6,
    dropout: 0.18,
};

/**
 * Svelte action: `use:glitch`.
 * @param {HTMLElement} node
 * @param {Partial<GlitchOptions>} [options]
 * @returns {{ update(options?: Partial<GlitchOptions>): void, destroy(): void }}
 */
export function glitch(node, options = {}) {
    let opts = { ...DEFAULTS, ...options };

    /** @type {ReturnType<typeof setTimeout> | null} */
    let burstTimer = null;
    /** @type {ReturnType<typeof setTimeout> | null} */
    let burstEndTimer = null;
    /** @type {IntersectionObserver | null} */
    let observer = null;
    let active = false;

    // Make the node ready for the shared .glitch styles: the channel layers
    // (::before/::after) render attr(data-text), so mirror the text content
    // unless an explicit data-text was provided. Remember what we changed so
    // destroy() can undo it.
    const addedClass = !node.classList.contains("glitch");
    if (addedClass) node.classList.add("glitch");
    const explicitDataText = node.hasAttribute("data-text");
    if (!explicitDataText) node.setAttribute("data-text", node.textContent ?? "");

    function scheduleBurst(delayMs) {
        clearBurstTimer();
        const delay =
            delayMs ?? opts.minDelay + Math.random() * (opts.maxDelay - opts.minDelay);
        burstTimer = setTimeout(fireBurst, delay);
    }

    function clearBurstTimer() {
        if (burstTimer !== null) {
            clearTimeout(burstTimer);
            burstTimer = null;
        }
    }

    function fireBurst() {
        if (!active) return;
        const big = Math.random() < opts.bigChance;
        const dur = big
            ? opts.bigMinDur + Math.random() * (opts.bigMaxDur - opts.bigMinDur)
            : opts.minDur + Math.random() * (opts.maxDur - opts.minDur);
        node.style.setProperty("--glitch-dur", `${dur.toFixed(3)}s`);
        node.style.setProperty(
            "--glitch-int",
            (big ? 1.7 : 0.9 + Math.random() * 0.6).toFixed(2)
        );
        node.style.setProperty("--glitch-cold", Math.random() < opts.dropout ? "0" : "1");
        node.style.setProperty("--glitch-warm", Math.random() < opts.dropout ? "0" : "1");
        node.classList.add("glitching");
        // NOTE: burstTimer deliberately keeps pointing at the already-fired
        // timeout until the burst ends — the observer's `if (burstTimer ===
        // null)` guard relies on it staying non-null so a second burst can't
        // be scheduled mid-flight. Do not null it here.
        if (burstEndTimer !== null) clearTimeout(burstEndTimer);
        burstEndTimer = setTimeout(() => {
            burstEndTimer = null;
            node.classList.remove("glitching");
            if (active) scheduleBurst();
        }, dur * 1000 + 60);
    }

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        observer = new IntersectionObserver(
            ([entry]) => {
                active = entry.isIntersecting;
                if (active) {
                    if (burstTimer === null) {
                        scheduleBurst(
                            opts.firstMin +
                                Math.random() * (opts.firstMax - opts.firstMin)
                        );
                    }
                } else {
                    clearBurstTimer();
                    if (burstEndTimer !== null) {
                        clearTimeout(burstEndTimer);
                        burstEndTimer = null;
                    }
                    node.classList.remove("glitching");
                }
            },
            { threshold: 0 }
        );
        observer.observe(node);
    }

    return {
        update(nextOptions) {
            opts = { ...opts, ...nextOptions };
            // If the content changed (and data-text wasn't explicit), keep
            // the channel layers rendering the current text.
            if (!explicitDataText) {
                node.setAttribute("data-text", node.textContent ?? "");
            }
        },
        destroy() {
            observer?.disconnect();
            clearBurstTimer();
            if (burstEndTimer !== null) clearTimeout(burstEndTimer);
            node.classList.remove("glitching");
            // Undo what init changed, so a reused node starts clean.
            if (addedClass) node.classList.remove("glitch");
            node.style.removeProperty("--glitch-dur");
            node.style.removeProperty("--glitch-int");
            node.style.removeProperty("--glitch-cold");
            node.style.removeProperty("--glitch-warm");
        },
    };
}
