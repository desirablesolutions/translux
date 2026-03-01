/**
 * Transluminescence - Framework-Agnostic Glow Effects Library
 * Single-point functional API with hooks pattern
 */

// ============================================================================
// TYPES
// ============================================================================

export type TLIntensity = 'weak' | 'strong';
export type TLColor = 'white' | 'blue' | 'gold' | 'red' | 'green' | string;

export interface TLOptions {
    intensity?: TLIntensity;
    color?: TLColor;
    duration?: number;
    enabled?: boolean;
}

export interface TLEffect {
    readonly element: Element;
    readonly options: TLOptions;
    remove: () => void;
    update: (options: Partial<TLOptions>) => void;
}

export interface TLState {
    enabled: boolean;
    intensity: TLIntensity;
    color: TLColor;
    duration: number;
}

type Subscriber = (state: TLState) => void;

// ============================================================================
// CONSTANTS
// ============================================================================

const DEFAULT_STATE: TLState = {
    enabled: true,
    intensity: 'weak',
    color: 'white',
    duration: 1.8,
};

const COLOR_MAP: Record<string, string> = {
    white: 'rgba(255, 255, 255, VAR)',
    blue: 'rgba(100, 150, 255, VAR)',
    gold: 'rgba(255, 200, 100, VAR)',
    red: 'rgba(255, 100, 100, VAR)',
    green: 'rgba(100, 255, 150, VAR)',
};

const INTENSITY_CONFIG = {
    weak: {
        restOpacity: 0.25,
        activeOpacity: 0.4,
        layers: [
            { blur: 8, spread: 1, opacity: 0.3 },
            { blur: 16, spread: 2, opacity: 0.2 },
            { blur: 32, spread: 4, opacity: 0.1 },
        ],
    },
    strong: {
        restOpacity: 0.5,
        activeOpacity: 0.7,
        layers: [
            { blur: 12, spread: 2, opacity: 0.4 },
            { blur: 24, spread: 4, opacity: 0.3 },
            { blur: 48, spread: 8, opacity: 0.15 },
        ],
    },
};

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

let globalState: TLState = { ...DEFAULT_STATE };
const subscribers = new Set<Subscriber>();
const activeEffects = new WeakMap<Element, TLEffect>();

const notifySubscribers = (): void => {
    subscribers.forEach((fn) => fn(globalState));
};

// ============================================================================
// SHADOW GENERATION (DIFFUSE LAYERED)
// ============================================================================

const resolveColor = (color: TLColor, opacity: number): string => {
    const template = COLOR_MAP[color] ?? color;
    if (template.includes('VAR')) {
        return template.replace('VAR', String(opacity));
    }
    // Custom rgba - inject opacity
    return template.replace(/[\d.]+\)$/, `${opacity})`);
};

const generateDiffuseShadow = (
    color: TLColor,
    intensity: TLIntensity,
    isActive: boolean
): string => {
    const config = INTENSITY_CONFIG[intensity];
    const opacityMultiplier = isActive ? config.activeOpacity : config.restOpacity;

    return config.layers
        .map(({ blur, spread, opacity }) => {
            const finalOpacity = opacity * opacityMultiplier;
            const colorValue = resolveColor(color, finalOpacity);
            return `0 0 ${blur}px ${spread}px ${colorValue}`;
        })
        .join(', ');
};

// ============================================================================
// ELEMENT EFFECT APPLICATION
// ============================================================================

const applyStyles = (el: HTMLElement, options: TLOptions, isActive: boolean): void => {
    const intensity = options.intensity ?? globalState.intensity;
    const color = options.color ?? globalState.color;
    const duration = options.duration ?? globalState.duration;
    const enabled = options.enabled ?? globalState.enabled;

    if (!enabled) {
        el.style.boxShadow = 'none';
        return;
    }

    el.style.boxShadow = generateDiffuseShadow(color, intensity, isActive);
    el.style.transition = `box-shadow ${duration}s cubic-bezier(0.4, 0, 0.2, 1)`;
    el.style.position = el.style.position || 'relative';
};

