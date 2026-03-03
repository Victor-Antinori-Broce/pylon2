import { writeFileSync, existsSync, mkdirSync, readFileSync } from 'fs';
import { resolve } from 'path';
import { pathToFileURL } from 'url';

// Import generators directly
import { generateTypeDefinitions, generateSDK } from '../generator/index.js';
import type { SchemaDefinition } from '@inti/core/adapters';

interface IntiConfig {
    adapter: string;
    adapterConfig: Record<string, any>;
    collections?: string[];
    outputDir?: string;
}

export async function syncCommand(configPath: string = './inti.config.ts') {
    console.log('🚀 Inti Sync - Generating types from CMS schema...\n');

    const fullPath = resolve(process.cwd(), configPath);

    if (!existsSync(fullPath)) {
        console.error(`❌ Config file not found: ${configPath}`);
        console.log('Create an inti.config.ts file in your project root.');
        console.log('\nExample inti.config.ts:');
        console.log(`
import { defineConfig } from '@inti/core';

export default defineConfig({
    adapter: 'gremius',
    adapterConfig: {
        endpoint: 'https://api.gremius.io',
        token: process.env.GREMIUS_TOKEN
    },
    collections: ['tournaments', 'players'],
    outputDir: './src/lib/inti'
});
`);
        process.exit(1);
    }

    try {
        // Step 1: Load config
        console.log('📦 Loading configuration...');
        const config = await loadConfig(fullPath);

        // Step 1.5: Adaptive Style Engine Check
        console.log('🎨 Checking style engine...');
        const tailwindFiles = ['tailwind.config.js', 'tailwind.config.ts', 'tailwind.config.mjs', 'tailwind.config.cjs'];
        const existingTailwind = tailwindFiles.find(file => existsSync(resolve(process.cwd(), file)));

        if (existingTailwind) {
            console.log('   ⚠️ Tailwind detectado. Desactivando motor interno de UnoCSS para evitar colisiones.');

            // Introspección opcional del contenido de Tailwind
            const twContent = readFileSync(resolve(process.cwd(), existingTailwind), 'utf-8');
            if (!twContent.includes('@inti/core')) {
                console.log('   ❌ Tu Tailwind no está observando los componentes de Inti.js.');
                console.log('   💡 Agrega "./node_modules/@inti/core/**/*.astro" al array `content` en tu tailwind config.');
            } else {
                console.log('   ✅ Tailwind configurado correctamente con @inti/core.');
            }
        } else {
            console.log('   ⚡ Motor interno UnoCSS activado por defecto.');
        }

        // Step 2: Resolve and instantiate adapter
        console.log(`🔌 Resolving adapter: ${config.adapter}...`);
        const AdapterClass = await resolveAdapterClass(config.adapter);
        const adapter = new AdapterClass(config.adapterConfig);

        // Step 3: Introspect schema
        console.log('🔍 Introspecting CMS schema...');
        if (!adapter.introspect) {
            throw new Error(`Adapter "${config.adapter}" does not support introspection`);
        }

        const schema: SchemaDefinition = await adapter.introspect();
        console.log(`   Found ${schema.collections.length} collections`);
        schema.collections.forEach(c => console.log(`   - ${c.name}`));

        // Step 4: Generate code
        console.log('\n📝 Generating TypeScript types...');
        const outputDir = resolve(process.cwd(), config.outputDir || './src/lib/inti');

        // Ensure output directory exists
        if (!existsSync(outputDir)) {
            mkdirSync(outputDir, { recursive: true });
        }

        // Generate types file
        const typesContent = generateTypeDefinitions(schema);
        const typesPath = resolve(outputDir, 'inti.types.ts');
        writeFileSync(typesPath, typesContent);
        console.log(`   ✓ Generated: ${typesPath.replace(process.cwd(), '.')}`);

        // Generate SDK file
        console.log('🛠️  Generating SDK functions...');
        const sdkContent = generateSDK(schema);
        const sdkPath = resolve(outputDir, 'inti-sdk.ts');
        writeFileSync(sdkPath, sdkContent);
        console.log(`   ✓ Generated: ${sdkPath.replace(process.cwd(), '.')}`);

        // Success
        console.log('\n✅ Synchronization complete!');
        console.log('\nYou can now import types and functions:');
        console.log(`   import type { Tournament, Player } from '${outputDir.replace('./src', '@')}/inti.types';`);
        console.log(`   import { getTournaments, getTournamentById } from '${outputDir.replace('./src', '@')}/inti-sdk';`);

    } catch (error) {
        console.error('\n❌ Sync failed:', error instanceof Error ? error.message : error);
        process.exit(1);
    }
}

/**
 * Load config from file
 */
async function loadConfig(configPath: string): Promise<IntiConfig> {
    try {
        const fileUrl = pathToFileURL(configPath).href;
        const module = await import(fileUrl);
        const config = module.default || module;

        if (!config.adapter) {
            throw new Error('Config must specify "adapter"');
        }

        return config;
    } catch (error) {
        throw new Error(`Failed to load config: ${error instanceof Error ? error.message : error}`);
    }
}

/**
 * Resolve adapter class dynamically
 */
async function resolveAdapterClass(adapterName: string): Promise<any> {
    const tryPackages = [
        `@inti/adapter-${adapterName}`,
        `inti-adapter-${adapterName}`
    ];

    for (const pkg of tryPackages) {
        try {
            const module = await import(pkg);
            const AdapterClass = module.default || Object.values(module).find((v: any) => typeof v === 'function');
            if (AdapterClass) {
                return AdapterClass;
            }
        } catch {
            continue;
        }
    }

    throw new Error(
        `Adapter "${adapterName}" not found.\n` +
        `Try installing: bun add @inti/adapter-${adapterName}`
    );
}
