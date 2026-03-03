/**
 * TRANSLUX Blend Modes Unit Tests
 * Test coverage for RGB channel separation and chromatic aberration
 */

import { describe, it, expect } from 'vitest';
import {
    generateChannelSeparation,
    generatePrismEffect,
    generateChromaticFilter,
    generateGlassChromaticFilter,
    CHANNEL_MATRICES,
    DEFAULT_CHROMATIC_CONFIG,
    DEFAULT_PRISM_CONFIG,
    type ChromaticConfig,
} from '../packages/core/hooks/blend-modes';

describe('Channel Matrices', () => {
    it('contains red, green, blue matrices', () => {
        expect(CHANNEL_MATRICES.red).toBeDefined();
        expect(CHANNEL_MATRICES.green).toBeDefined();
        expect(CHANNEL_MATRICES.blue).toBeDefined();
    });

    it('red matrix isolates red channel', () => {
        // First row should be 1 0 0 0 0 (keeps red)
        expect(CHANNEL_MATRICES.red).toContain('1 0 0 0 0');
    });

    it('green matrix isolates green channel', () => {
        // Second row should be 0 1 0 0 0 (keeps green)
        expect(CHANNEL_MATRICES.green).toContain('0 1 0 0 0');
    });

    it('blue matrix isolates blue channel', () => {
        // Third row should be 0 0 1 0 0 (keeps blue)
        expect(CHANNEL_MATRICES.blue).toContain('0 0 1 0 0');
    });
});

describe('Default Configurations', () => {
    it('has default chromatic config', () => {
        expect(DEFAULT_CHROMATIC_CONFIG).toBeDefined();
        expect(DEFAULT_CHROMATIC_CONFIG.blendMode).toBe('screen');
        expect(DEFAULT_CHROMATIC_CONFIG.intensity).toBe(1.0);
    });

    it('has default prism config', () => {
        expect(DEFAULT_PRISM_CONFIG).toBeDefined();
        expect(DEFAULT_PRISM_CONFIG.spread).toBe(3);
        expect(DEFAULT_PRISM_CONFIG.angle).toBe(0);
    });

    it('chromatic config has RGB offsets', () => {
        expect(DEFAULT_CHROMATIC_CONFIG.redOffset).toEqual({ dx: 2, dy: 0 });
        expect(DEFAULT_CHROMATIC_CONFIG.greenOffset).toEqual({ dx: 0, dy: 0 });
        expect(DEFAULT_CHROMATIC_CONFIG.blueOffset).toEqual({ dx: -2, dy: 0 });
    });
});

describe('generateChannelSeparation', () => {
    it('returns non-empty string', () => {
        const result = generateChannelSeparation();
        expect(result).toBeTruthy();
        expect(typeof result).toBe('string');
    });

    it('contains feColorMatrix elements', () => {
        const result = generateChannelSeparation();
        expect(result).toContain('feColorMatrix');
    });

    it('contains feOffset elements', () => {
        const result = generateChannelSeparation();
        expect(result).toContain('feOffset');
    });

    it('contains feBlend elements', () => {
        const result = generateChannelSeparation();
        expect(result).toContain('feBlend');
    });

    it('uses screen blend mode by default', () => {
        const result = generateChannelSeparation();
        expect(result).toContain('mode="screen"');
    });

    it('respects custom blend mode', () => {
        const result = generateChannelSeparation({ blendMode: 'multiply' });
        expect(result).toContain('mode="multiply"');
    });

    it('applies intensity multiplier to offsets', () => {
        const config: Partial<ChromaticConfig> = {
            redOffset: { dx: 4, dy: 0 },
            intensity: 0.5,
        };
        const result = generateChannelSeparation(config);
        // 4 * 0.5 = 2
        expect(result).toContain('dx="2"');
    });

    it('creates all three channel pipelines', () => {
        const result = generateChannelSeparation();
        expect(result).toContain('result="redShifted"');
        expect(result).toContain('result="greenShifted"');
        expect(result).toContain('result="blueShifted"');
    });

    it('blends channels in correct order', () => {
        const result = generateChannelSeparation();
        // Should blend red + green first
        expect(result).toContain('in="redShifted" \n            in2="greenShifted"');
        // Then blend rg + blue
        expect(result).toContain('in="rgBlend" \n            in2="blueShifted"');
    });
});

describe('generatePrismEffect', () => {
    it('returns non-empty string', () => {
        const result = generatePrismEffect();
        expect(result).toBeTruthy();
    });

    it('uses angle to calculate offsets', () => {
        // At 0 degrees, red should offset positive X, blue negative X
        const result = generatePrismEffect({ spread: 3, angle: 0 });
        expect(result).toContain('feOffset');
    });

    it('respects spread parameter', () => {
        const smallSpread = generatePrismEffect({ spread: 1 });
        const largeSpread = generatePrismEffect({ spread: 10 });
        // Different spreads should produce different results
        expect(smallSpread).not.toBe(largeSpread);
    });

    it('respects blend mode', () => {
        const result = generatePrismEffect({ blendMode: 'overlay' });
        expect(result).toContain('mode="overlay"');
    });
});

describe('generateChromaticFilter', () => {
    it('generates complete SVG element', () => {
        const result = generateChromaticFilter('test-id');
        expect(result).toContain('<svg');
        expect(result).toContain('</svg>');
    });

    it('includes filter with correct ID', () => {
        const result = generateChromaticFilter('my-chromatic-filter');
        expect(result).toContain('id="my-chromatic-filter"');
    });

    it('sets display:none on SVG', () => {
        const result = generateChromaticFilter('test');
        expect(result).toContain('style="display:none"');
    });

    it('applies custom chromatic config', () => {
        const result = generateChromaticFilter('test', {
            blendMode: 'multiply',
        });
        expect(result).toContain('mode="multiply"');
    });
});

describe('generateGlassChromaticFilter', () => {
    it('generates complete SVG element', () => {
        const result = generateGlassChromaticFilter('glass-test');
        expect(result).toContain('<svg');
        expect(result).toContain('</svg>');
    });

    it('includes displacement effects', () => {
        const result = generateGlassChromaticFilter('glass-test');
        expect(result).toContain('feTurbulence');
        expect(result).toContain('feDisplacementMap');
    });

    it('includes chromatic aberration effects', () => {
        const result = generateGlassChromaticFilter('glass-test');
        expect(result).toContain('feColorMatrix');
        expect(result).toContain('feBlend');
    });

    it('respects displacement scale', () => {
        const result = generateGlassChromaticFilter('test', {
            displacementScale: 50,
        });
        expect(result).toContain('scale="50"');
    });

    it('respects blur amount', () => {
        const result = generateGlassChromaticFilter('test', {
            blurAmount: 5,
        });
        expect(result).toContain('stdDeviation="5"');
    });
});
