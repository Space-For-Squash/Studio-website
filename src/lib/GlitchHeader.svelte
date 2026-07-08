<script lang="ts">
    import { animate } from "animejs";
    import { random } from "animejs/utils";

    export let title = "Squash the Squash";

    function triggerExplosiveGlitch() {
        animate(".layer-magenta", {
            translateX: () => random(-15, 15),
            skewX: () => random(-10, 10),
            duration: 80,
            direction: "alternate",
            loop: 2,
            ease: "linear",
        });

        animate(".layer-cyan", {
            translateX: () => random(-15, 15),
            skewX: () => random(-10, 10),
            duration: 80,
            direction: "alternate",
            loop: 2,
            ease: "linear",
        });
    }
</script>

<!-- svelte-ignore a11y-no-static-element-interactions -->
<div class="glitch-container" on:mouseenter={triggerExplosiveGlitch}>
    <h1 class="base-title">{title}</h1>
    <h1 class="layer layer-magenta">{title}</h1>
    <h1 class="layer layer-cyan">{title}</h1>
</div>

<style>
    .glitch-container {
        position: relative;
        display: inline-block;
        cursor: pointer;
    }

    .base-title,
    .layer {
        font-size: 4rem;
        font-weight: 900;
        margin: 0;
        text-transform: uppercase;
        font-style: italic;
        letter-spacing: -2px;
    }

    .base-title {
        color: #fff;
        text-shadow: 3px 3px 0px var(--dark-purple);
    }

    .layer {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
    }

    .layer-magenta {
        color: var(--neon-magenta);
        z-index: -1;
        mix-blend-mode: screen;
        transform: translateX(-4px);
    }

    .layer-cyan {
        color: var(--neon-cyan);
        z-index: -2;
        mix-blend-mode: screen;
        transform: translateX(4px);
    }
</style>
