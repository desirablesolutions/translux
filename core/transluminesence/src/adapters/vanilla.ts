/**
 * Vanilla DOM Adapter for Transluminescence
 * No framework dependencies - pure DOM manipulation
 */

import { tl, TLOptions, TLEffect } from '../index';

/**
 * Auto-apply to all matching elements on DOMContentLoaded
 */
export function autoApply(
    selector: string = '[data-tl], .tl-weak, .tl-strong',
    options?: TLOptions
): TLEffect[] {
    const effects: TLEffect[] = [];

    const init = () => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el) => {
            // Read data attributes for per-element config
            const dataset = (el as HTMLElement).dataset;
            const elementOptions: TLOptions = {
                ...options,
                intensity: (dataset.tlIntensity as 'weak' | 'strong') ?? options?.intensity,
                color: dataset.tlColor ?? options?.color,
            };
            effects.push(tl.apply(el, elementOptions) as TLEffect);
        });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    return effects;
}

/**
 * Apply to element by ID
 */
export function applyById(id: string, options?: TLOptions): TLEffect | null {
    const el = document.getElementById(id);
    return el ? (tl.apply(el, options) as TLEffect) : null;
}

/**
 * Apply to elements by class name
 */
export function applyByClass(className: string, options?: TLOptions): TLEffect[] {
    const elements = document.getElementsByClassName(className);
    return tl.apply(Array.from(elements), options) as TLEffect[];
}

/**
 * jQuery-style chainable API
 */
export function $(selector: string) {
    const elements = document.querySelectorAll(selector);

    return {
        tl(options?: TLOptions): TLEffect[] {
            return tl.apply(elements, options) as TLEffect[];
        },
        elements,
    };
}

// Re-export core
export { tl };

// Global registration for script tag usage
if (typeof window !== 'undefined') {
    (window as any).transluminescence = { tl, autoApply, applyById, applyByClass, $ };
}
