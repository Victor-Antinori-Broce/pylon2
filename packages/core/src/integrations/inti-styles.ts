import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { AstroIntegration } from 'astro';
import unocss from '@unocss/astro';

/**
 * Adaptive Style Engine for Inti.js.
 * Defaults to UnoCSS preset-wind for extreme speed,
 * but transparently gracefully disables itself if Tailwind CSS is detected in the project
 * to avoid CSS collisions.
 */
export function intiStyles(): AstroIntegration {
    const cwd = process.cwd();

    // 1. Detect Tailwind configuration files
    const tailwindFiles = [
        'tailwind.config.js',
        'tailwind.config.ts',
        'tailwind.config.mjs',
        'tailwind.config.cjs'
    ];

    const tailwindPath = tailwindFiles.find(file => existsSync(resolve(cwd, file)));

    if (tailwindPath) {
        console.warn('\n⚠️  [Inti.js] Tailwind detectado. Desactivando motor interno de UnoCSS para evitar colisiones.');
        console.info('💡  [Inti.js] Revisa que tu tailwind.config incluya: "./node_modules/@inti/core/**/*.astro" en "content".\n');

        // Return a no-op dummy integration to satisfy Astro's plugin system respectfully
        return {
            name: '@inti/styles-bridge',
            hooks: {}
        };
    }

    console.info('\n⚡ [Inti.js] Activando Motor de Estilos Ultrarrápido (UnoCSS)');

    // 2. Load Native Engine (UnoCSS)
    // Cast appropriately since @unocss/astro provides an Astro Integration
    return unocss({
        injectReset: true,
    }) as unknown as AstroIntegration;
}
