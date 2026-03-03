import { defineConfig } from 'astro/config';
import { intiStyles } from '@inti/core';
import node from '@astrojs/node';

export default defineConfig({
  output: 'server',
  adapter: node({ mode: 'middleware' }),
  integrations: [intiStyles()],
  devToolbar: {
    enabled: true
  }
});