/**
 * Core type definitions for TRANSLUX
 * Following academic CS project naming conventions.
 */

export type Intensity = 'low' | 'high';

export type ColorSpace = 'rgba' | 'hsla';

export interface Color {
    readonly value: string;
    readonly space: ColorSpace;
}

export interface Configuration {
    readonly color: Color;
    readonly intensity: Intensity;
    readonly glassiness: number; // 0 to 1
    readonly shimmer: boolean;
    readonly mouseEffect: {
        readonly enabled: boolean;
        readonly radius: number;
        readonly power: number;
    };
}

/**
 * Automaton State Definitions
 */
export type AutomatonState = 
    | 'IDLE'
    | 'OBSERVED' // Mouse near
    | 'ENGAGED'  // Hover
    | 'INTERACTING' // Click/Down
    | 'HALTED';    // Disabled

/**
 * Automaton Transition Triggers (Signals)
 */
export type Signal = 
    | 'APPROACH'
    | 'LEAVE'
    | 'ENTER'
    | 'EXIT'
    | 'PRESS'
    | 'RELEASE'
    | 'TERMINATE'
    | 'RESUME';

export interface Transition<S, T> {
    readonly from: S;
    readonly to: S;
    readonly signal: T;
}

export interface EffectContext {
    readonly element: HTMLElement;
    readonly config: Configuration;
    state: AutomatonState;
}
