/**
 * TRANSLUX Glow Effect
 * Physics-based diffuse glow
 */

import { Color, Intensity } from '@/core/types';

export const generateGlowCSS = (color: Color, intensity: Intensity): string => {
    const baseOpacity = intensity === 'high' ? 0.6 : 0.3;
    const rgba = color.value.replace('VAR', baseOpacity.toString());
    
    return `0 0 15px 2px ${rgba}, 0 0 30px 4px ${rgba.replace(/[\d.]+\)$/, '0.1)')}`;
};

export const applyGlow = (element: HTMLElement, color: Color, intensity: Intensity): void => {
    element.style.boxShadow = generateGlowCSS(color, intensity);
};
