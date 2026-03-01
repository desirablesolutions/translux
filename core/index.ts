/**
 * TRANSLUX - High-Performance Transluminescent Style Kit
 * Academic Refactor - v3.0
 */

export * from '@/core';
export * from '@/effects';
export * from '@/config';
export * from '@/utils';

import { manager } from '@/core/state';
import { Configuration } from '@/core/types';

/**
 * Main entry point for the library.
 */
export const translux = {
    /**
     * Apply the translux effect to an element or selector.
     */
    apply: (target: string | HTMLElement, config: Partial<Configuration> = {}) => {
        if (typeof target === 'string') {
            document.querySelectorAll(target).forEach(el => {
                manager.register(el as HTMLElement, config);
            });
        } else {
            manager.register(target, config);
        }
    },

    /**
     * Get the effect manager instance.
     */
    getManager: () => manager
};

export default translux;
