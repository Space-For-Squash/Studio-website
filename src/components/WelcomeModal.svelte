<script lang="ts">
    import { welcomeBlurb } from "../content";

    export let open: boolean;
    export let onClose: () => void;

    // Move focus to the Close button whenever the modal opens (the parent
    // restores focus to the Enter button on close). The action runs on mount,
    // which happens fresh each time {#if open} flips to true — no reactive
    // state or afterUpdate needed.
    function autofocus(node: HTMLElement) {
        node.focus();
    }
</script>

{#if open}
    <!-- Backdrop click-to-close is deliberate: keyboard users close via the
         Close button or Escape. tabindex=-1 makes the dialog root focusable
         for focus management without adding it to the tab order. -->
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <div
        class="welcome-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="About VIDEO.8"
        tabindex="-1"
        on:click={(e) => {
            if (e.target === e.currentTarget) onClose();
        }}
    >
        <div class="v8-window welcome-window">
            <div class="v8-title-bar">
                <span>Video.8 — About</span>
                <button
                    class="v8-title-close"
                    use:autofocus
                    aria-label="Close"
                    on:click={onClose}
                >
                    ✕
                </button>
            </div>
            <div class="welcome-body">
                {#each welcomeBlurb as block, i (block.kind + block.text)}
                    {#if block.kind === "h1"}
                        <!-- The first h1 is the dialog's title heading; any
                             further h1s are taglines (kept as plain text so
                             they don't duplicate heading levels). -->
                        {#if i === 0}
                            <h2 class="welcome-h1">{block.text}</h2>
                        {:else}
                            <p class="welcome-h1 tagline">{block.text}</p>
                        {/if}
                    {:else if block.kind === "h2"}
                        <h3 class="welcome-h2">{block.text}</h3>
                    {:else}
                        <p class="welcome-p">{block.text}</p>
                    {/if}
                {/each}
                <button class="welcome-close" on:click={onClose}>Close</button>
            </div>
        </div>
    </div>
{/if}

<style>
    /* A store "window" floating on a Win95 desktop (faint checkerboard
       wallpaper behind it). */
    .welcome-overlay {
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

    .welcome-window {
        width: min(92vw, 760px);
        max-width: 100%;
        max-height: calc(100vh - 3rem);
        display: flex;
        flex-direction: column;
        animation: lightbox-pop 0.18s steps(3);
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

    .welcome-body {
        padding: 1.75rem 2.25rem 2.25rem;
        box-sizing: border-box;
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        text-align: left;
    }

    /* The blurb's title ("V8"). */
    .welcome-h1 {
        font-family: var(--font-display);
        font-weight: 900;
        font-size: clamp(1.5rem, 3vw, 2rem);
        line-height: 1.1;
        color: var(--accent-bright);
        margin: 0 0 0.35rem;
    }

    /* Extra # lines become mono taglines ("Frank is missing. …"). */
    .welcome-h1.tagline {
        font-family: var(--font-mono);
        font-weight: 400;
        font-size: 1.35rem;
        letter-spacing: 0.08em;
        color: var(--accent);
        margin: 0 0 1.5rem;
    }

    /* Section headings ("## Run Frank's Video Store" …). */
    .welcome-h2 {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: 1.05rem;
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--fg);
        margin: 1.75rem 0 0.5rem;
        padding-bottom: 0.35rem;
        border-bottom: 1px solid rgba(195, 148, 53, 0.35);
    }

    .welcome-p {
        font-family: var(--font-body);
        font-size: 1.05rem;
        line-height: 1.75;
        color: rgba(232, 223, 200, 0.85);
        margin: 0 0 1rem;
        max-width: 65ch;
    }

    /* Raised Win95 Close button, same bevel language as .cta-btn. */
    .welcome-close {
        font-family: var(--font-mono);
        font-size: 1.2rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--win-face-text);
        background: var(--win-face);
        border: none;
        border-radius: 0;
        padding: 0.4rem 1.6rem;
        margin-top: 1.5rem;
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

    .welcome-close:hover {
        filter: brightness(1.06);
    }

    .welcome-close:active {
        transform: translateY(2px);
        box-shadow:
            inset -2px -2px 0 var(--win-hi),
            inset 2px 2px 0 var(--win-lo),
            0 1px 0 rgba(0, 0, 0, 0.45);
    }

    .welcome-close:focus-visible {
        outline: 1px dotted var(--cream);
        outline-offset: 3px;
    }

    @media (max-width: 600px) {
        .welcome-body {
            padding: 1.25rem 1.25rem 1.75rem;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .welcome-overlay,
        .welcome-window {
            animation: none;
        }
    }
</style>
