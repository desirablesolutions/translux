/**
 * TRANSLUX Physics Utilities
 */

/**
 * Inverse-square law falloff calculation
 */
export const calculateFalloff = (
    intensity: number,
    distance: number,
    constant: number = 0.01
): number => {
    return intensity / (1 + constant * Math.pow(distance, 2));
};

/**
 * Normalizes a value between a range
 */
export const normalize = (val: number, min: number, max: number): number => {
    return (val - min) / (max - min);
};
