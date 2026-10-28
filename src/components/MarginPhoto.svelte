<script lang="ts">
    // Real placeholder photos filling the margin (see content.js's
    // marginImages) — shown as-is with just a drop shadow and a slight tilt,
    // no synthetic frame, since most of the source photos already have a
    // polaroid-style border shot into the image itself.
    export let picture; // PictureSet — see content.js
    export let alt = "";
    export let rotate = "-2deg";
    export let width = "var(--margin-fill-size)";
</script>

<picture
    class="margin-photo"
    style="--photo-rotate: {rotate}; --photo-width: {width}"
>
    <source type="image/avif" srcset={picture.sources.avif} />
    <source type="image/webp" srcset={picture.sources.webp} />
    <source type="image/jpeg" srcset={picture.sources.jpg} />
    <img
        src={picture.img.src}
        {alt}
        loading="lazy"
        decoding="async"
        width={picture.img.w}
        height={picture.img.h}
    />
</picture>

<style>
    .margin-photo {
        display: block;
        width: min(var(--photo-width, 200px), 70vw);
    }

    .margin-photo img {
        display: block;
        width: 100%;
        height: auto;
        border-radius: 2px;
        box-shadow: 0 10px 18px rgba(0, 0, 0, 0.35);
        transform: rotate(var(--photo-rotate, -2deg));
    }
</style>
