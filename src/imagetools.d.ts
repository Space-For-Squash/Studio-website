// Type declarations for vite-imagetools `as=picture` query imports
// (e.g. "banner.jpg?w=640;960&format=avif;webp;jpg&as=picture").
// Without these, TypeScript cannot resolve the hashed module specifiers that
// include query strings, and svelte-check fails on the imports.
// NOTE: TS module-name patterns allow at most one `*`, so we match on the
// fixed "as=picture" suffix — every imagetools picture import ends with it.
declare module "*as=picture" {
    const picture: {
        sources: Record<string, string>;
        img: { src: string; w: number; h: number };
    };
    export default picture;
}
