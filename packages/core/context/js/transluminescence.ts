/**
 * Transluminescence Style FSM
 *
 * A finite state machine for managing transluminescence glow effects.
 * Provides typed, functional state transitions for style intensity,
 * enabled state, and color configurations.
 */

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/** Intensity levels for the glow effect */
type TLIntensity = 'weak' | 'strong';

/** Color presets for the glow */
type TLColorPreset = 'white' | 'blue' | 'gold' | 'red' | 'green' | 'inherit';

/** Interaction states that trigger transitions */
type TLInteractionState = 'rest' | 'hover' | 'focus' | 'active' | 'disabled';

/** Motion preference from user settings */
type TLMotionPreference = 'full' | 'reduced';

/** Color scheme preference */
type TLColorScheme = 'light' | 'dark' | 'auto';

/** Main FSM state interface */
interface TLState {
    readonly enabled: boolean;
    readonly intensity: TLIntensity;
    readonly color: TLColorPreset;
    readonly customColor: string | null;
    readonly duration: number; // in seconds
    readonly interaction: TLInteractionState;
    readonly motionPreference: TLMotionPreference;
    readonly colorScheme: TLColorScheme;
}

/** Actions that can trigger state transitions */
type TLAction =
    | { type: 'ENABLE' }
    | { type: 'DISABLE' }
    | { type: 'TOGGLE' }
    | { type: 'SET_INTENSITY'; payload: TLIntensity }
    | { type: 'SET_COLOR'; payload: TLColorPreset }
    | { type: 'SET_CUSTOM_COLOR'; payload: string }
    | { type: 'SET_DURATION'; payload: number }
    | { type: 'SET_INTERACTION'; payload: TLInteractionState }
    | { type: 'SET_MOTION_PREFERENCE'; payload: TLMotionPreference }
    | { type: 'SET_COLOR_SCHEME'; payload: TLColorScheme }
    | { type: 'RESET' };

/** CSS variable mapping */
interface TLCSSVariables {
    '--tl-enabled': '0' | '1';
    '--tl-intensity': TLIntensity;
    '--tl-color-fallback': string;
    '--tl-duration': string;
    '--tl-opacity-weak': string;
    '--tl-opacity-strong': string;
    '--tl-size-rest': string;
    '--tl-size-active': string;
    '--tl-blur-rest': string;
    '--tl-blur-active': string;
}

/** Computed glow values based on state */
interface TLGlowValues {
    readonly spread: number;
    readonly blur: number;
    readonly opacity: number;
    readonly color: string;
}

// ============================================================================
// CONSTANTS
// ============================================================================

/** Default initial state */
const INITIAL_STATE: TLState = {
    enabled: true,
    intensity: 'weak',
    color: 'white',
    customColor: null,
    duration: 1.8,
    interaction: 'rest',
    motionPreference: 'full',
    colorScheme: 'auto',
} as const;

/** Color preset to RGBA mapping */
const COLOR_MAP: Record<TLColorPreset, string> = {
    white: 'rgba(255, 255, 255, 0.6)',
    blue: 'rgba(100, 150, 255, 0.6)',
    gold: 'rgba(255, 200, 100, 0.6)',
    red: 'rgba(255, 100, 100, 0.6)',
    green: 'rgba(100, 255, 150, 0.6)',
    inherit: 'currentColor',
} as const;

/** Intensity to opacity mapping */
const OPACITY_MAP: Record<TLIntensity, { rest: number; active: number }> = {
    weak: { rest: 0.4, active: 0.5 },
    strong: { rest: 0.75, active: 0.85 },
} as const;

/** Size values for each intensity */
const SIZE_MAP: Record<TLIntensity, { rest: number; active: number }> = {
    weak: { rest: 2, active: 6 },
    strong: { rest: 2, active: 9 },
} as const;

/** Blur values for each intensity */
const BLUR_MAP: Record<TLIntensity, { rest: number; active: number }> = {
    weak: { rest: 3, active: 8 },
    strong: { rest: 3, active: 14 },
} as const;

// ============================================================================
// PURE REDUCER FUNCTION
// ============================================================================

/**
 * Pure reducer function for state transitions.
 * Takes current state and action, returns new state.
 */
