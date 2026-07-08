<script lang="ts">
    export let thumbnail: string;
    export let title: string;
    export let description: string;
</script>

<div class="game-card">
    <div class="game-thumbnail">{thumbnail}</div>
    <h3>{title}</h3>
    <p>{description}</p>
</div>

<style>
    .game-card {
        background: #111122;
        border: 2px solid #222244;
        padding: 20px;
        border-radius: 4px;
        opacity: 0;
        transform: translateY(30px);
        cursor: pointer;
        position: relative;
        overflow: hidden;
    }

    .game-card:hover {
        border-color: var(--neon-cyan);
        box-shadow: 0 0 15px rgba(0, 243, 255, 0.2);
    }

    .game-thumbnail {
        width: 100%;
        height: 180px;
        background: #1a1a33;
        margin-bottom: 15px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: "VT323", monospace;
        color: #444477;
        font-size: 2rem;
        border: 1px inset #222244;
    }

    .game-card h3 {
        font-size: 1.4rem;
        margin-bottom: 10px;
    }

    .game-card p {
        font-family: "VT323", monospace;
        font-size: 1.2rem;
        color: #a0a0c0;
    }
</style>
