// ═══════════════════════════════════════════════════════════════════════
// TRANSLUX — Starlight Configuration
// ═══════════════════════════════════════════════════════════════════════
// SINGLE SOURCE OF TRUTH for all Starlight config.
// Edit this file to change sidebar, component overrides, SEO, favicon, etc.
// astro.config.mjs imports and spreads this into starlight().
// ═══════════════════════════════════════════════════════════════════════

import type { StarlightUserConfig } from '@astrojs/starlight/types';

// ─── NAVIGATION LINKS ─────────────────────────────────────────────────
export const navLinks = [
    { label: '🏳️‍🌈 Townhall', href: '/dashboard/' },
    { label: 'Docs', href: '/reference/readme/' },
    { label: 'Solidarity', href: '/solidarity/' },
    { label: 'UI', href: '/ui/' },
    { label: 'Support', href: '/support/' },
    { label: 'About', href: '/about/' },
] as const;

// ─── SOCIAL LINKS ─────────────────────────────────────────────────────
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
export const giscusConfig = {
    repo: 'arepodesir/translux' as `${string}/${string}`,
    repoId: '',
    category: 'General',
    categoryId: '',
    mapping: 'pathname' as const,
    theme: 'transparent_dark',
    lang: 'en',
};

// ─── STARLIGHT CONFIG ─────────────────────────────────────────────────
export const starlightConfig: StarlightUserConfig = {
    title: 'TRANSLUX',
    favicon: '/favicon.svg',

    /** Comprehensive SEO + LGBTQ+ solidarity meta tags */
    head: [
        // ── Favicon override (force SVG) ──
        { tag: 'link', attrs: { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
        { tag: 'link', attrs: { rel: 'manifest', href: '/manifest.webmanifest' } },

        // ── Open Graph ──
        { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
        { tag: 'meta', attrs: { property: 'og:site_name', content: 'TRANSLUX' } },
        { tag: 'meta', attrs: { property: 'og:title', content: 'TRANSLUX — Glassmorphic UI for Trans Solidarity' } },
        { tag: 'meta', attrs: { property: 'og:description', content: 'A premier glassmorphic style-system showing solidarity with LGBTQ+ and human rights. Track anti-trans legislation, access peer-reviewed research, and build beautiful UIs that stand for something.' } },
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://translux.dev/favicon.svg' } },
        { tag: 'meta', attrs: { property: 'og:url', content: 'https://translux.dev' } },
        { tag: 'meta', attrs: { property: 'og:locale', content: 'en_US' } },

        // ── Twitter / X Card ──
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:site', content: '@whoisarepo' } },
        { tag: 'meta', attrs: { name: 'twitter:creator', content: '@whoisarepo' } },
        { tag: 'meta', attrs: { name: 'twitter:title', content: 'TRANSLUX — Glassmorphic UI for Trans Solidarity' } },
        { tag: 'meta', attrs: { name: 'twitter:description', content: 'Open-source glassmorphic design system fighting anti-LGBTQ+ legislation. Civic intelligence meets beautiful UI.' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://translux.dev/favicon.svg' } },

        // ── LGBTQ+ SEO Keywords ──
        { tag: 'meta', attrs: { name: 'keywords', content: 'LGBTQ+, transgender, trans rights, trans flag, pride, glassmorphism, CSS, UI framework, anti-trans legislation, trans legislation tracker, human rights, solidarity, queer, non-binary, gender-affirming care, ACLU, Trevor Project, Trans Lifeline, mutual aid, civic technology, open source, Astro, web design, accessibility, inclusive design, diversity, equity, trans visibility, pride month, trans day of visibility, LGBTQ rights, equality, social justice, activism' } },

        // ── Additional SEO ──
        { tag: 'meta', attrs: { name: 'author', content: 'Arepo Desir' } },
        { tag: 'meta', attrs: { name: 'robots', content: 'index, follow, max-image-preview:large' } },
        { tag: 'meta', attrs: { name: 'theme-color', content: '#ec4899' } },
        { tag: 'meta', attrs: { name: 'color-scheme', content: 'dark light' } },

        // ── TRANSLUX solidarity hooks ──
        { tag: 'meta', attrs: { name: 'translux:solidarity', content: 'true' } },
        { tag: 'meta', attrs: { name: 'translux:tracker', content: 'https://translegislation.com/' } },
        { tag: 'meta', attrs: { name: 'translux:version', content: '1.0.0' } },

        // ── Schema.org JSON-LD ──
        {
            tag: 'script', attrs: { type: 'application/ld+json' }, content: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'WebSite',
                name: 'TRANSLUX',
                url: 'https://translux.dev',
                description: 'A glassmorphic style-system showing solidarity with LGBTQ+ and human rights.',
                author: { '@type': 'Person', name: 'Arepo Desir', url: 'https://github.com/arepodesir' },
                license: 'https://opensource.org/licenses/AGPL-3.0',
                about: { '@type': 'Thing', name: 'LGBTQ+ Rights and Transgender Solidarity' },
            })
        },
    ],

    sidebar: [
        { label: 'LGBTQ+ Rights Townhall', slug: 'dashboard' },
        { label: '🏳️‍⚧️ Solidarity', slug: 'solidarity' },
        { label: '🎨 UI Component Library', slug: 'ui' },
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

    customCss: [
        './src/styles/custom.css',
    ],

    components: {
        Footer: './src/components/Footer.astro',
        SiteTitle: './src/components/SiteTitle.astro',
    },
};
