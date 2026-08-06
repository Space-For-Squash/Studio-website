import eslint from "@eslint/js";
import svelte from "eslint-plugin-svelte";
import tseslint from "typescript-eslint";
import globals from "globals";

export default tseslint.config(
    {
        ignores: [
            "dist/**",
            "node_modules/**",
            "public/**",
            "scripts/**",
            "pnpm-lock.yaml",
        ],
    },
    eslint.configs.recommended,
    ...tseslint.configs.recommended,
    ...svelte.configs["flat/recommended"],
    {
        // Svelte components use lang="ts" — parse their script blocks with the
        // typescript-eslint parser.
        files: ["**/*.svelte"],
        languageOptions: {
            parserOptions: {
                parser: tseslint.parser,
            },
        },
    },
    {
        languageOptions: {
            globals: {
                ...globals.browser,
            },
        },
        rules: {
            // Allow intentionally-underscored unused vars (e.g. destructuring
            // slots), keep everything else flagged as a warning.
            "no-unused-vars": "off",
            "@typescript-eslint/no-unused-vars": [
                "warn",
                { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
            ],
            // Our only {@html} usages are trusted constant SVG strings
            // authored in src/content.js — never user input.
            "svelte/no-at-html-tags": "off",
            // The `preloaded` Set in App.svelte is pure non-template logic;
            // SvelteSet reactivity isn't needed for it.
            "svelte/prefer-svelte-reactivity": "off",
        },
    },
);
