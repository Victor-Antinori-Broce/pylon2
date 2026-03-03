import type { AstroComponentFactory } from 'astro/runtime/server/index.js';

type ComponentModule = {
    default: AstroComponentFactory | any;
};

type BlockRegistration = {
    component: (() => Promise<ComponentModule>) | any;
    clientDirective?: 'load' | 'idle' | 'visible' | 'media' | 'only';
};

/**
 * Component Registry - Hot-Swap Architecture
 * Maps CMS block names to actual components without manual imports
 */
export class ComponentRegistry {
    private registry = new Map<string, BlockRegistration>();

    register(blockType: string, registration: BlockRegistration) {
        this.registry.set(blockType, registration);
    }

    get(blockType: string): BlockRegistration | undefined {
        return this.registry.get(blockType);
    }

    has(blockType: string): boolean {
        return this.registry.has(blockType);
    }
}

const _global = globalThis as any;
if (!_global.__intiComponentRegistry) {
    _global.__intiComponentRegistry = new ComponentRegistry();
}

export const registry = _global.__intiComponentRegistry as ComponentRegistry;
export type { BlockRegistration, ComponentModule };
