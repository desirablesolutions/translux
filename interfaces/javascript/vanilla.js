/**
 * Vanilla DOM Adapter for TRANSLUX
 * Pure DOM implementation
 */

import { translux } from '@/index';
import { Configuration } from '@/core/types';

/**
 * Auto-apply to all matching elements
 */
export function autoApply(
    selector: string = '[data-tl], .tl-glass, .tl-container',
    config?: Partial<Configuration>
): void {
    const init = () => {
        translux.apply(selector, config);
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
}

/**
 * Global registration
 */
if (typeof window !== 'undefined') {
    (window as any).translux = translux;
    (window as any).translux_auto = autoApply;
}

export { translux };