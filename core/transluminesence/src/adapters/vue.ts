/**
 * Vue Adapter for Transluminescence
 * Provides Vue 3 composables and directives
 */

import { ref, onMounted, onUnmounted, watch, Ref, reactive } from 'vue';
import { tl, TLOptions, TLEffect, TLState } from '../index';

/**
 * Vue composable for transluminescence
 */
export function useTL(options: TLOptions = {}) {
    const elementRef = ref<HTMLElement | null>(null);
    let effect: TLEffect | null = null;

    onMounted(() => {
        if (elementRef.value) {
            effect = tl.apply(elementRef.value, options) as TLEffect;
        }
    });

    onUnmounted(() => {
        effect?.remove();
    });

    const update = (newOptions: Partial<TLOptions>) => {
        effect?.update(newOptions);
    };

    const remove = () => {
        effect?.remove();
        effect = null;
    };

    return { ref: elementRef, update, remove };
}

/**
 * Vue directive for v-tl
 */
export const vTL = {
    mounted(el: HTMLElement, binding: { value?: TLOptions }) {
        const effect = tl.apply(el, binding.value ?? {}) as TLEffect;
        (el as any).__tl_effect = effect;
    },
    updated(el: HTMLElement, binding: { value?: TLOptions }) {
        const effect = (el as any).__tl_effect as TLEffect;
        effect?.update(binding.value ?? {});
    },
    unmounted(el: HTMLElement) {
        const effect = (el as any).__tl_effect as TLEffect;
        effect?.remove();
        delete (el as any).__tl_effect;
    },
};

/**
 * Reactive global state
 */
export function useTLState() {
    const state = reactive<TLState>({ ...tl.getState() });

    onMounted(() => {
        const unsub = tl.subscribe((s) => Object.assign(state, s));
        onUnmounted(unsub);
    });

    return {
        state,
        toggle: tl.toggle,
        configure: tl.configure,
    };
}

export { tl };
