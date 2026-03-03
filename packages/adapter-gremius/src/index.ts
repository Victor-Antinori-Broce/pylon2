import { IntiAdapter } from '@inti/core/adapters';
import type { IntiPage, IntiBlock } from '@inti/core';
import type { FieldType, SchemaField, SchemaDefinition, SchemaCollection } from '@inti/core/adapters';

export interface GremiusPayload {
    data?: {
        id?: number | string;
        attributes?: {
            title?: string;
            slug?: string;
            contentBlocks?: Array<{
                __component: string;
                [key: string]: any;
            }>;
        };
    };
}

export interface GremiusConfig {
    endpoint: string;
    token?: string;
}

export class GremiusAdapter extends IntiAdapter<GremiusPayload> {
    constructor(config: GremiusConfig) {
        super('Gremius', config);
    }

    parsePage(raw: GremiusPayload): IntiPage {
        try {
            if (!raw || !raw.data || !raw.data.attributes) {
                throw new Error('Invalid Gremius payload structure: Missing data.attributes');
            }

            const { id, attributes } = raw.data;
            const { title, slug, contentBlocks } = attributes;

            if (!title) {
                console.error(`[${this.name}Adapter] Type Validation: Missing required field "title"`);
            }

            const blocks: IntiBlock[] = Array.isArray(contentBlocks)
                ? contentBlocks.map(block => {
                    const { __component, id: blockId, ...rest } = block;
                    return {
                        type: __component || 'unknown',
                        id: blockId ? String(blockId) : undefined,
                        data: rest
                    };
                })
                : [];

            return {
                id: id ? String(id) : 'fallback-id',
                slug: slug || 'fallback-slug',
                title: title || 'Fallback Title',
                blocks
            };
        } catch (error) {
            console.error(`[${this.name}Adapter] Resilient Fallback used due to error:`, error instanceof Error ? error.message : error);

            return {
                id: 'error-id',
                slug: 'error-slug',
                title: 'Inti System Fallback',
                blocks: []
            };
        }
    }

    parseNavigation(raw: any) {
        return { items: [] };
    }

    /**
     * Introspect Gremius CMS schema
     * Returns standardized schema definition for code generation
     */
    async introspect(): Promise<SchemaDefinition> {
        // In production, this would fetch from Gremius API:
        // const response = await fetch(`${this.config.endpoint}/api/schema`);
        // return response.json();

        // For now, return a representative mock schema
        const mockCollections: SchemaCollection[] = [
            {
                name: 'Tournament',
                description: 'Tournament events and competitions',
                timestamps: true,
                fields: [
                    { name: 'id', type: 'string', required: true },
                    { name: 'name', type: 'string', required: true, description: 'Tournament name' },
                    { name: 'slug', type: 'string', required: true, description: 'URL-friendly identifier' },
                    { name: 'description', type: 'string', required: false },
                    { name: 'startDate', type: 'date', required: true },
                    { name: 'endDate', type: 'date', required: true },
                    { name: 'prizePool', type: 'number', required: false },
                    { name: 'isActive', type: 'boolean', required: true },
                    { name: 'coverImage', type: 'media', required: false },
                    { name: 'players', type: 'relation', required: false, relation: { collection: 'Player', multiple: true } },
                    { name: 'metadata', type: 'json', required: false }
                ]
            },
            {
                name: 'Player',
                description: 'Players and participants',
                timestamps: true,
                fields: [
                    { name: 'id', type: 'string', required: true },
                    { name: 'username', type: 'string', required: true },
                    { name: 'email', type: 'string', required: true },
                    { name: 'avatar', type: 'media', required: false },
                    { name: 'rank', type: 'number', required: false },
                    { name: 'country', type: 'string', required: false },
                    { name: 'isPro', type: 'boolean', required: false }
                ]
            },
            {
                name: 'Match',
                description: 'Individual matches and results',
                timestamps: true,
                fields: [
                    { name: 'id', type: 'string', required: true },
                    { name: 'tournament', type: 'relation', required: true, relation: { collection: 'Tournament', multiple: false } },
                    { name: 'player1', type: 'relation', required: true, relation: { collection: 'Player', multiple: false } },
                    { name: 'player2', type: 'relation', required: true, relation: { collection: 'Player', multiple: false } },
                    { name: 'score1', type: 'number', required: false },
                    { name: 'score2', type: 'number', required: false },
                    { name: 'winner', type: 'relation', required: false, relation: { collection: 'Player', multiple: false } },
                    { name: 'scheduledAt', type: 'date', required: true },
                    { name: 'completed', type: 'boolean', required: true }
                ]
            },
            {
                name: 'Post',
                description: 'Blog posts and news articles',
                timestamps: true,
                fields: [
                    { name: 'id', type: 'string', required: true },
                    { name: 'title', type: 'string', required: true },
                    { name: 'slug', type: 'string', required: true },
                    { name: 'excerpt', type: 'string', required: false },
                    { name: 'content', type: 'string', required: true },
                    { name: 'coverImage', type: 'media', required: false },
                    { name: 'publishedAt', type: 'date', required: false },
                    { name: 'isPublished', type: 'boolean', required: true },
                    { name: 'tags', type: 'json', required: false }
                ]
            }
        ];

        return {
            source: 'Gremius',
            version: '1.0.0',
            collections: mockCollections
        };
    }
}

export default GremiusAdapter;
