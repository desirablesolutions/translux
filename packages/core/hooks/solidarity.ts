/**
 * TRANSLUX Solidarity Module
 * 
 * Tag counter, banner logic, and passive human rights awareness integration.
 * "There's no LGB without the T."
 * 
 * This module implements the solidarity metadata protocol:
 * - <meta name="translux:solidarity" content="true" />
 * - <meta name="translux:tracker" content="https://translegislation.com/" />
 * 
 * It also provides embeddable solidarity banners and a distributed
 * tag counting system for measuring adoption across the web.
 */

// ============================================================================
// TYPES
// ============================================================================

export interface SolidarityConfig {
    /** Tracker URL for legislation data */
    trackerUrl: string;
    /** Whether to render the solidarity banner */
    showBanner: boolean;
    /** Banner position */
    bannerPosition: 'top' | 'bottom' | 'footer';
    /** Quote to display */
    quote: string;
    /** Custom branding overlay */
    branding: 'trans' | 'pride' | 'progress';
}

export interface TagCount {
    /** Total sites using translux:solidarity meta tag */
    total: number;
    /** Timestamp of last count */
    lastUpdated: string;
    /** Sites discovered (anonymized domain hashes) */
    sites: string[];
}

export interface SolidarityBanner {
    /** Rendered HTML string */
    html: string;
    /** CSS styles */
    css: string;
    /** Unique banner ID */
    id: string;
}

// ============================================================================
// DEFAULTS
// ============================================================================

export const SOLIDARITY_QUOTES = [
    "There's no LGB without the T.",
    "There are no rights without the T.",
    "Trans rights are human rights.",
    "Solidarity is not optional.",
    "No one is free until we are all free.",
    "The arc of the moral universe bends toward justice.",
] as const;

export const DEFAULT_SOLIDARITY_CONFIG: SolidarityConfig = {
    trackerUrl: 'https://translegislation.com/',
    showBanner: true,
    bannerPosition: 'footer',
    quote: SOLIDARITY_QUOTES[0]!,
    branding: 'progress',
};

// ============================================================================
// TAG DETECTION & COUNTING
// ============================================================================

/**
 * Detect solidarity meta tags on the current page.
 * Returns the tag values if present.
 */
export const detectSolidarityTags = (): { solidarity: boolean; tracker: string | null } => {
    if (typeof document === 'undefined') return { solidarity: false, tracker: null };

    const solidarityMeta = document.querySelector('meta[name="translux:solidarity"]');
    const trackerMeta = document.querySelector('meta[name="translux:tracker"]');

    return {
        solidarity: solidarityMeta?.getAttribute('content') === 'true',
        tracker: trackerMeta?.getAttribute('content') ?? null,
    };
};

/**
 * Inject solidarity meta tags into the document head.
 * Idempotent — will not duplicate existing tags.
 */
export const injectSolidarityTags = (config: Partial<SolidarityConfig> = {}): void => {
    if (typeof document === 'undefined') return;

    const cfg = { ...DEFAULT_SOLIDARITY_CONFIG, ...config };
    const head = document.head;

    // Solidarity tag
    if (!document.querySelector('meta[name="translux:solidarity"]')) {
        const meta = document.createElement('meta');
        meta.name = 'translux:solidarity';
        meta.content = 'true';
        head.appendChild(meta);
    }

    // Tracker tag
    if (!document.querySelector('meta[name="translux:tracker"]')) {
        const meta = document.createElement('meta');
        meta.name = 'translux:tracker';
        meta.content = cfg.trackerUrl;
        head.appendChild(meta);
    }

    // SEO: structured data for solidarity signal
    if (!document.querySelector('script[data-translux-ld]')) {
        const ld = document.createElement('script');
        ld.type = 'application/ld+json';
        ld.setAttribute('data-translux-ld', 'true');
        ld.textContent = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            'name': document.title,
            'url': window.location.origin,
            'potentialAction': {
                '@type': 'ViewAction',
                'name': 'Support Trans Rights',
                'target': cfg.trackerUrl,
            },
        });
        head.appendChild(ld);
    }
};

/**
 * Count active solidarity tags.
 * In a real deployment, this would ping a lightweight counter API.
 * For now, it reads from localStorage as a local counter + beacon.
 */
