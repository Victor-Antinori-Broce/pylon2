/**
 * Inti.js Core Types - The Agnostic Contract
 * Defines the unified data structures for the Content Layer 2.0
 */

// ============================================
// Block System Types
// ============================================

export interface IntiBlock {
    type: string;
    id?: string;
    data: Record<string, any>;
}

export interface IntiPage {
    id: string;
    slug: string;
    title: string;
    blocks: IntiBlock[];
    seo?: {
        title?: string;
        description?: string;
        image?: string;
    };
}

export interface IntiNavigationItem {
    label: string;
    url: string;
    children?: IntiNavigationItem[];
}

export interface IntiNavigation {
    items: IntiNavigationItem[];
}

// ============================================
// Content Layer Types
// ============================================

export interface IntiSchema<T = any> {
    id: string;
    type: string;
    slug: string;
    data: T;
    meta?: {
        createdAt?: Date;
        updatedAt?: Date;
        source?: string;
    };
}

// ============================================
// Configuration Types
// ============================================

export interface IntiConfig {
    adapter: string;
    adapterConfig: Record<string, any>;
    collections?: string[];
    outputDir?: string;
    realtime?: {
        enabled: boolean;
        endpoint?: string;
    };
}