function tlReducer(state: TLState, action: TLAction): TLState {
    switch (action.type) {
        case 'ENABLE':
            return { ...state, enabled: true };

        case 'DISABLE':
            return { ...state, enabled: false };

        case 'TOGGLE':
            return { ...state, enabled: !state.enabled };

        case 'SET_INTENSITY':
            return { ...state, intensity: action.payload };

        case 'SET_COLOR':
            return { ...state, color: action.payload, customColor: null };

        case 'SET_CUSTOM_COLOR':
            return { ...state, customColor: action.payload };

        case 'SET_DURATION':
            return { ...state, duration: Math.max(0.01, Math.min(5, action.payload)) };

        case 'SET_INTERACTION':
            return { ...state, interaction: action.payload };

        case 'SET_MOTION_PREFERENCE':
            return {
                ...state,
                motionPreference: action.payload,
                duration: action.payload === 'reduced' ? 0.01 : state.duration,
            };

        case 'SET_COLOR_SCHEME':
            return { ...state, colorScheme: action.payload };

        case 'RESET':
            return INITIAL_STATE;

        default:
            return state;
    }
}

// ============================================================================
// SELECTOR FUNCTIONS (Derived State)
// ============================================================================

/**
 * Compute the current glow values based on state.
 */
function selectGlowValues(state: TLState): TLGlowValues {
    const isActive = ['hover', 'focus', 'active'].includes(state.interaction);
    const sizeKey = isActive ? 'active' : 'rest';
    const opacityKey = isActive ? 'active' : 'rest';

    return {
        spread: SIZE_MAP[state.intensity][sizeKey],
        blur: BLUR_MAP[state.intensity][sizeKey],
        opacity: state.enabled ? OPACITY_MAP[state.intensity][opacityKey] : 0,
        color: state.customColor ?? COLOR_MAP[state.color],
    };
}

/**
 * Generate CSS variables from current state.
 */
function selectCSSVariables(state: TLState): TLCSSVariables {
    const effectiveDuration =
        state.motionPreference === 'reduced' ? 0.01 : state.duration;

    return {
        '--tl-enabled': state.enabled ? '1' : '0',
        '--tl-intensity': state.intensity,
        '--tl-color-fallback': state.customColor ?? COLOR_MAP[state.color],
        '--tl-duration': `${effectiveDuration}s`,
        '--tl-opacity-weak': String(OPACITY_MAP.weak.rest),
        '--tl-opacity-strong': String(OPACITY_MAP.strong.rest),
        '--tl-size-rest': `${SIZE_MAP[state.intensity].rest}px`,
        '--tl-size-active': `${SIZE_MAP[state.intensity].active}px`,
        '--tl-blur-rest': `${BLUR_MAP[state.intensity].rest}px`,
        '--tl-blur-active': `${BLUR_MAP[state.intensity].active}px`,
    };
}

/**
 * Generate the box-shadow CSS value.
 */
function selectBoxShadow(state: TLState): string {
    if (!state.enabled || state.interaction === 'disabled') {
        return 'none';
    }

    const glow = selectGlowValues(state);
    return `0 0 ${glow.blur}px ${glow.spread}px ${glow.color.replace(/[\d.]+\)$/, `${glow.opacity})`)}`;
}

/**
 * Determine effective duration based on accessibility preferences.
 */
function selectEffectiveDuration(state: TLState): number {
    if (state.motionPreference === 'reduced') {
        return 0.01;
    }
    return state.duration;
}

// ============================================================================
// FSM CLASS (Stateful Wrapper)
// ============================================================================

/**
 * Transluminescence Finite State Machine.
 * Manages state and provides methods for transitions and DOM updates.
 */
class TransluminescenceFSM {
    private state: TLState;
    private listeners: Set<(state: TLState) => void>;
    private rootElement: HTMLElement | null = null;

    constructor(initialState: Partial<TLState> = {}) {
        this.state = { ...INITIAL_STATE, ...initialState };
        this.listeners = new Set();
        this.detectPreferences();
    }

    /** Get current state (readonly) */
    getState(): Readonly<TLState> {
        return this.state;
    }

    /** Dispatch an action to trigger state transition */
    dispatch(action: TLAction): void {
        const prevState = this.state;
        this.state = tlReducer(this.state, action);

        if (this.state !== prevState) {
            this.notifyListeners();
            this.applyToDOM();
        }
    }

