import { expect, test, describe } from "bun:test";
import { computeNextState, canTransition } from "../packages/core/main/machine";

describe("TRANSLUX State Machine", () => {
    test("Transitions from IDLE to OBSERVED on APPROACH", () => {
        expect(computeNextState('IDLE', 'APPROACH')).toBe('OBSERVED');
    });

    test("Transitions from IDLE to ENGAGED on ENTER", () => {
        expect(computeNextState('IDLE', 'ENTER')).toBe('ENGAGED');
    });

    test("Transitions from OBSERVED to ENGAGED on ENTER", () => {
        expect(computeNextState('OBSERVED', 'ENTER')).toBe('ENGAGED');
    });

    test("Transitions from ENGAGED to INTERACTING on PRESS", () => {
        expect(computeNextState('ENGAGED', 'PRESS')).toBe('INTERACTING');
    });

    test("Invalid transitions return the current state", () => {
        expect(computeNextState('IDLE', 'PRESS')).toBe('IDLE');
    });

    test("canTransition validates proper signals", () => {
        expect(canTransition('INTERACTING', 'RELEASE')).toBe(true);
        expect(canTransition('HALTED', 'PRESS')).toBe(false);
    });
});