const createEffect = (element: Element, options: TLOptions = {}): TLEffect => {
    const el = element as HTMLElement;
    let currentOptions = { ...options };
    let isActive = false;

    const update = (newOptions: Partial<TLOptions>): void => {
        currentOptions = { ...currentOptions, ...newOptions };
        applyStyles(el, currentOptions, isActive);
    };

    const handleEnter = (): void => {
        isActive = true;
        applyStyles(el, currentOptions, true);
    };

    const handleLeave = (): void => {
        isActive = false;
        applyStyles(el, currentOptions, false);
    };

    // Apply initial styles
    applyStyles(el, currentOptions, false);

    // Attach listeners
    el.addEventListener('mouseenter', handleEnter);
    el.addEventListener('mouseleave', handleLeave);
    el.addEventListener('focus', handleEnter);
    el.addEventListener('blur', handleLeave);

    const effect: TLEffect = {
        element,
        options: currentOptions,
        update,
        remove: () => {
            el.removeEventListener('mouseenter', handleEnter);
            el.removeEventListener('mouseleave', handleLeave);
            el.removeEventListener('focus', handleEnter);
            el.removeEventListener('blur', handleLeave);
            el.style.boxShadow = '';
            el.style.transition = '';
            activeEffects.delete(element);
        },
    };

    activeEffects.set(element, effect);
    return effect;
};

// ============================================================================
// PUBLIC API (Single-point functional hooks)
// ============================================================================

/**
 * Apply transluminescence to element(s)
 */
export const apply = (
    target: string | Element | Element[] | NodeList,
    options?: TLOptions
): TLEffect | TLEffect[] => {
    // Selector string
    if (typeof target === 'string') {
        const elements = document.querySelectorAll(target);
        return Array.from(elements).map((el) => createEffect(el, options));
    }

    // NodeList
    if (target instanceof NodeList) {
        return Array.from(target as NodeListOf<Element>).map((el) => createEffect(el, options));
    }

    // Array of elements
    if (Array.isArray(target)) {
        return target.map((el) => createEffect(el, options));
    }

    // Single element
    return createEffect(target, options);
};

/**
 * Remove effect from element(s)
 */
export const remove = (target: string | Element | Element[] | NodeList): void => {
    let elements: Element[];
    if (typeof target === 'string') {
        elements = Array.from(document.querySelectorAll(target));
    } else if (target instanceof NodeList) {
        elements = Array.from(target as NodeListOf<Element>);
    } else if (Array.isArray(target)) {
        elements = target;
    } else {
        elements = [target];
    }

    elements.forEach((el) => {
        const effect = activeEffects.get(el);
        effect?.remove();
    });
};

/**
 * Toggle global enabled state
 */
export const toggle = (enabled?: boolean): boolean => {
    globalState.enabled = enabled ?? !globalState.enabled;
    notifySubscribers();
    return globalState.enabled;
};

/**
 * Configure global defaults
 */
export const configure = (options: Partial<TLState>): TLState => {
    globalState = { ...globalState, ...options };
    notifySubscribers();
    return globalState;
};

/**
 * Get current global state
 */
export const getState = (): Readonly<TLState> => globalState;

/**
 * Subscribe to state changes
 */
export const subscribe = (fn: Subscriber): (() => void) => {
    subscribers.add(fn);
    return () => subscribers.delete(fn);
};

/**
 * Remove all effects
 */
export const cleanup = (): void => {
    document.querySelectorAll('*').forEach((el) => {
        const effect = activeEffects.get(el);
        effect?.remove();
    });
};

// ============================================================================
// SINGLE EXPORT OBJECT (tl namespace)
// ============================================================================

export const tl = {
    apply,
    remove,
    toggle,
    configure,
    getState,
    subscribe,
    cleanup,
    // Expose constants for external use
    INTENSITY_CONFIG,
    COLOR_MAP,
    DEFAULT_STATE,
};

export default tl;
