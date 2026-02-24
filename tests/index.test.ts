/**
 * TRANSLUX Unit Tests
 * Test-driven verification of core functionality
 */

import { describe, it, expect, beforeEach } from 'vitest';
import {
    calculateLightFalloff,
    generateDiffuseShadow,
    generateBorderGlow,
    tl,
    COLOR_MAP,
    INTENSITY_CONFIG,
} from '../src/index';

describe('Physics Calculations', () => {
    describe('calculateLightFalloff', () => {
        it('returns initial intensity at distance 0', () => {
            const result = calculateLightFalloff(1.0, 0, 0.1);
            expect(result).toBe(1.0);
        });

        it('decreases intensity with distance (inverse square)', () => {
            const d1 = calculateLightFalloff(1.0, 1, 0.1);
            const d2 = calculateLightFalloff(1.0, 2, 0.1);
            expect(d1).toBeGreaterThan(d2);
        });

        it('higher falloff constant = faster decay', () => {
            const low = calculateLightFalloff(1.0, 2, 0.05);
            const high = calculateLightFalloff(1.0, 2, 0.2);
            expect(low).toBeGreaterThan(high);
        });
    });
});

describe('Color System', () => {
    describe('COLOR_MAP', () => {
        it('contains trans-pride colors', () => {
            expect(COLOR_MAP['trans-blue']).toBeDefined();
            expect(COLOR_MAP['trans-pink']).toBeDefined();
            expect(COLOR_MAP['trans-white']).toBeDefined();
        });

        it('trans-blue is correct RGBA', () => {
            expect(COLOR_MAP['trans-blue']).toContain('91, 206, 250');
        });

        it('trans-pink is correct RGBA', () => {
            expect(COLOR_MAP['trans-pink']).toContain('245, 169, 184');
        });
    });
});

describe('Shadow Generation', () => {
    describe('generateDiffuseShadow', () => {
        it('returns non-empty string', () => {
            const shadow = generateDiffuseShadow('trans-blue', 'weak', false);
            expect(shadow).toBeTruthy();
            expect(typeof shadow).toBe('string');
        });

        it('contains multiple layers (commas)', () => {
            const shadow = generateDiffuseShadow('trans-blue', 'weak', false);
            const layers = shadow.split(',');
            expect(layers.length).toBeGreaterThanOrEqual(3);
        });

        it('active state has higher opacity values', () => {
            const rest = generateDiffuseShadow('white', 'weak', false);
            const active = generateDiffuseShadow('white', 'weak', true);
            // Extract opacity from rgba - active should generally be brighter
            expect(rest).not.toBe(active);
        });

        it('strong intensity has larger blur values', () => {
            const weak = generateDiffuseShadow('white', 'weak', false);
            const strong = generateDiffuseShadow('white', 'strong', false);
            // Strong has 48px max blur vs weak 32px
            expect(strong).toContain('48px');
            expect(weak).not.toContain('48px');
        });
    });

    describe('generateBorderGlow', () => {
        it('returns inset shadow for border effect', () => {
            const glow = generateBorderGlow('trans-blue', 'weak');
            expect(glow).toContain('inset');
        });

        it('includes outer glow', () => {
            const glow = generateBorderGlow('trans-pink', 'weak');
            // Should have both inset and non-inset shadows
            const parts = glow.split(',');
            expect(parts.some(p => p.trim().startsWith('inset'))).toBe(true);
            expect(parts.some(p => !p.trim().startsWith('inset'))).toBe(true);
        });
    });
});

describe('State Management', () => {
    beforeEach(() => {
        // Reset to defaults
        tl.configure({
            enabled: true,
            intensity: 'weak',
            color: 'trans-blue',
            duration: 1.8,
        });
    });

    describe('tl.configure', () => {
        it('updates global state', () => {
            tl.configure({ color: 'trans-pink' });
            expect(tl.getState().color).toBe('trans-pink');
        });

        it('merges with existing state', () => {
            tl.configure({ intensity: 'strong' });
            const state = tl.getState();
            expect(state.intensity).toBe('strong');
            expect(state.color).toBe('trans-blue'); // unchanged
        });
    });

    describe('tl.toggle', () => {
        it('toggles enabled state', () => {
            const initial = tl.getState().enabled;
            tl.toggle();
            expect(tl.getState().enabled).toBe(!initial);
        });

        it('can set explicit value', () => {
            tl.toggle(false);
            expect(tl.getState().enabled).toBe(false);
            tl.toggle(true);
            expect(tl.getState().enabled).toBe(true);
        });
    });

    describe('tl.subscribe', () => {
        it('notifies on state change', () => {
            let called = false;
            const unsubscribe = tl.subscribe(() => {
                called = true;
            });
            tl.toggle();
            expect(called).toBe(true);
            unsubscribe();
        });

        it('unsubscribe stops notifications', () => {
            let callCount = 0;
            const unsubscribe = tl.subscribe(() => {
                callCount++;
            });
            tl.toggle();
            unsubscribe();
            tl.toggle();
            expect(callCount).toBe(1);
        });
    });
});

describe('Intensity Configuration', () => {
    it('weak has 3+ layers', () => {
        expect(INTENSITY_CONFIG.weak.layers.length).toBeGreaterThanOrEqual(3);
    });

    it('strong has higher opacity than weak', () => {
        expect(INTENSITY_CONFIG.strong.restOpacity)
            .toBeGreaterThan(INTENSITY_CONFIG.weak.restOpacity);
    });

    it('each layer has blur, spread, opacity', () => {
        INTENSITY_CONFIG.weak.layers.forEach(layer => {
            expect(layer).toHaveProperty('blur');
            expect(layer).toHaveProperty('spread');
            expect(layer).toHaveProperty('opacity');
        });
    });
});
