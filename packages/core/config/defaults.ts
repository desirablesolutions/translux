import { Configuration, Color } from '../main/types';

export const DEFAULT_CONFIGURATION: Configuration = {
    color: {
        value: 'rgba(245, 169, 184, 0.4)',
        space: 'rgba'
    },
    intensity: 'low',
    glassiness: 0.6,
    shimmer: true,
    mouseEffect: {
        enabled: true,
        radius: 300,
        power: 0.8
    }
};

/**
 * Trans Pride Colors
 * The original heart of TRANSLUX.
 */
export const TRANS_COLORS = {
    'trans-pink': 'rgba(245, 169, 184, VAR)',
    'trans-blue': 'rgba(91, 206, 250, VAR)',
    'trans-white': 'rgba(255, 255, 255, VAR)',
} as const;

/**
 * Rainbow Pride Colors — Solidarity Extension
 * "There's no LGB without the T."
 */
export const PRIDE_COLORS = {
    red: { value: 'rgba(228, 3, 3, VAR)', space: 'rgba' as const },
    orange: { value: 'rgba(255, 140, 0, VAR)', space: 'rgba' as const },
    yellow: { value: 'rgba(255, 237, 0, VAR)', space: 'rgba' as const },
    green: { value: 'rgba(0, 128, 38, VAR)', space: 'rgba' as const },
    blue: { value: 'rgba(0, 77, 255, VAR)', space: 'rgba' as const },
    purple: { value: 'rgba(117, 7, 135, VAR)', space: 'rgba' as const },
} as const;

/**
 * Progress Pride Colors — Including trans chevron + POC representation
 */
export const PROGRESS_COLORS = {
    ...PRIDE_COLORS,
    'trans-pink': { value: 'rgba(245, 169, 184, VAR)', space: 'rgba' as const },
    'trans-blue': { value: 'rgba(91, 206, 250, VAR)', space: 'rgba' as const },
    'trans-white': { value: 'rgba(255, 255, 255, VAR)', space: 'rgba' as const },
    black: { value: 'rgba(0, 0, 0, VAR)', space: 'rgba' as const },
    brown: { value: 'rgba(97, 57, 21, VAR)', space: 'rgba' as const },
} as const;

/**
 * Resolve a named color to an RGBA string with a given opacity
 */
export const resolveColor = (name: string, opacity: number = 0.4): string => {
    const template = (TRANS_COLORS as Record<string, string>)[name];
    if (!template) return `rgba(245, 169, 184, ${opacity})`; // default to trans-pink
    return template.replace('VAR', opacity.toString());
};

/** @deprecated Use TRANS_COLORS */
export const COLOR_REGISTRY = TRANS_COLORS;
