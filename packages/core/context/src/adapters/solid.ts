/**
 * Solid.js Adapter for Transluminescence
 * Provides Solid signals and directives
 */

import { createSignal, onMount, onCleanup, Accessor } from 'solid-js';
import { tl, TLOptions, TLEffect, TLState } from '../index';

/**
 * Create transluminescence effect with Solid signals
 */
export function createTL(options: TLOptions = {}) {
    let effectRef: TLEffect | null = null;

    const apply = (el: HTMLElement) => {
        effectRef = tl.apply(el, options) as TLEffect;
    };

    const remove = () => {
        effectRef?.remove();
        effectRef = null;
    };

    const update = (newOptions: Partial<TLOptions>) => {
        effectRef?.update(newOptions);
    };

    return { apply, remove, update };
}

/**
 * Solid directive for use with `use:tl`
 */
export function tlDirective(el: HTMLElement, accessor: Accessor<TLOptions>) {
    const effect = tl.apply(el, accessor()) as TLEffect;

    onCleanup(() => effect.remove());
}

/**
 * Reactive state signal
 */
export function createTLState() {
    const [state, setState] = createSignal<TLState>(tl.getState());

    onMount(() => {
        const unsub = tl.subscribe((s) => setState(s));
        onCleanup(unsub);
    });

    return {
        state,
        toggle: tl.toggle,
        configure: tl.configure,
    };
}

export { tl };
