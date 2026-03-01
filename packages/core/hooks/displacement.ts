/**
 * TRANSLUX Displacement Module
 * SVG displacement map generation for liquid glass refraction effects
 * 
 * Note: Full displacement effects only work in Chrome.
 * Safari/Firefox will receive blur fallback.
 */

// ============================================================================
// TYPES
// ============================================================================

export interface DisplacementConfig {
    width: number;
    height: number;
    bezelWidth: number;
    scale: number;
    surfaceType: 'convex' | 'concave' | 'squircle' | 'lip';
}

export interface SVGFilterConfig {
    id: string;
    displacementScale: number;
    blurAmount: number;
    chromaticAberration: boolean;
}

// ============================================================================
// SURFACE FUNCTIONS
// ============================================================================

/**
 * Convex circle surface: y = √(1 - (1-x)²)
 * Creates spherical dome effect
 */
export const convexCircle = (x: number): number => {
    return Math.sqrt(1 - Math.pow(1 - x, 2));
};

/**
 * Convex squircle surface: y = ⁴√(1 - (1-x)⁴)
 * Softer transition, Apple's preferred curve
 */
export const convexSquircle = (x: number): number => {
    return Math.pow(1 - Math.pow(1 - x, 4), 0.25);
};

/**
 * Concave surface: y = 1 - convex(x)
 * Bowl-like depression
 */
export const concave = (x: number, baseFunc = convexSquircle): number => {
    return 1 - baseFunc(x);
};

/**
 * Smootherstep interpolation for lip effect
 */
const smootherstep = (x: number): number => {
    return x * x * x * (x * (x * 6 - 15) + 10);
};

/**
 * Lip surface: mix(convex, concave, smootherstep)
 * Raised rim with shallow center dip
 */
export const lip = (x: number): number => {
    const t = smootherstep(x);
    return convexSquircle(x) * (1 - t) + concave(x) * t;
};

// ============================================================================
// DISPLACEMENT CALCULATION
// ============================================================================

/**
 * Get surface function by type
 */
const getSurfaceFunction = (type: DisplacementConfig['surfaceType']) => {
    switch (type) {
        case 'convex': return convexCircle;
        case 'squircle': return convexSquircle;
        case 'concave': return concave;
        case 'lip': return lip;
        default: return convexSquircle;
    }
};

/**
 * Calculate displacement magnitude at distance from border
 * Returns normalized value 0-1
 */
export const calculateDisplacement = (
    distanceFromBorder: number,
    bezelWidth: number,
    surfaceType: DisplacementConfig['surfaceType'] = 'squircle'
): number => {
    if (distanceFromBorder >= bezelWidth) return 0;

    const normalizedDist = distanceFromBorder / bezelWidth;
    const surfaceFunc = getSurfaceFunction(surfaceType);

    // Calculate derivative for displacement magnitude
    const delta = 0.001;
    const y1 = surfaceFunc(Math.max(0, normalizedDist - delta));
    const y2 = surfaceFunc(Math.min(1, normalizedDist + delta));
    const derivative = (y2 - y1) / (2 * delta);

    // Normalize displacement
    return Math.abs(derivative) / 10;
};

// ============================================================================
// SVG GENERATION
// ============================================================================

/**
 * Generate SVG displacement filter for liquid glass effect
 */
export const generateDisplacementFilter = (config: SVGFilterConfig): string => {
    const { id, displacementScale, blurAmount, chromaticAberration } = config;

    let filterContent = `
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
    `;

    // Add chromatic aberration if enabled
    if (chromaticAberration) {
        filterContent += `
            <feColorMatrix 
                in="blurred" 
                type="matrix"
                values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
                result="red"
            />
            <feOffset dx="2" dy="0" in="red" result="shiftedRed"/>
            <feColorMatrix 
                in="blurred" 
                type="matrix"
                values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
                result="green"
            />
            <feColorMatrix 
                in="blurred" 
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
                result="blue"
            />
            <feOffset dx="-2" dy="0" in="blue" result="shiftedBlue"/>
            <feBlend in="shiftedRed" in2="green" mode="screen" result="rg"/>
            <feBlend in="shiftedBlue" in2="rg" mode="screen"/>
        `;
    }

    return `
        <svg xmlns="http://www.w3.org/2000/svg" style="display:none">
            <defs>
                <filter id="${id}" x="-10%" y="-10%" width="120%" height="120%">
                    ${filterContent}
                </filter>
            </defs>
        </svg>
    `.trim();
};

/**
 * Generate CSS for applying liquid glass effect
 * Includes Chrome-specific filter and Safari/Firefox fallback
 */
export const generateLiquidGlassCSS = (filterId: string): string => {
    return `
        .liquid-glass {
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            background: rgba(255, 255, 255, 0.15);
        }
        
        @supports (filter: url(#${filterId})) {
            .liquid-glass {
                filter: url(#${filterId});
            }
        }
    `.trim();
};

/**
 * Apply liquid glass effect to element
 * Injects SVG filter and applies CSS
 */
export const applyLiquidGlass = (
    element: HTMLElement,
    options: Partial<SVGFilterConfig> = {}
): () => void => {
    const config: SVGFilterConfig = {
        id: `tl-liquid-${Date.now()}`,
        displacementScale: 20,
        blurAmount: 1,
        chromaticAberration: false,
        ...options,
    };

    // Inject SVG filter
    const svgContainer = document.createElement('div');
    svgContainer.innerHTML = generateDisplacementFilter(config);
    document.body.appendChild(svgContainer);

    // Apply styles
    element.style.backdropFilter = 'blur(10px)';
    (element.style as any).webkitBackdropFilter = 'blur(10px)';
    element.style.background = 'rgba(255, 255, 255, 0.15)';

    // Chrome-only filter
    if (CSS.supports('filter', `url(#${config.id})`)) {
        element.style.filter = `url(#${config.id})`;
    }

    // Return cleanup function
    return () => {
        svgContainer.remove();
        element.style.backdropFilter = '';
        (element.style as any).webkitBackdropFilter = '';
        element.style.background = '';
        element.style.filter = '';
    };
};

// ============================================================================
// FEATURE DETECTION
// ============================================================================

/**
 * Check if browser supports SVG backdrop-filter
 * Only Chrome supports this currently
 */
export const supportsLiquidGlass = (): boolean => {
    if (typeof window === 'undefined') return false;

    // Check for Chrome
    const isChrome = /Chrome/.test(navigator.userAgent) &&
        !/Edge|Edg/.test(navigator.userAgent);

    return isChrome && CSS.supports('filter', 'url(#test)');
};
