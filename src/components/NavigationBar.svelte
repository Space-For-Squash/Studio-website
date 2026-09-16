<script lang="ts">
    import { onMount, tick } from "svelte";
    import { socials, platforms, studioLogos } from "../content";

    // Two of these are real page navigations (Home, Characters); the rest
    // are in-page anchors on the home page. There's no router library here
    // — the parent (App.svelte) owns the two-route pushState logic.
    export let route: "home" | "characters";
    export let onNavigate: (path: string) => void;

    type NavLink = { key: string; label: string; path: string; anchor?: string };

    const navLinks: NavLink[] = [
        { key: "home", label: "Home", path: "/", anchor: "home" },
        { key: "story", label: "The Story", path: "/", anchor: "story" },
        { key: "characters", label: "Characters", path: "/characters" },
        { key: "trailer", label: "Media", path: "/", anchor: "trailer" },
    ];

    // Which home-page anchor is currently in view — a lightweight scroll-spy
    // for the nav underline. Meaningless (and unused) while on /characters.
    let activeAnchor = "home";
    let menuOpen = false;
    let observer: IntersectionObserver | null = null;
    let observedEls: HTMLElement[] = [];

    function closeMenu() {
        menuOpen = false;
    }

    function isActive(link: NavLink) {
        return link.path === "/characters"
            ? route === "characters"
            : route === "home" && activeAnchor === link.anchor;
    }

    function handleNavClick(event: MouseEvent, link: NavLink) {
        event.preventDefault();
        closeMenu();
        if (link.path === "/characters") {
            onNavigate("/characters");
            return;
        }
        if (route !== "home") {
            // Leaving the Characters page — navigate home, then scroll once
            // the home sections have mounted.
            onNavigate("/");
            tick().then(() => document.getElementById(link.anchor!)?.scrollIntoView());
            return;
        }
        document.getElementById(link.anchor!)?.scrollIntoView();
    }

    // Home's sections mount/unmount as `route` swaps (the Characters page
    // replaces them entirely), so re-attach the scroll-spy observer to
    // whatever anchors currently exist each time the route changes.
    async function resyncObserver() {
        if (!observer) return;
        await tick();
        observedEls.forEach((el) => observer!.unobserve(el));
        observedEls = navLinks
            .filter((l) => l.anchor)
            .map((l) => document.getElementById(l.anchor!))
            .filter((el): el is HTMLElement => el !== null);
        observedEls.forEach((el) => observer!.observe(el));
    }

    function onRouteChange(_route: typeof route) {
        resyncObserver();
    }
    $: onRouteChange(route);

    onMount(() => {
        observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) activeAnchor = entry.target.id;
                }
            },
            { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
        );
        resyncObserver();
        return () => observer?.disconnect();
    });
</script>

