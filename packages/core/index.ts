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

    apply: (target: string | HTMLElement, config: Partial<Configuration> = {}) => {
        if (typeof target === 'string') {
            document.querySelectorAll(target).forEach(el => {
                manager.register(el as HTMLElement, config);
            });
        } else {
            manager.register(target, config);
        }
    },

    getManager: () => manager
};

export default translux;
