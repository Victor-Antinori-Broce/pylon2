import type { APIRoute } from 'astro';
// In a real environment, we would import the broadcast method from the server
// import { broadcastInvalidation } from '../../../server.ts';

/**
 * Inti.js Webhook Receiver 
 * Endpoint called by the external CMS (e.g. Gremius/Sanity) upon content publish.
 */
export const POST: APIRoute = async ({ request }) => {
    try {
        // 1. Verify Webhook Signature (Security)
        const signature = request.headers.get('x-inti-signature');
        if (signature !== process.env.INTI_WEBHOOK_SECRET && import.meta.env.PROD) {
            return new Response(JSON.stringify({ error: 'Unauthorized payload' }), {
                status: 401,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // 2. Parse CMS Payload
        const payload = await request.json();
        const { blockId, action } = payload;

        // 3. Trigger Native Bun WebSocket Broadcast
        if (action === 'update' && blockId) {
            console.log(`[Inti CMS Webhook] Received update for Block: ${blockId}`);

            // We instruct the Bun Server to push the invalidation to connected clients
            // If this was running within the Bun.serve context, we'd call:
            // broadcastInvalidation(blockId);

            // Simulate successful invalidation broadcast
            return new Response(JSON.stringify({
                success: true,
                message: `Signal sent to fast-refresh Island ${blockId}`,
                timestamp: Date.now()
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        return new Response(JSON.stringify({ success: true, ignored: true }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (e) {
        return new Response(JSON.stringify({ error: 'Bad Request Payload' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' }
        });
    }
};
