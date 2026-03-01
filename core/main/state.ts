import { AutomatonState, Signal, EffectContext, Configuration } from './types';
import { computeNextState } from './machine';
import { DEFAULT_CONFIGURATION } from '@/config/defaults';

export class EffectManager {
    private contexts: Map<HTMLElement, EffectContext> = new Map();
    private globalConfig: Configuration;

    constructor(config: Partial<Configuration> = {}) {
        this.globalConfig = { ...DEFAULT_CONFIGURATION, ...config };
        this.initGlobalListeners();
    }

    public register(element: HTMLElement, config: Partial<Configuration> = {}): void {
        const context: EffectContext = {
            element,
            config: { ...this.globalConfig, ...config },
            state: 'IDLE'
        };

        this.contexts.set(element, context);
        this.attachLocalListeners(context);
        this.updateElementState(context);
    }

    private initGlobalListeners(): void {
        if (typeof window === 'undefined') return;

        window.addEventListener('mousemove', (e) => {
            this.contexts.forEach(context => {
                if (!context.config.mouseEffect.enabled) return;

                const rect = context.element.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                
                const distance = Math.sqrt(
                    Math.pow(e.clientX - centerX, 2) + 
                    Math.pow(e.clientY - centerY, 2)
                );

                const threshold = context.config.mouseEffect.radius;

                if (distance < threshold && context.state === 'IDLE') {
                    this.transition(context, 'APPROACH');
                } else if (distance >= threshold && context.state === 'OBSERVED') {
                    this.transition(context, 'LEAVE');
                }

                // Update CSS variables for mouse tracking
                if (context.state === 'OBSERVED' || context.state === 'ENGAGED') {
                    const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(2) + '%';
                    const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(2) + '%';
                    context.element.style.setProperty('--tl-mouse-x', x);
                    context.element.style.setProperty('--tl-mouse-y', y);
                }
            });
        });
    }

    private attachLocalListeners(context: EffectContext): void {
        const el = context.element;

        el.addEventListener('mouseenter', () => this.transition(context, 'ENTER'));
        el.addEventListener('mouseleave', () => this.transition(context, 'EXIT'));
        el.addEventListener('mousedown', () => this.transition(context, 'PRESS'));
        el.addEventListener('mouseup', () => this.transition(context, 'RELEASE'));
        
        // Ensure leave signal if mouse moves fast
        el.addEventListener('mouseleave', () => {
             if (context.state === 'ENGAGED' || context.state === 'INTERACTING') {
                 this.transition(context, 'EXIT');
             }
        });
    }

    private transition(context: EffectContext, signal: Signal): void {
        const nextState = computeNextState(context.state, signal);
        if (nextState !== context.state) {
            context.state = nextState;
            this.updateElementState(context);
        }
    }

    private updateElementState(context: EffectContext): void {
        context.element.setAttribute('data-state', context.state);
        
        // Apply specific logic for "magical glass transition"
        // This can be handled mostly via CSS based on data-state
    }
}

export const manager = new EffectManager();
