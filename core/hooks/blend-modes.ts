/**
 * TRANSLUX Blend Modes Module
 * RGB channel separation and chromatic aberration effects
 * 
 * Based on color-map.png pipeline:
 * Input → feColorMatrix (R/G/B) → feOffset → feBlend → Output
 */

// ============================================================================
// TYPES
// ============================================================================

export interface ChromaticConfig {
    /** Red channel offset in pixels */
    redOffset: { dx: number; dy: number };
    /** Green channel offset (usually stays at origin) */
    greenOffset: { dx: number; dy: number };
    /** Blue channel offset in pixels */
    blueOffset: { dx: number; dy: number };
    /** Blend mode for recombining channels */
    blendMode: 'screen' | 'multiply' | 'overlay' | 'normal';
    /** Overall intensity multiplier (0-1) */
    intensity: number;
}

export interface PrismConfig {
    /** Spread distance for color separation */
    spread: number;
    /** Angle of separation in degrees */
    angle: number;
    /** Blend mode */
    blendMode: 'screen' | 'multiply' | 'overlay';
}

// ============================================================================
// CONSTANTS
// ============================================================================

/**
 * Color matrices for isolating RGB channels
 * Matrix format: R G B A offset (5 values per row, 4 rows)
 */
export const CHANNEL_MATRICES = {
    red: `1 0 0 0 0
          0 0 0 0 0
          0 0 0 0 0
          0 0 0 1 0`,
    green: `0 0 0 0 0
            0 1 0 0 0
            0 0 0 0 0
            0 0 0 1 0`,
    blue: `0 0 0 0 0
           0 0 0 0 0
           0 0 1 0 0
           0 0 0 1 0`,
} as const;

export const DEFAULT_CHROMATIC_CONFIG: ChromaticConfig = {
    redOffset: { dx: 2, dy: 0 },
    greenOffset: { dx: 0, dy: 0 },
    blueOffset: { dx: -2, dy: 0 },
    blendMode: 'screen',
    intensity: 1.0,
};

export const DEFAULT_PRISM_CONFIG: PrismConfig = {
    spread: 3,
    angle: 0,
    blendMode: 'screen',
};

// ============================================================================
// CHANNEL SEPARATION
// ============================================================================

/**
 * Generate SVG filter primitives for RGB channel separation
 * Implements the color-map.png pipeline:
 * 
 * ```
 *              ┌─ feColorMatrix(Red) ─→ feOffset ─┐
 *              │                                   │
 * Input ──────┼─ feColorMatrix(Green) → feOffset ─┼─→ feBlend → feBlend → Output
 *              │                                   │
 *              └─ feColorMatrix(Blue) ─→ feOffset ─┘
 * ```
 */
export const generateChannelSeparation = (config: Partial<ChromaticConfig> = {}): string => {
    const cfg: ChromaticConfig = { ...DEFAULT_CHROMATIC_CONFIG, ...config };

    // Normalize matrices (remove whitespace)
    const redMatrix = CHANNEL_MATRICES.red.replace(/\s+/g, ' ').trim();
    const greenMatrix = CHANNEL_MATRICES.green.replace(/\s+/g, ' ').trim();
    const blueMatrix = CHANNEL_MATRICES.blue.replace(/\s+/g, ' ').trim();

    return `
        <!-- Red Channel -->
        <feColorMatrix 
            in="SourceGraphic" 
            type="matrix"
            values="${redMatrix}"
            result="redChannel"
        />
        <feOffset 
            in="redChannel" 
            dx="${cfg.redOffset.dx * cfg.intensity}" 
            dy="${cfg.redOffset.dy * cfg.intensity}" 
            result="redShifted"
        />
        
        <!-- Green Channel -->
        <feColorMatrix 
            in="SourceGraphic" 
            type="matrix"
            values="${greenMatrix}"
            result="greenChannel"
        />
        <feOffset 
            in="greenChannel" 
            dx="${cfg.greenOffset.dx * cfg.intensity}" 
            dy="${cfg.greenOffset.dy * cfg.intensity}" 
            result="greenShifted"
        />
        
        <!-- Blue Channel -->
        <feColorMatrix 
            in="SourceGraphic" 
            type="matrix"
            values="${blueMatrix}"
            result="blueChannel"
        />
        <feOffset 
            in="blueChannel" 
            dx="${cfg.blueOffset.dx * cfg.intensity}" 
            dy="${cfg.blueOffset.dy * cfg.intensity}" 
            result="blueShifted"
        />
        
        <!-- Blend Red + Green -->
        <feBlend 
            in="redShifted" 
            in2="greenShifted" 
            mode="${cfg.blendMode}" 
            result="rgBlend"
        />
        
        <!-- Blend RG + Blue → Final -->
        <feBlend 
            in="rgBlend" 
            in2="blueShifted" 
            mode="${cfg.blendMode}" 
            result="chromaticResult"
        />
    `.trim();
};

// ============================================================================
// PRISM EFFECT
// ============================================================================

/**
 * Generate a prism/rainbow edge effect
 * Creates spectral separation at element edges
 */
export const generatePrismEffect = (config: Partial<PrismConfig> = {}): string => {
    const cfg: PrismConfig = { ...DEFAULT_PRISM_CONFIG, ...config };

    // Convert angle to radians and calculate offsets
    const rad = (cfg.angle * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);

    const chromaConfig: ChromaticConfig = {
        redOffset: {
            dx: cfg.spread * cos,
            dy: cfg.spread * sin
        },
        greenOffset: { dx: 0, dy: 0 },
        blueOffset: {
            dx: -cfg.spread * cos,
            dy: -cfg.spread * sin
        },
        blendMode: cfg.blendMode,
        intensity: 1.0,
    };

    return generateChannelSeparation(chromaConfig);
};

