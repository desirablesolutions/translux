import { Configuration } from '@/core/types';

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

export const COLOR_REGISTRY = {
    'trans-pink': 'rgba(245, 169, 184, VAR)',
    'trans-blue': 'rgba(91, 206, 250, VAR)',
    'trans-white': 'rgba(255, 255, 255, VAR)',
};
