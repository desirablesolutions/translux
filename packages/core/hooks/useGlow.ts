// useGlow: Optics-based diffusion glow

import { Color, Intensity } from '../main/types';

export const GlowCSS = (color: Color, intensity: Intensity): string => {

    const baseOpacity = intensity === 'high' ? 0.6 : 0.3;

    const rgba = color.value.replace('VAR', baseOpacity.toString());

    const _template = `0 0 15px 2px ${rgba}, 0 0 30px 4px ${rgba.replace(/[\d.]+\)$/, '0.1)')}`;

    return _template satisfies string
};

export const useGlow = (element: HTMLElement, color: Color, intensity: Intensity): void => {
    element.style.boxShadow = GlowCSS(color, intensity);
};
