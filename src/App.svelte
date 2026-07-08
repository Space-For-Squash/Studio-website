<script lang="ts">
    import { onMount } from "svelte";
    import { animate, createTimeline } from "animejs";
    import { stagger } from "animejs/utils";
    import { gamesList } from "./lib/gamesData";
    import GameCard from "./lib/GameCard.svelte";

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

<div id="landing-page" bind:this={landingPage}>
    <header>
        <div class="logo">SPACE for SQUASH</div>
        <nav>
            <a href="#games">GAMES</a>
            <a href="#studio">STUDIO</a>
        </nav>
    </header>

    <section class="hero">
        <h1 class="glitch-text">We Make Games</h1>
        <p id="hero-subtext">
            A Sasquach Squashing a Squash. <br />Pushing modern hardware to its
            pixelated limits.
        </p>
    </section>

    <section class="games-section" id="games">
        <h2>// ACTIVE_PROJECTS</h2>
        <div class="grid">
            {#each gamesList as game}
                <GameCard
                    thumbnail={game.thumbnail}
                    title={game.title}
                    description={game.description}
                />
            {/each}
        </div>
    </section>

    <section class="studio-section" id="studio">
        <h2>// about the STUDIO</h2>
        <p>
            SPACE for SQUASH is a game studio from the mind of Andrew Chisomo
            Mbeza, avid gamer & game creator.
        </p>
    </section>
    <section>
        <br />
        <br />
        <br />
    </section>
</div>

<style>
    :global(:root) {
        --bg-color: #0a0a12;
        --neon-pink: #ff0055;
        --neon-cyan: #00f3ff;
        --text-color: #ffffff;
    }

    :global(*) {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
    }

    :global(body) {
        background-color: var(--bg-color);
        color: var(--text-color);
        font-family: "Orbitron", sans-serif;
        overflow-x: hidden;
        background-image:
            linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%),
            linear-gradient(
                90deg,
                rgba(255, 0, 0, 0.06),
                rgba(0, 255, 0, 0.02),
                rgba(0, 0, 255, 0.06)
            );
        background-size:
            100% 4px,
            6px 100%; /* CRT Scanline Simulation */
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

    #landing-page {
        opacity: 0;
        visibility: hidden;
        max-width: 1200px;
        margin: 0 auto;
        padding: 20px;
    }

    header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 30px 0;
        border-bottom: 2px dashed rgba(255, 0, 85, 0.3);
    }

    .logo {
        font-size: 1.8rem;
        font-weight: 900;
        color: var(--neon-cyan);
        text-shadow: 0 0 10px var(--neon-cyan);
    }

    nav a {
        color: var(--text-color);
        text-decoration: none;
        margin-left: 20px;
        font-family: "VT323", monospace;
        font-size: 1.5rem;
        transition: color 0.3s;
    }

    nav a:hover {
        color: var(--neon-pink);
    }

    .hero {
        padding: 100px 0;
        text-align: center;
        position: relative;
    }

    .hero h1 {
        font-size: 4rem;
        text-transform: uppercase;
        letter-spacing: 4px;
        margin-bottom: 20px;
        color: var(--text-color);
    }

    .hero p {
        font-family: "VT323", monospace;
        font-size: 1.8rem;
        color: #8b8ba7;
        max-width: 600px;
        margin: 0 auto 40px auto;
    }

    .games-section {
        padding: 60px 0;
    }

    .games-section h2 {
        font-size: 2rem;
        margin-bottom: 40px;
        color: var(--neon-pink);
        text-transform: uppercase;
    }

    .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 30px;
    }
</style>