    /** Subscribe to state changes */
    subscribe(listener: (state: TLState) => void): () => void {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    /** Bind FSM to a root DOM element */
    bind(element: HTMLElement): void {
        this.rootElement = element;
        this.applyToDOM();
        this.setupEventListeners();
    }

    /** Get computed glow values */
    getGlowValues(): TLGlowValues {
        return selectGlowValues(this.state);
    }

    /** Get CSS variables object */
    getCSSVariables(): TLCSSVariables {
        return selectCSSVariables(this.state);
    }

    /** Get box-shadow CSS value */
    getBoxShadow(): string {
        return selectBoxShadow(this.state);
    }

    // --- Private Methods ---

    private notifyListeners(): void {
        for (const listener of this.listeners) {
            listener(this.state);
        }
    }

    private applyToDOM(): void {
        if (!this.rootElement) return;

        const variables = selectCSSVariables(this.state);
        for (const [key, value] of Object.entries(variables)) {
            this.rootElement.style.setProperty(key, value);
        }

        // Set data attributes for CSS selectors
        this.rootElement.dataset.tlEnabled = this.state.enabled ? '1' : '0';
        this.rootElement.dataset.tlIntensity = this.state.intensity;
    }

    private detectPreferences(): void {
        // Detect reduced motion preference
        if (typeof window !== 'undefined') {
            const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
            if (reducedMotion.matches) {
                this.state = tlReducer(this.state, {
                    type: 'SET_MOTION_PREFERENCE',
                    payload: 'reduced',
                });
            }

            // Listen for changes
            reducedMotion.addEventListener('change', (e) => {
                this.dispatch({
                    type: 'SET_MOTION_PREFERENCE',
                    payload: e.matches ? 'reduced' : 'full',
                });
            });

            // Detect color scheme
            const darkMode = window.matchMedia('(prefers-color-scheme: dark)');
            this.state = {
                ...this.state,
                colorScheme: darkMode.matches ? 'dark' : 'light',
            };

            darkMode.addEventListener('change', (e) => {
                this.dispatch({
                    type: 'SET_COLOR_SCHEME',
                    payload: e.matches ? 'dark' : 'light',
                });
            });
        }
    }

    private setupEventListeners(): void {
        if (!this.rootElement) return;

        // Add interaction state handlers to interactive elements
        const interactiveSelector = 'button, a, input, select, textarea, [role="button"]';
        const interactives = this.rootElement.querySelectorAll<HTMLElement>(interactiveSelector);

        for (const el of interactives) {
            el.addEventListener('mouseenter', () => {
                this.dispatch({ type: 'SET_INTERACTION', payload: 'hover' });
            });

            el.addEventListener('mouseleave', () => {
                this.dispatch({ type: 'SET_INTERACTION', payload: 'rest' });
            });

            el.addEventListener('focus', () => {
                this.dispatch({ type: 'SET_INTERACTION', payload: 'focus' });
            });

            el.addEventListener('blur', () => {
                this.dispatch({ type: 'SET_INTERACTION', payload: 'rest' });
            });

            el.addEventListener('mousedown', () => {
                this.dispatch({ type: 'SET_INTERACTION', payload: 'active' });
            });

            el.addEventListener('mouseup', () => {
                this.dispatch({ type: 'SET_INTERACTION', payload: 'hover' });
            });
        }
    }
}

// ============================================================================
// FACTORY FUNCTIONS
// ============================================================================

/**
 * Create a new FSM instance with optional initial state.
 */
function createTransluminescenceFSM(
    initialState?: Partial<TLState>
): TransluminescenceFSM {
    return new TransluminescenceFSM(initialState);
}

/**
 * Create and auto-bind FSM to document root.
 */
function initTransluminescence(
    options?: Partial<TLState>
): TransluminescenceFSM {
    const fsm = createTransluminescenceFSM(options);

    if (typeof document !== 'undefined') {
        fsm.bind(document.documentElement);
    }

    return fsm;
}

// ============================================================================
// EXPORTS
// ============================================================================

export {
    // Types
    type TLState,
    type TLAction,
    type TLIntensity,
    type TLColorPreset,
    type TLInteractionState,
    type TLCSSVariables,
    type TLGlowValues,

    // Constants
    INITIAL_STATE,
    COLOR_MAP,
    OPACITY_MAP,
    SIZE_MAP,
    BLUR_MAP,

    // Pure functions
    tlReducer,
    selectGlowValues,
    selectCSSVariables,
    selectBoxShadow,
    selectEffectiveDuration,

    // Class and factories
    TransluminescenceFSM,
    createTransluminescenceFSM,
    initTransluminescence,
};

// Default export for convenient initialization
export default initTransluminescence;
