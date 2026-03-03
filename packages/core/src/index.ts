/**
 * @inti/core - Inti.js Core Engine
 * The Content Layer 2.0 - Agnostic Data Contract
 */

// Types
export type {
    IntiBlock,
    IntiPage,
    IntiNavigation,
    IntiNavigationItem,
    IntiSchema,
    IntiConfig,
} from './types/index.js';

// Schema & Introspection
export type { FieldType, SchemaField, SchemaCollection, SchemaDefinition } from './adapters/index.js';

// Registry
export { ComponentRegistry, registry } from './registry/index.js';
export type { BlockRegistration, ComponentModule } from './registry/index.js';

// Adapters
export { IntiAdapter, ContentAdapter } from './adapters/index.js';

// Runtime
export { IntiStore, globalStore } from './runtime/index.js';

// Integraciones (Styling adaptativo)
export { intiStyles } from './integrations/inti-styles.js';

// Configuration helper
export function defineConfig(config: import('./types/index.js').IntiConfig) {
    return config;
}
