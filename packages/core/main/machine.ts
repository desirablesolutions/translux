import { AutomatonState, Signal, Transition } from './types';
import * as O from 'fp-ts/Option';
import { pipe } from 'fp-ts/function';

/**
 * Deterministic Transition Table
 */
const TRANSITION_TABLE: Transition<AutomatonState, Signal>[] = [
    // Idle transitions
    { from: 'IDLE', to: 'OBSERVED', signal: 'APPROACH' },
    { from: 'IDLE', to: 'ENGAGED', signal: 'ENTER' },
    { from: 'IDLE', to: 'HALTED', signal: 'TERMINATE' },

    // Observed (Mouse near)
    { from: 'OBSERVED', to: 'IDLE', signal: 'LEAVE' },
    { from: 'OBSERVED', to: 'ENGAGED', signal: 'ENTER' },
    { from: 'OBSERVED', to: 'HALTED', signal: 'TERMINATE' },

    // Engaged (Hover)
    { from: 'ENGAGED', to: 'OBSERVED', signal: 'EXIT' },
    { from: 'ENGAGED', to: 'INTERACTING', signal: 'PRESS' },
    { from: 'ENGAGED', to: 'IDLE', signal: 'LEAVE' }, // Fallback if exit missed
    { from: 'ENGAGED', to: 'HALTED', signal: 'TERMINATE' },

    // Interacting (Active)
    { from: 'INTERACTING', to: 'ENGAGED', signal: 'RELEASE' },
    { from: 'INTERACTING', to: 'OBSERVED', signal: 'EXIT' },
    { from: 'INTERACTING', to: 'HALTED', signal: 'TERMINATE' },

    // Halted (Disabled)
    { from: 'HALTED', to: 'IDLE', signal: 'RESUME' },
];

/**
 * Computes the next state based on the current state and an incoming signal.
 * Pure function implementation.
 */
export const computeNextState = (
    current: AutomatonState,
    signal: Signal
): AutomatonState => {
    return pipe(
        TRANSITION_TABLE.find(t => t.from === current && t.signal === signal),
        O.fromNullable,
        O.map(t => t.to),
        O.getOrElse(() => current)
    );
};

/**
 * Validates if a transition is possible.
 */
export const canTransition = (
    current: AutomatonState,
    signal: Signal
): boolean => {
    return TRANSITION_TABLE.some(t => t.from === current && t.signal === signal);
};



export class Machine {
    private state: AutomatonState;
    private transitions: Transition<AutomatonState, Signal>[];

    constructor(initialState: AutomatonState = 'IDLE') {
        this.state = initialState;
        this.transitions = TRANSITION_TABLE;
    }

    transition(signal: Signal): AutomatonState {
        this.state = computeNextState(this.state, signal);
        return this.state;
    }

    getState(): AutomatonState {
        return this.state;
    }
}