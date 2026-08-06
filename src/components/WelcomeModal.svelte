<script lang="ts">
    import { storeMessages } from "../content";

    export let open: boolean;
    export let messageIndex: number;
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
        aria-label={storeMessages[messageIndex]}
        tabindex="-1"
        on:click={(e) => {
            if (e.target === e.currentTarget) onClose();
        }}
    >
        <div class="welcome-fx film-grain" aria-hidden="true"></div>
        <div class="welcome-panel">
            <p class="welcome-text">{storeMessages[messageIndex]}</p>
            <button class="welcome-close" use:autofocus on:click={onClose}>
                Close
            </button>
        </div>
    </div>
{/if}

<style>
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

    @media (prefers-reduced-motion: reduce) {
        .welcome-overlay,
        .welcome-panel,
        .welcome-text::after {
            animation: none;
        }
    }
</style>
