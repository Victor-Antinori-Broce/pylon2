import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [
    starlight({
      title: 'Inti.js',
      tagline: 'The Content Layer 2.0',
      logo: {
        src: './src/assets/inti-logo.svg',
        replacesTitle: true,
      },
      social: {
        github: 'https://github.com/tuorg/inti',
      },
      sidebar: [
        {
          label: 'Conceptos Core',
          items: [
            { label: 'Visión General', link: '/core/overview/' },
            { label: 'Block Orchestrator', link: '/core/block-orchestrator/' },
            { label: 'Content Layer 2.0', link: '/core/content-layer/' },
            { label: 'Arquitectura', link: '/core/architecture/' },
          ],
        },
        {
          label: 'Guías',
          items: [
            { label: 'Instalación', link: '/guides/installation/' },
            { label: 'Compatibilidad Runtime', link: '/guides/runtimes/' },
            { label: 'Configuración', link: '/guides/configuration/' },
            { label: 'Primer Proyecto', link: '/guides/quickstart/' },
          ],
        },
        {
          label: 'CLI',
          items: [
            { label: 'inti sync', link: '/cli/sync/' },
            { label: 'Generación de Tipos', link: '/cli/typegen/' },
          ],
        },
        {
          label: 'Registry',
          items: [
            { label: 'BlockRenderer', link: '/registry/block-renderer/' },
            { label: 'Registro de Componentes', link: '/registry/components/' },
            { label: 'Directivas Cliente', link: '/registry/client-directives/' },
          ],
        },
        {
          label: 'Adaptadores',
          items: [
            { label: 'El Contrato', link: '/adapters/contract/' },
            { label: 'Crear un Adaptador', link: '/adapters/creating/' },
            { label: 'Gremius', link: '/adapters/gremius/' },
            { label: 'Introspección', link: '/adapters/introspection/' },
          ],
        },
      ],
      customCss: [
        './src/styles/custom.css',
      ],
      editLink: {
        baseUrl: 'https://github.com/tuorg/inti/edit/main/apps/docs/',
      },
    }),
  ],
  // Renderizado híbrido para la documentación
  output: 'static',
});
