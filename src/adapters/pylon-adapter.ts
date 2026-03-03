import { BaseIntiAdapter } from '../core/content-layer/types';
import type { IntiSchema } from '../core/content-layer/types';

export interface PylonAPIResponse {
    data: any[];
    meta?: any;
}

export class PylonAdapter<T = any> extends BaseIntiAdapter<T> {
    sourceName = 'Pylon CMS';
    private baseUrl: string;
    private apiToken?: string;

    constructor(baseUrl: string, apiToken?: string) {
        super();
        this.baseUrl = baseUrl.replace(/\/$/, '');
        this.apiToken = apiToken;
    }

    async fetchRawCollection(collection: string): Promise<any[]> {
        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
        };
        if (this.apiToken) {
            headers['Authorization'] = `Bearer ${this.apiToken}`;
        }

        const response = await fetch(`${this.baseUrl}/api/collections/${collection}/records`, {
            method: 'GET',
            headers
        });

        if (!response.ok) {
            throw new Error(`Pylon CMS Error [${response.status}]: Failed to fetch ${collection}`);
        }

        const json = (await response.json()) as PylonAPIResponse;
        // Si la respuesta envuelve la data (ej: PocketBase/Pylon), retornamos el arreglo
        return Array.isArray(json) ? json : (json.data || json.items || []);
    }

    normalize(rawItem: any): IntiSchema<T> {
        // Extraemos campos comunes asumiendo una estructura tipo sistema Headless general.
        // Esto se puede expandir según los esquemas reales de Pylon.
        const id = rawItem.id || rawItem._id;
        const type = rawItem.collectionName || rawItem.type || 'unknown';
        const slug = rawItem.slug || id;

        // Removemos campos internos de la carga útil de datos
        const { id: _id, collectionId, collectionName, created, updated, slug: _s, ...data } = rawItem;

        return {
            id: String(id),
            type: String(type),
            slug: String(slug),
            data: data as T,
            meta: {
                createdAt: created ? new Date(created) : undefined,
                updatedAt: updated ? new Date(updated) : undefined,
                source: this.sourceName,
            }
        };
    }
}
