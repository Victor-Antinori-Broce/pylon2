import { defineConfig } from '@inti/core';

export default defineConfig({
    adapter: 'gremius',
    adapterConfig: {
        endpoint: 'https://api.gremius.io',
        token: process.env.GREMIUS_TOKEN
    },
    collections: ['tournaments', 'players', 'matches', 'posts'],
    outputDir: './src/lib/inti'
});
