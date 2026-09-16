<script lang="ts">
    import { characters } from "../content";

    export let open: boolean;
    export let activeId: string | null;
    export let onSelect: (id: string) => void;
    export let onClose: () => void;

    $: current = characters.find((c) => c.id === activeId && !c.locked);

    // Move focus to the Close button whenever the dossier opens (the parent
    // restores focus to the triggering "View Profile" button on close).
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
        class="dossier-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Character dossier"
        tabindex="-1"
        on:click={(e) => {
            if (e.target === e.currentTarget) onClose();
        }}
    >
        <div class="v8-window dossier-window">
            <div class="v8-title-bar">
                <span>Video.8 — Character Dossier</span>
                <button
                    class="v8-title-close"
                    use:autofocus
                    aria-label="Close dossier"
                    on:click={onClose}
                >
                    ✕
                </button>
            </div>

            <div class="dossier-body">
                <nav class="dossier-tabs" aria-label="Choose a character">
                    {#each characters as c (c.id)}
                        <button
                            class="dossier-tab"
                            class:active={!c.locked && c.id === activeId}
                            disabled={c.locked}
                            on:click={() => !c.locked && onSelect(c.id)}
                        >
                            {c.locked ? "???" : c.name.toUpperCase()}
                        </button>
                    {/each}
                </nav>

                {#if current}
                    {#key current.id}
                        <div class="dossier-portrait-frame">
                            <img
                                src={current.fullBody}
                                alt={current.name}
                                class="dossier-portrait"
                            />
                        </div>

                        <div class="dossier-info">
                            <h3 class="dossier-name">{current.name}</h3>

                            <dl class="dossier-fields">
                                {#if current.fullName}
                                    <div class="dossier-field">
                                        <dt>Full Name:</dt>
                                        <dd>{current.fullName}</dd>
                                    </div>
                                {/if}
                                {#if current.age}
                                    <div class="dossier-field">
                                        <dt>Age:</dt>
                                        <dd>{current.age}</dd>
                                    </div>
                                {/if}
                                {#if current.occupation}
                                    <div class="dossier-field">
                                        <dt>Occupation:</dt>
                                        <dd>{current.occupation}</dd>
                                    </div>
                                {/if}
                                {#if current.loves}
                                    <div class="dossier-field">
                                        <dt>Loves:</dt>
                                        <dd>{current.loves}</dd>
                                    </div>
                                {/if}
                                {#if current.hates}
                                    <div class="dossier-field">
                                        <dt>Hates:</dt>
                                        <dd>{current.hates}</dd>
                                    </div>
                                {/if}
                            </dl>

                            {#if current.quote}
                                <p class="dossier-quote">“{current.quote}”</p>
                            {/if}
                            {#if current.bio}
                                <p class="dossier-bio">{current.bio}</p>
                            {/if}
                        </div>
                    {/key}
                {/if}
            </div>

            <div class="dossier-footer">
                <span class="dossier-footer-label">VIDEO.8 — CHARACTER FILE</span>
                <button class="cta-btn dossier-close-btn" on:click={onClose}>
                    Close Dossier ✕
                </button>
            </div>
        </div>
    </div>
{/if}

<style>
    /* Same "window floating on a Win95 desktop" treatment as the welcome
       modal + lightbox. */
    .dossier-overlay {
        position: fixed;
        inset: 0;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1.5rem;
        background-color: rgba(47, 46, 44, 0.96);
        background-image: repeating-conic-gradient(
            rgba(211, 66, 21, 0.06) 0% 25%,
            transparent 0% 50%
        );
        background-size: 32px 32px;
        animation: dossier-fade 0.2s ease;
    }

    @keyframes dossier-fade {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }

    .dossier-window {
        width: min(94vw, 860px);
        max-width: 100%;
        max-height: calc(100vh - 3rem);
        display: flex;
        flex-direction: column;
        animation: dossier-pop 0.18s steps(3);
    }

    @keyframes dossier-pop {
        from {
            opacity: 0;
            transform: scale(0.96);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }

    .dossier-body {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        padding: 1.5rem;
        display: grid;
        grid-template-columns: 110px auto 1fr;
        gap: 1.5rem;
        text-align: left;
    }

    .dossier-tabs {
        grid-column: 1;
        grid-row: 1 / span 2;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    .dossier-tab {
        font-family: var(--font-mono);
        font-size: 0.85rem;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--win-face-text);
        background: var(--win-well);
        border: none;
        border-radius: 0;
        padding: 0.5rem 0.4rem;
        cursor: pointer;
        box-shadow:
            inset 1px 1px 0 var(--win-shadow),
            inset -1px -1px 0 var(--win-hi);
        transition: filter 0.15s ease, box-shadow 0.15s ease;
    }

    .dossier-tab:not(:disabled):hover {
        filter: brightness(1.05);
    }

    .dossier-tab.active {
        background: var(--accent);
        color: var(--win-title-text);
        box-shadow:
            inset 1px 1px 0 rgba(255, 255, 255, 0.35),
            inset -1px -1px 0 rgba(0, 0, 0, 0.35);
    }

    .dossier-tab:disabled {
        cursor: default;
        opacity: 0.55;
    }

    .dossier-tab:focus-visible {
        outline: 1px dotted var(--fg);
        outline-offset: 2px;
    }

    .dossier-portrait-frame {
        grid-column: 2;
        grid-row: 1 / span 2;
        background: var(--bg);
        border: 2px solid var(--win-shadow);
        box-shadow:
            inset 1px 1px 0 var(--win-hi),
            inset -1px -1px 0 var(--win-shadow);
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding: 0.75rem;
    }

    .dossier-portrait {
        width: 160px;
        max-width: 100%;
        height: auto;
        display: block;
    }

    .dossier-info {
        grid-column: 3;
        grid-row: 1 / span 2;
        min-width: 0;
    }

    .dossier-name {
        font-family: var(--font-display);
        font-size: 1.6rem;
        font-weight: 900;
        color: var(--fg);
        margin: 0 0 0.75rem;
    }

    .dossier-fields {
        margin: 0 0 1rem;
    }

    .dossier-field {
        display: flex;
        gap: 0.5rem;
        font-family: var(--font-body);
        font-size: 0.95rem;
        line-height: 1.6;
        margin: 0 0 0.15rem;
    }

    .dossier-field dt {
        flex: 0 0 auto;
        color: var(--accent);
    }

    .dossier-field dd {
        margin: 0;
        color: var(--fg);
    }

    .dossier-quote {
        font-family: var(--font-body);
        font-style: italic;
        font-size: 1.05rem;
        color: var(--accent);
        margin: 0 0 1rem;
    }

    .dossier-bio {
        font-family: var(--font-body);
        font-size: 0.95rem;
        line-height: 1.7;
        color: var(--fg);
        margin: 0;
    }

    .dossier-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        padding: 0.75rem 1.5rem;
        border-top: 1px solid var(--win-shadow);
    }

    .dossier-footer-label {
        font-family: var(--font-mono);
        font-size: 0.8rem;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--win-face-text);
        opacity: 0.75;
    }

    .dossier-close-btn {
        font-size: 0.95rem;
        padding: 0.4rem 1.1rem;
    }

    @media (max-width: 640px) {
        .dossier-body {
            grid-template-columns: 1fr 1fr;
            grid-template-rows: auto auto;
        }

        .dossier-tabs {
            grid-column: 1 / -1;
            grid-row: 1;
            flex-direction: row;
            flex-wrap: wrap;
        }

        .dossier-tab {
            flex: 1 1 auto;
        }

        .dossier-portrait-frame {
            grid-column: 1;
            grid-row: 2;
        }

        .dossier-info {
            grid-column: 2;
            grid-row: 2;
        }

        .dossier-footer {
            flex-direction: column;
            align-items: stretch;
            text-align: center;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .dossier-overlay,
        .dossier-window {
            animation: none;
        }
    }
</style>
