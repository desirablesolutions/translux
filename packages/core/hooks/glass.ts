/**
 * TRANSLUX Glass Effect
 * Academic Refactor
 */

import { Configuration } from '@/core/types';
import * as E from 'fp-ts/Either';
import { pipe } from 'fp-ts/function';

export interface GlassTemplate {
    readonly id: string;
    readonly svg: string;
}

/**
 * Generates the SVG filter for Liquid Glass.
 * Uses a functional approach to build the string.
 */
export const createGlassFilter = (config: Configuration): GlassTemplate => {
    const id = `tl-filter-${Math.random().toString(36).substr(2, 9)}`;
    const intensity = config.intensity === 'high' ? 30 : 15;
    
    const svg = `
    <svg style="position: absolute; width: 0; height: 0; pointer-events: none;" aria-hidden="true">
        <defs>
            <filter id="${id}" x="-20%" y="-20%" width="140%" height="140%">
                <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="5" result="noise">
                    <animate attributeName="baseFrequency" values="0.012;0.015;0.012" dur="10s" repeatCount="indefinite"/>
                </feTurbulence>
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="${intensity}" xChannelSelector="R" yChannelSelector="G" />
            </filter>
        </defs>
    </svg>`;

    return { id, svg };
};

/**
 * Effect Injector
 */
export const injectGlass = (element: HTMLElement, config: Configuration): void => {
    const template = createGlassFilter(config);
    const container = document.createElement('div');
    container.innerHTML = template.svg;
    document.body.appendChild(container);

    element.style.filter = `url(#${template.id})`;
};
