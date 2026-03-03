/**
 * TRANSLUX Pride Flag Header Component
 * 
 * A standalone web component that renders a pride flag in the header.
 * On hover, it transitions with a blur/reveal to show the trans flag
 * and displays the quote: "There's no LGB without the T."
 * 
 * Usage:
 *   <translux-pride-header></translux-pride-header>
 * 
 * Or via JavaScript:
 *   import { createPrideHeader } from 'translux/components/pride-header';
 *   createPrideHeader(document.querySelector('.header'));
 */

// ============================================================================
// COMPONENT CSS
// ============================================================================

export const PRIDE_HEADER_CSS = `
.tl-pride-header {
    position: relative;
    width: 100%;
    height: 48px;
    overflow: hidden;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
}

/* Pride Flag — Default visible state */
.tl-pride-flag {
    position: absolute;
    inset: 0;
    background: linear-gradient(
        180deg,
        #E40303 0%,     #E40303 16.66%,
        #FF8C00 16.66%, #FF8C00 33.33%,
        #FFED00 33.33%, #FFED00 50%,
        #008026 50%,    #008026 66.66%,
        #004DFF 66.66%, #004DFF 83.33%,
        #750787 83.33%, #750787 100%
    );
    transition: filter 0.6s cubic-bezier(0.23, 1, 0.32, 1),
                opacity 0.6s cubic-bezier(0.23, 1, 0.32, 1);
    z-index: 2;
}

/* Trans Flag — Hidden behind, revealed on hover */
.tl-trans-flag {
    position: absolute;
    inset: 0;
    background: linear-gradient(
        180deg,
        #5BCEFA 0%,     #5BCEFA 20%,
        #F5A9B8 20%,    #F5A9B8 40%,
        #FFFFFF 40%,    #FFFFFF 60%,
        #F5A9B8 60%,    #F5A9B8 80%,
        #5BCEFA 80%,    #5BCEFA 100%
    );
    z-index: 1;
}

/* Quote overlay — revealed with the trans flag */
.tl-pride-quote {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 3;
    opacity: 0;
    transition: opacity 0.8s ease 0.2s;
    pointer-events: none;
}

.tl-pride-quote span {
    font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
    font-size: 16px;
    font-weight: 700;
    font-style: italic;
    color: white;
    text-shadow: 
        0 1px 4px rgba(0, 0, 0, 0.6),
        0 0 20px rgba(91, 206, 250, 0.4),
        0 0 40px rgba(245, 169, 184, 0.3);
    letter-spacing: 0.04em;
    padding: 0 24px;
    text-align: center;
}

/* Hover: blur the pride flag to reveal trans flag + quote */
.tl-pride-header:hover .tl-pride-flag,
.tl-pride-header:focus .tl-pride-flag {
    filter: blur(12px);
    opacity: 0.15;
}

.tl-pride-header:hover .tl-pride-quote,
.tl-pride-header:focus .tl-pride-quote {
    opacity: 1;
}

/* Accessibility: focus-visible for keyboard nav */
.tl-pride-header:focus-visible {
    outline: 2px solid #5BCEFA;
    outline-offset: 2px;
}

/* Watermark logo */
.tl-pride-watermark {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    z-index: 4;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 11px;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.6);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    letter-spacing: 0.1em;
    text-transform: uppercase;
    transition: color 0.3s ease;
}

.tl-pride-header:hover .tl-pride-watermark {
    color: rgba(255, 255, 255, 0.9);
}
`.trim();

// ============================================================================
// COMPONENT HTML
// ============================================================================

export const PRIDE_QUOTES = [
    "There's no LGB without the T.",
    "There are no rights without the T.",
] as const;

/**
 * Generate the pride header HTML.
 */
export const generatePrideHeader = (
    quote: string = PRIDE_QUOTES[0]!,
    showWatermark: boolean = true
): string => {
    return `
<div class="tl-pride-header" tabindex="0" role="banner" aria-label="Pride & Trans Solidarity Banner">
    <div class="tl-trans-flag" aria-hidden="true"></div>
    <div class="tl-pride-flag" aria-hidden="true"></div>
    <div class="tl-pride-quote" aria-live="polite">
        <span>"${quote}"</span>
    </div>
    ${showWatermark ? '<div class="tl-pride-watermark" aria-hidden="true">✨ TRANSLUX</div>' : ''}
</div>
    `.trim();
};

// ============================================================================
// DOM INJECTION
// ============================================================================

/**
 * Create and inject the pride header into the DOM.
 * @param target — Element to inject into (defaults to document.body prepend)
 * @param quote — Override the default quote
 */
export const createPrideHeader = (
    target?: HTMLElement | null,
    quote?: string
): HTMLElement | null => {
    if (typeof document === 'undefined') return null;

    // Inject styles (idempotent)
    if (!document.querySelector('style[data-tl-pride]')) {
        const style = document.createElement('style');
        style.setAttribute('data-tl-pride', 'true');
        style.textContent = PRIDE_HEADER_CSS;
        document.head.appendChild(style);
    }

    // Create element
    const container = document.createElement('div');
    container.innerHTML = generatePrideHeader(quote);
    const header = container.firstElementChild as HTMLElement;

    // Inject
    if (target) {
        target.prepend(header);
    } else {
        document.body.prepend(header);
    }

    return header;
};

/**
 * Custom element registration (Web Component)
 */
export const registerPrideHeaderElement = (): void => {
    if (typeof customElements === 'undefined') return;
    if (customElements.get('translux-pride-header')) return;

    class TransluxPrideHeader extends HTMLElement {
        connectedCallback() {
            const quote = this.getAttribute('quote') || PRIDE_QUOTES[0];
            const watermark = this.getAttribute('watermark') !== 'false';

            // Inject styles
            if (!document.querySelector('style[data-tl-pride]')) {
                const style = document.createElement('style');
                style.setAttribute('data-tl-pride', 'true');
                style.textContent = PRIDE_HEADER_CSS;
                document.head.appendChild(style);
            }

            this.innerHTML = generatePrideHeader(quote!, watermark);
        }
    }

    customElements.define('translux-pride-header', TransluxPrideHeader);
};

export default {
    PRIDE_HEADER_CSS,
    PRIDE_QUOTES,
    generatePrideHeader,
    createPrideHeader,
    registerPrideHeaderElement,
};
