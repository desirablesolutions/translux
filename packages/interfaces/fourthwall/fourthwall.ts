/**
 * Fourthwall Adapter for TRANSLUX
 * Refactored for Academic Excellence - v3.1
 */

import { Configuration } from '@/core/types';
import { DEFAULT_CONFIGURATION } from '@/config/defaults';

export const FW_SELECTORS = [
    '.button',
    '.hero__heading',
    '.hero__text',
    '.header__link',
    '.mobile-menu__link',
    '.text-carousel__text',
    '.text-carousel__line',
    '.text-blocks__title',
    '.text-blocks__text',
    '.collections-list__item-title',
    '.collections-list__item',
    '.newsletter__heading',
    '.donations__heading',
    '.input-field__input',
    '.input-field__label',
    '.radio-button__label',
    '.announcement-bar__label',
    '.header__logo-link',
    '.mobile-menu__social-link',
    '.product-card',
    '.collection-card',
    '.card',
    '.header',
    '.footer',
    '.announcement-bar',
    '.newsletter',
    '.section',
    '.mobile-menu',
    'button',
    'input[type="submit"]',
    'input[type="text"]',
    'input[type="email"]',
    'input[type="number"]',
    'textarea',
    'a'
];

export const FW_GLASS_SELECTORS = [
    '.header',
    '.footer',
    '.card',
    '.product-card',
    '.collection-card',
    '.newsletter',
    '.announcement-bar',
    '.mobile-menu__content',
    '.cart-drawer',
    '.mobile-menu',
    '.collections-list__item',
    '.donation-form',
    '.text-carousel__container'
];

/**
 * Generates Fourthwall-specific CSS overrides
 */
export const generateFourthwallCSS = (config: Configuration = DEFAULT_CONFIGURATION): string => {
    const glassSelectors = FW_GLASS_SELECTORS.join(',\n');
    const allSelectors = FW_SELECTORS.join(',\n');

    return `
        /* Fourthwall Specific Integration */
        :root {
            --tl-fw-color: ${config.color.value};
        }

        /* Enforce Glassiness on FW Components */
        ${glassSelectors} {
            background: rgba(255, 255, 255, 0.05) !important;
            backdrop-filter: blur(12px) saturate(180%) !important;
            -webkit-backdrop-filter: blur(12px) saturate(180%) !important;
            border: 1px solid rgba(245, 169, 184, 0.2) !important;
            border-radius: 12px !important;
            position: relative !important;
            overflow: hidden !important;
        }

        /* Persistent Shimmer on all FW Containers */
        ${glassSelectors.split(',').map(s => `${s.trim()}::after`).join(',\n')} {
            content: '' !important;
            position: absolute !important;
            inset: -50% !important;
            background: linear-gradient(
                45deg,
                transparent 45%,
                rgba(255, 255, 255, 0.08) 50%,
                transparent 55%
            ) !important;
            animation: tl-shimmer 4s infinite linear !important;
            pointer-events: none !important;
            z-index: 1 !important;
        }

        /* Hover Inner Borders for FW Components */
        ${glassSelectors.split(',').map(s => `${s.trim()}:hover`).join(',\n')} {
            box-shadow: inset 0 0 0 1px rgba(245, 169, 184, 0.6), 0 0 20px rgba(245, 169, 184, 0.2) !important;
            border-color: rgba(245, 169, 184, 0.5) !important;
        }

        /* Interactive Elements */
        .button, button, input[type="submit"], .header__link {
            transition: all 0.3s ease !important;
        }

        /* Ensure all tracked elements are relative for positioning */
        ${allSelectors} {
            position: relative;
        }
    `;
};

/**
 * Integration Script for Fourthwall
 */
export const getFourthwallScript = (): string => {
    const selectorsJson = JSON.stringify(FW_SELECTORS);
    return `
        (function() {
            console.log('TRANSLUX: Fourthwall Adapter Active');
            
            function init() {
                if (typeof tl === 'undefined') {
                    console.error('TRANSLUX: Core library (tl) not found');
                    return;
                }
                
                const selectors = ${selectorsJson};
                selectors.forEach(selector => {
                    tl.apply(selector);
                });
            }

            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', init);
            } else {
                init();
            }
        })();
    `;
};
