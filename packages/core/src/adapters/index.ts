import type { IntiPage, IntiNavigation, IntiSchema, IntiConfig } from '../types/index.js';

// ============================================
// Introspection Types (Schema Definition)
// ============================================

export type FieldType = 'string' | 'number' | 'boolean' | 'date' | 'json' | 'relation' | 'media';

export interface SchemaField {
    name: string;
    type: FieldType;
    required?: boolean;
    description?: string;
    // For relations: reference to another collection
    relation?: {
        collection: string;
        multiple?: boolean;
    };
}

export interface SchemaCollection {
    name: string;
    fields: SchemaField[];
    description?: string;
    // Metadata
    timestamps?: boolean;
}

export interface SchemaDefinition {
    source: string;
    version: string;
    collections: SchemaCollection[];
}

// ============================================
// Base Adapter Classes
// ============================================

/**
 * Base abstract class for all Data Adapters in Inti.js.
 * Enforces the "Agnostic Contract" for unified fast rendering.
 */
export abstract class IntiAdapter<TRawPage = any, TRawNav = any> {
    public name: string;
    public config: Record<string, any>;

    constructor(name: string, config: Record<string, any> = {}) {
        this.name = name;
        this.config = config;
    }

    abstract parsePage(raw: TRawPage): IntiPage;
    abstract parseNavigation?(raw: TRawNav): IntiNavigation;

    /**
     * Introspect the CMS schema
     * Returns a standardized schema definition for code generation
     */
    abstract introspect?(): Promise<SchemaDefinition>;
}

/**
 * Content Layer Adapter - For collection-based content (articles, posts, etc.)
 */
export abstract class ContentAdapter<T = any> {
    abstract sourceName: string;

    abstract fetchRawCollection(collection: string): Promise<any[]>;
    abstract normalize(rawItem: any): IntiSchema<T>;

    async getCollection(collection: string): Promise<IntiSchema<T>[]> {
        const rawData = await this.fetchRawCollection(collection);
        return rawData.map((item) => {
            const normalized = this.normalize(item);
            normalized.meta = { ...normalized.meta, source: this.sourceName };
            return normalized;
        });
    }
}

// ============================================
// Adapter Resolution
// ============================================

export interface AdapterPackage {
    name: string;
    adapter: new (config: any) => IntiAdapter<any, any>;
}

export async function resolveAdapter(adapterName: string): Promise<AdapterPackage> {
    // Try official adapter
    try {
        const pkg = await import(`@inti/adapter-${adapterName}`);
        return { name: adapterName, adapter: pkg.default || pkg[Object.keys(pkg)[0]] };
    } catch {}
    
    // Try community adapter
    try {
        const pkg = await import(`inti-adapter-${adapterName}`);
        return { name: adapterName, adapter: pkg.default || pkg[Object.keys(pkg)[0]] };
    } catch {}
    
    throw new Error(
        `Adapter "${adapterName}" not found.\n` +
        `Install with: bun add @inti/adapter-${adapterName}\n` +
        `Or for community adapters: bun add inti-adapter-${adapterName}`
    );
}

export type { IntiPage, IntiNavigation, IntiSchema, IntiConfig };
