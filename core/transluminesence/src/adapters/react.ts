/**
 * React Adapter for Transluminescence
 * Provides React hooks wrapping the core API
 */

import { useRef, useEffect, useCallback, useState } from 'react';
import { tl, TLOptions, TLEffect, TLState } from '../index';

/**
 * Hook to apply transluminescence to a ref'd element
 */
export function useTL(options: TLOptions = {}) {
    const ref = useRef<HTMLElement>(null);
    const effectRef = useRef<TLEffect | null>(null);

    useEffect(() => {
        if (ref.current && !effectRef.current) {
            effectRef.current = tl.apply(ref.current, options) as TLEffect;
        }
        return () => {
            effectRef.current?.remove();
            effectRef.current = null;
        };
    }, []);

    useEffect(() => {
        effectRef.current?.update(options);
    }, [options]);

    const update = useCallback((newOptions: Partial<TLOptions>) => {
        effectRef.current?.update(newOptions);
    }, []);

    const remove = useCallback(() => {
        effectRef.current?.remove();
        effectRef.current = null;
    }, []);

    return { ref, update, remove };
}

/**
 * Hook for multiple elements
 */
export function useTLMultiple(options: TLOptions = {}) {
    const effectsRef = useRef<TLEffect[]>([]);

    const apply = useCallback(
        (elements: Element[] | NodeList) => {
            effectsRef.current.forEach((e) => e.remove());
            effectsRef.current = tl.apply(elements, options) as TLEffect[];
        },
        [options]
    );

    const removeAll = useCallback(() => {
        effectsRef.current.forEach((e) => e.remove());
        effectsRef.current = [];
    }, []);

    useEffect(() => removeAll, [removeAll]);

    return { apply, removeAll };
}

/**
 * Hook for global state
 */
export function useTLState() {
    const [state, setState] = useState<TLState>(tl.getState());

    useEffect(() => {
        return tl.subscribe(setState);
    }, []);

    return {
        state,
        toggle: tl.toggle,
        configure: tl.configure,
    };
}

export { tl };
