// ═══════════════════════════════════════════════════════════════════════
// TRANSLUX — Starlight Configuration
// ═══════════════════════════════════════════════════════════════════════
// This is the SINGLE SOURCE OF TRUTH for all Starlight config.
// Edit this file to change the site title, sidebar, component overrides,
// favicon, head meta tags, and custom CSS paths.
//
// astro.config.mjs imports and spreads this object into starlight().
// ═══════════════════════════════════════════════════════════════════════

import type { StarlightUserConfig } from '@astrojs/starlight/types';

// ─── NAVIGATION LINKS ─────────────────────────────────────────────────
// Used by SiteTitle.astro for the header nav. Edit to add/remove links.
export const navLinks = [
    { label: '🏳️‍🌈 Townhall', href: '/dashboard/' },
    { label: 'Docs', href: '/reference/readme/' },
    { label: 'Support', href: '/support/' },
    { label: 'About', href: '/about/' },
] as const;

// ─── SOCIAL LINKS ─────────────────────────────────────────────────────
// Used by SiteTitle.astro and Footer.astro. Edit to add/remove socials.
export const socialLinks = [
    { label: 'GitHub', href: 'https://github.com/arepodesir/translux', icon: 'github' },
    { label: 'Twitter / X', href: 'https://twitter.com/whoisarepo', icon: 'x' },
    { label: 'Bluesky', href: 'https://bsky.app/profile/whoisarepo', icon: 'bluesky' },
    { label: 'Mastodon', href: 'https://mastodon.social/@whoisarepo', icon: 'mastodon' },
    { label: 'Instagram', href: 'https://instagram.com/whoisarepo', icon: 'instagram' },
    { label: 'Threads', href: 'https://threads.net/@whoisarepo', icon: 'threads' },
    { label: 'Patreon', href: 'https://www.patreon.com/whoisarepo', icon: 'patreon' },
] as const;

// ─── GISCUS CONFIG ────────────────────────────────────────────────────
// Fill in after installing the Giscus GitHub App on arepodesir/translux.
// Get your values at: https://giscus.app
export const giscusConfig = {
    repo: 'arepodesir/translux' as `${string}/${string}`,
    repoId: '',            // ← paste your repo ID here
    category: 'General',
    categoryId: '',        // ← paste your category ID here
    mapping: 'pathname' as const,
    theme: 'transparent_dark',
    lang: 'en',
};

// ─── STARLIGHT CONFIG ─────────────────────────────────────────────────
// This is spread directly into the starlight() integration call.
export const starlightConfig: StarlightUserConfig = {
    /** Site title shown in the header and browser tab */
    title: 'TRANSLUX',

    /** Path to the favicon SVG (relative to /public) */
    favicon: '/favicon.svg',

    /** Extra <head> tags injected on every page */
    head: [
        {
            tag: 'link',
            attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        },
        {
            tag: 'link',
            attrs: { rel: 'manifest', href: '/manifest.webmanifest' },
        },
        {
            tag: 'meta',
            attrs: { name: 'translux:solidarity', content: 'true' },
        },
        {
            tag: 'meta',
            attrs: { name: 'translux:tracker', content: 'https://translegislation.com/' },
        },
    ],

    /**
     * Sidebar navigation structure.
     * - Use `slug` for internal doc pages
     * - Use `autogenerate` to auto-discover pages in a directory
     */
    sidebar: [
        { label: 'LGBTQ+ Rights Townhall', slug: 'dashboard' },
        {
            label: 'Guides',
            items: [
                { label: 'Installation', slug: 'guides/installation' },
                { label: 'Core Interfaces', slug: 'guides/interfaces' },
                { label: 'Usage & API', slug: 'guides/usage' },
                { label: 'Townhall Deep-Dive', slug: 'guides/townhall' },
            ],
        },
        {
            label: 'Resources',
            items: [
                { label: 'Overview', slug: 'resources/overview' },
                { label: 'Research Library', slug: 'resources/research-library' },
                { label: 'Crisis Lines', slug: 'resources/crisis-lines' },
                { label: 'Organizations', slug: 'resources/organizations' },
            ],
        },
        {
            label: 'Reference',
            autogenerate: { directory: 'reference' },
        },
    ],

    /**
     * Custom CSS files loaded on every page.
     * Add new stylesheets here to extend the design system.
     */
    customCss: [
        './src/styles/custom.css',
    ],

    /**
     * Component overrides — swap any Starlight built-in component with a custom one.
     * Keys are component names, values are paths relative to the project root.
     *
     * Available components to override:
     *   Footer, Header, Hero, Head, SiteTitle, Sidebar, PageTitle,
     *   ContentPanel, ThemeProvider, SkipLink, etc.
     *
     * See: https://starlight.astro.build/reference/overrides/
     */
    components: {
        Footer: './src/components/Footer.astro',
        SiteTitle: './src/components/SiteTitle.astro',
    },
};