<header class="navbar">
    <div class="nav-container">
        <a
            href="/"
            class="nav-logo"
            aria-label="VIDEO.8 Home"
            on:click={(e) => handleNavClick(e, navLinks[0])}
        >
            {#if studioLogos[0]}
                <img src={studioLogos[0].src} alt="" class="nav-logo-mark" />
            {/if}
            <span class="logo-text">VIDEO.8</span>
        </a>

        <nav class="nav-links" class:open={menuOpen} aria-label="Main navigation">
            {#each navLinks as link (link.key)}
                <a
                    href={link.path === "/characters" ? "/characters" : `#${link.anchor}`}
                    class="nav-link"
                    class:active={isActive(link)}
                    on:click={(e) => handleNavClick(e, link)}
                >
                    {link.label}
                </a>
            {/each}
        </nav>

        <div class="nav-actions">
            {#each socials as social (social.name)}
                <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="nav-icon-btn"
                    aria-label={social.name}
                >
                    <svg viewBox="0 0 24 24" class="nav-icon" aria-hidden="true">
                        {@html social.svg}
                    </svg>
                </a>
            {/each}

            {#if platforms.length > 0}
                <a href={platforms[0].url} class="cta-btn nav-wishlist-btn">
                    {platforms[0].sub}
                    {platforms[0].label} ▶
                </a>
            {/if}

            <button
                class="nav-toggle"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                on:click={() => (menuOpen = !menuOpen)}
            >
                <span class="nav-toggle-bar"></span>
                <span class="nav-toggle-bar"></span>
                <span class="nav-toggle-bar"></span>
            </button>
        </div>
    </div>
</header>

<style>
    .navbar {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 100;
        background: var(--win-well);
        border-bottom: 1px solid var(--win-shadow);
        box-shadow: 0 2px 0 rgba(0, 0, 0, 0.1);
    }

    .nav-container {
        position: relative;
        max-width: var(--section-max);
        margin: 0 auto;
        padding: 0.6rem 1.5rem;
        display: flex;
        align-items: center;
        gap: 2rem;
    }

    .nav-logo {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        text-decoration: none;
        flex: 0 0 auto;
    }

    .nav-logo-mark {
        width: 34px;
        height: 34px;
        display: block;
    }

    .logo-text {
        font-family: var(--font-display);
        font-size: 1.25rem;
        font-weight: 900;
        color: var(--fg);
        letter-spacing: 0.05em;
    }

    .nav-links {
        display: flex;
        gap: 0.25rem;
        flex: 1;
        justify-content: center;
    }

    .nav-link {
        display: inline-flex;
        align-items: center;
        padding: 0.5rem 0.9rem;
        color: var(--fg);
        text-decoration: none;
        font-family: var(--font-mono);
        font-size: 0.95rem;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        border-bottom: 2px solid transparent;
        transition: color 0.15s ease, border-color 0.15s ease;
    }

    .nav-link:hover {
        color: var(--accent);
    }

    .nav-link.active {
        color: var(--accent);
        border-color: var(--accent);
    }

    .nav-actions {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        flex: 0 0 auto;
    }

    .nav-icon-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        color: var(--win-face-text);
        background: var(--win-face);
        box-shadow:
            inset 1px 1px 0 var(--win-hi),
            inset -1px -1px 0 var(--win-lo);
        transition: filter 0.15s ease;
    }

    .nav-icon-btn:hover {
        filter: brightness(1.08);
    }

    .nav-icon {
        width: 16px;
        height: 16px;
        fill: currentColor;
    }

    .nav-wishlist-btn {
        font-size: 0.85rem;
        padding: 0.45rem 1rem;
        white-space: nowrap;
    }

    /* Hidden on desktop — the links row is always visible there. */
    .nav-toggle {
        display: none;
        flex-direction: column;
        justify-content: center;
        gap: 4px;
        width: 34px;
        height: 34px;
        padding: 0;
        background: var(--win-face);
        border: none;
        cursor: pointer;
        box-shadow:
            inset 1px 1px 0 var(--win-hi),
            inset -1px -1px 0 var(--win-lo);
    }

    .nav-toggle-bar {
        width: 18px;
        height: 2px;
        margin: 0 auto;
        background: var(--win-face-text);
        display: block;
    }

    @media (max-width: 860px) {
        .nav-links {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            flex-direction: column;
            gap: 0;
            background: var(--win-well);
            border-top: 1px solid var(--win-shadow);
            border-bottom: 1px solid var(--win-shadow);
            box-shadow: 0 4px 0 rgba(0, 0, 0, 0.15);
        }

        .nav-links.open {
            display: flex;
        }

        .nav-link {
            padding: 0.85rem 1.5rem;
            border-bottom: 1px solid rgba(0, 0, 0, 0.08);
        }

        .nav-link.active {
            border-left: 3px solid var(--accent);
            border-bottom: 1px solid rgba(0, 0, 0, 0.08);
        }

        .nav-wishlist-btn {
            display: none;
        }

        .nav-toggle {
            display: flex;
        }
    }

    @media (max-width: 480px) {
        .nav-container {
            padding: 0.5rem 1rem;
            gap: 1rem;
        }

        .logo-text {
            font-size: 1.05rem;
        }

        .nav-logo-mark {
            width: 28px;
            height: 28px;
        }
    }
</style>