export const countSolidarityTags = (): TagCount => {
    if (typeof localStorage === 'undefined') {
        return { total: 0, lastUpdated: new Date().toISOString(), sites: [] };
    }

    const key = 'translux:solidarity:count';
    const raw = localStorage.getItem(key);
    const existing: TagCount = raw
        ? JSON.parse(raw)
        : { total: 0, lastUpdated: new Date().toISOString(), sites: [] };

    // Register this site
    const siteHash = btoa(window.location.hostname).slice(0, 12);
    if (!existing.sites.includes(siteHash)) {
        existing.sites.push(siteHash);
        existing.total = existing.sites.length;
        existing.lastUpdated = new Date().toISOString();
        localStorage.setItem(key, JSON.stringify(existing));
    }

    return existing;
};

// ============================================================================
// BANNER GENERATION
// ============================================================================

/**
 * Generate a solidarity banner HTML + CSS.
 * Renders a pride-gradient banner with rotating quotes.
 */
export const generateSolidarityBanner = (
    config: Partial<SolidarityConfig> = {}
): SolidarityBanner => {
    const cfg = { ...DEFAULT_SOLIDARITY_CONFIG, ...config };
    const id = `tl-solidarity-${Date.now()}`;
    const quote = cfg.quote || SOLIDARITY_QUOTES[Math.floor(Math.random() * SOLIDARITY_QUOTES.length)];

    const gradients: Record<string, string> = {
        trans: 'linear-gradient(90deg, #5BCEFA 0%, #F5A9B8 35%, #FFFFFF 50%, #F5A9B8 65%, #5BCEFA 100%)',
        pride: 'linear-gradient(90deg, #E40303 0%, #FF8C00 17%, #FFED00 33%, #008026 50%, #004DFF 67%, #750787 100%)',
        progress: 'linear-gradient(90deg, #000000 0%, #613915 8%, #5BCEFA 16%, #F5A9B8 24%, #FFFFFF 32%, #E40303 40%, #FF8C00 50%, #FFED00 60%, #008026 70%, #004DFF 80%, #750787 100%)',
    };

    const css = `
#${id} {
    position: fixed;
    ${cfg.bannerPosition === 'top' ? 'top: 0' : 'bottom: 0'};
    left: 0; right: 0;
    z-index: 9999;
    padding: 8px 16px;
    background: ${gradients[cfg.branding] || gradients.progress};
    color: white;
    text-align: center;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 14px;
    font-weight: 600;
    text-shadow: 0 1px 3px rgba(0,0,0,0.5);
    letter-spacing: 0.02em;
    cursor: pointer;
    transition: opacity 0.3s ease;
}
#${id}:hover { opacity: 0.9; }
#${id} a { color: white; text-decoration: underline; }
    `.trim();

    const html = `
<div id="${id}" role="banner" aria-label="Solidarity Banner">
    <span>${quote}</span>
    <a href="${cfg.trackerUrl}" target="_blank" rel="noopener noreferrer">Learn more →</a>
</div>
    `.trim();

    return { html, css, id };
};

/**
 * Inject the solidarity banner into the DOM.
 */
export const showSolidarityBanner = (config: Partial<SolidarityConfig> = {}): void => {
    if (typeof document === 'undefined') return;

    const banner = generateSolidarityBanner(config);

    // Inject CSS
    const style = document.createElement('style');
    style.textContent = banner.css;
    document.head.appendChild(style);

    // Inject HTML
    const container = document.createElement('div');
    container.innerHTML = banner.html;
    document.body.appendChild(container.firstElementChild!);
};

// ============================================================================
// AUTO-INIT
// ============================================================================

/**
 * Automatically detect and initialize solidarity features.
 * Call this on page load to:
 * 1. Detect existing solidarity tags
 * 2. Register this site in the counter
 * 3. Optionally show the solidarity banner
 */
export const autoSolidarity = (config: Partial<SolidarityConfig> = {}): void => {
    const tags = detectSolidarityTags();

    if (tags.solidarity) {
        countSolidarityTags();
    } else {
        injectSolidarityTags(config);
        countSolidarityTags();
    }

    const cfg = { ...DEFAULT_SOLIDARITY_CONFIG, ...config };
    if (cfg.showBanner) {
        showSolidarityBanner(config);
    }
};

export default {
    detectSolidarityTags,
    injectSolidarityTags,
    countSolidarityTags,
    generateSolidarityBanner,
    showSolidarityBanner,
    autoSolidarity,
    SOLIDARITY_QUOTES,
    DEFAULT_SOLIDARITY_CONFIG,
};