// ============================================================================
// COMPLETE FILTER GENERATION
// ============================================================================

/**
 * Generate complete SVG filter with chromatic aberration
 */
export const generateChromaticFilter = (
    id: string,
    config: Partial<ChromaticConfig> = {}
): string => {
    const channelSeparation = generateChannelSeparation(config);

    return `
<svg xmlns="http://www.w3.org/2000/svg" style="display:none">
    <defs>
        <filter id="${id}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
            ${channelSeparation}
        </filter>
    </defs>
</svg>
    `.trim();
};

/**
 * Generate combined liquid glass + chromatic aberration filter
 */
export const generateGlassChromaticFilter = (
    id: string,
    options: {
        displacementScale?: number;
        blurAmount?: number;
        chromatic?: Partial<ChromaticConfig>;
    } = {}
): string => {
    const {
        displacementScale = 20,
        blurAmount = 1,
        chromatic = DEFAULT_CHROMATIC_CONFIG,
    } = options;

    const cfg: ChromaticConfig = { ...DEFAULT_CHROMATIC_CONFIG, ...chromatic };

    const redMatrix = CHANNEL_MATRICES.red.replace(/\s+/g, ' ').trim();
    const greenMatrix = CHANNEL_MATRICES.green.replace(/\s+/g, ' ').trim();
    const blueMatrix = CHANNEL_MATRICES.blue.replace(/\s+/g, ' ').trim();

    return `
<svg xmlns="http://www.w3.org/2000/svg" style="display:none">
    <defs>
        <filter id="${id}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
            <!-- Displacement for glass refraction -->
            <feTurbulence 
                type="fractalNoise" 
                baseFrequency="0.008 0.008" 
                numOctaves="2" 
                seed="42" 
                result="noise" 
            />
            <feGaussianBlur 
                in="noise" 
                stdDeviation="0.02" 
                result="blurredNoise" 
            />
            <feDisplacementMap 
                in="SourceGraphic" 
                in2="blurredNoise" 
                scale="${displacementScale}" 
                xChannelSelector="R" 
                yChannelSelector="G" 
                result="displaced"
            />
            <feGaussianBlur 
                in="displaced" 
                stdDeviation="${blurAmount}" 
                result="blurred"
            />
            
            <!-- RGB Channel Separation -->
            <feColorMatrix in="blurred" type="matrix" values="${redMatrix}" result="red"/>
            <feOffset in="red" dx="${cfg.redOffset.dx * cfg.intensity}" dy="${cfg.redOffset.dy * cfg.intensity}" result="redShifted"/>
            
            <feColorMatrix in="blurred" type="matrix" values="${greenMatrix}" result="green"/>
            <feOffset in="green" dx="${cfg.greenOffset.dx * cfg.intensity}" dy="${cfg.greenOffset.dy * cfg.intensity}" result="greenShifted"/>
            
            <feColorMatrix in="blurred" type="matrix" values="${blueMatrix}" result="blue"/>
            <feOffset in="blueChannel" dx="${cfg.blueOffset.dx * cfg.intensity}" dy="${cfg.blueOffset.dy * cfg.intensity}" result="blueShifted"/>
            
            <!-- Blend channels -->
            <feBlend in="redShifted" in2="greenShifted" mode="${cfg.blendMode}" result="rg"/>
            <feBlend in="rg" in2="blueShifted" mode="${cfg.blendMode}"/>
        </filter>
    </defs>
</svg>
    `.trim();
};

// ============================================================================
// APPLICATION HELPERS
// ============================================================================

/**
 * Apply chromatic aberration effect to element
 */
export const applyChromaticAberration = (
    element: HTMLElement,
    config: Partial<ChromaticConfig> = {}
): () => void => {
    const id = `tl-chromatic-${Date.now()}`;

    // Inject SVG filter
    const container = document.createElement('div');
    container.innerHTML = generateChromaticFilter(id, config);
    document.body.appendChild(container);

    // Apply filter
    element.style.filter = `url(#${id})`;

    // Return cleanup function
    return () => {
        container.remove();
        element.style.filter = '';
    };
};

/**
 * Apply combined glass + chromatic effect
 */
export const applyGlassChromatic = (
    element: HTMLElement,
    options: {
        displacementScale?: number;
        blurAmount?: number;
        chromatic?: Partial<ChromaticConfig>;
    } = {}
): () => void => {
    const id = `tl-glass-chromatic-${Date.now()}`;

    // Inject SVG filter
    const container = document.createElement('div');
    container.innerHTML = generateGlassChromaticFilter(id, options);
    document.body.appendChild(container);

    // Apply effects
    element.style.backdropFilter = 'blur(10px)';
    (element.style as any).webkitBackdropFilter = 'blur(10px)';
    element.style.filter = `url(#${id})`;

    // Return cleanup
    return () => {
        container.remove();
        element.style.backdropFilter = '';
        (element.style as any).webkitBackdropFilter = '';
        element.style.filter = '';
    };
};

// ============================================================================
// EXPORTS
// ============================================================================

export const blendModes = {
    generateChannelSeparation,
    generatePrismEffect,
    generateChromaticFilter,
    generateGlassChromaticFilter,
    applyChromaticAberration,
    applyGlassChromatic,
    CHANNEL_MATRICES,
    DEFAULT_CHROMATIC_CONFIG,
    DEFAULT_PRISM_CONFIG,
};

export default blendModes;
