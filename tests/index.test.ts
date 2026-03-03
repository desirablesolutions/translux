/**
 * TRANSLUX Unit Tests
 * Test-driven verification of core functionality mapped to V5 Architecture
 */

import { describe, it, expect } from 'vitest';
import {
    calculateFalloff,
} from '../packages/core/utils/physics';
import { generateGlowCSS } from '../packages/core/hooks/glow';
import {
    TRANS_COLORS,
    PRIDE_COLORS,
    resolveColor
} from '../packages/core/config/defaults';

describe('Physics Calculations', () => {
    describe('calculateFalloff', () => {
        it('returns initial intensity at distance 0', () => {
            const result = calculateFalloff(1.0, 0, 0.1);
            expect(result).toBeCloseTo(1.0, 2);
        });

        it('decreases intensity with distance (inverse square)', () => {
            const d1 = calculateFalloff(1.0, 1, 0.1);
            const d2 = calculateFalloff(1.0, 2, 0.1);
            expect(d1).toBeGreaterThan(d2);
        });

        it('higher falloff constant = faster decay', () => {
            const low = calculateFalloff(1.0, 2, 0.05);
            const high = calculateFalloff(1.0, 2, 0.2);
            expect(low).toBeGreaterThan(high);
        });
    });
});

describe('Color System (V5 Expanded)', () => {
    describe('TRANS_COLORS', () => {
        it('contains trans-pride colors', () => {
            expect(TRANS_COLORS['trans-blue']).toBeDefined();
            expect(TRANS_COLORS['trans-pink']).toBeDefined();
            expect(TRANS_COLORS['trans-white']).toBeDefined();
        });

        it('trans blue is correct RGB', () => {
            expect(TRANS_COLORS['trans-blue']).toBe('rgba(91, 206, 250, VAR)');
        });
    });

    describe('resolveColor', () => {
        it('resolves valid color keys to rgba string', () => {
            expect(resolveColor('trans-pink')).toBe('rgba(245, 169, 184, 0.4)');
            expect(resolveColor('trans-pink', 0.8)).toBe('rgba(245, 169, 184, 0.8)');
        });

        it('falls back to default on invalid keys', () => {
            expect(resolveColor('invalid-color')).toBe('rgba(245, 169, 184, 0.4)');
        });
    });
});

describe('Shadow Generation (Glow)', () => {
    describe('generateGlowCSS', () => {
        it('returns non-empty string', () => {
            const shadow = generateGlowCSS({ value: 'rgba(91, 206, 250, VAR)', space: 'rgba' }, 'low');
            expect(shadow).toBeTruthy();
            expect(typeof shadow).toBe('string');
        });

        it('contains shadow layer properties', () => {
            const shadow = generateGlowCSS({ value: 'rgba(91, 206, 250, VAR)', space: 'rgba' }, 'low');
            expect(shadow).toContain('15px'); // Outer blur layer
        });

        it('maps high intensity correctly with higher opacity', () => {
            // High intensity uses baseOpacity 0.6 vs 0.3
            const weak = generateGlowCSS({ value: 'rgba(255, 255, 255, VAR)', space: 'rgba' }, 'low');
            const high = generateGlowCSS({ value: 'rgba(255, 255, 255, VAR)', space: 'rgba' }, 'high');
            expect(weak).not.toBe(high);
            expect(high).toContain('rgba(255, 255, 255, 0.6)');
            expect(weak).toContain('rgba(255, 255, 255, 0.3)');
        });
    });
});
