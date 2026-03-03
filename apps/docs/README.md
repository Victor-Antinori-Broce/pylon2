# Inti.js Documentation

Documentación oficial de Inti.js - The Content Layer 2.0, construida con [Astro Starlight](https://starlight.astro.build/).

## Estructura

```
src/
├── content/docs/       # Contenido de la documentación
│   ├── core/          # Conceptos core
│   ├── guides/        # Guías de inicio
│   ├── cli/           # Documentación del CLI
│   ├── registry/      # Component Registry
│   └── adapters/      # Creación de adaptadores
├── components/        # Componentes Astro
├── assets/            # Imágenes y logos
└── styles/            # Estilos personalizados
```

## Desarrollo

```bash
# Instalar dependencias
bun install

# Servidor de desarrollo
bun run dev

# Build
bun run build

# Preview
bun run preview
```

## Características

- 📚 **Documentación completa** de todos los módulos de Inti.js
- 🎨 **Código fuente real** importado directamente de los paquetes
- 🔗 **Integración** con el demo-site mediante toolbar
- ⚡ **Rendimiento** con Astro Islands y partial hydration

## Contenido

### Conceptos Core

- [Visión General](src/content/docs/core/overview.mdx)
- [Block Orchestrator](src/content/docs/core/block-orchestrator.mdx)
- [Content Layer 2.0](src/content/docs/core/content-layer.mdx)
- [Arquitectura](src/content/docs/core/architecture.mdx)

### Guías

- [Instalación](src/content/docs/guides/installation.mdx)
- [Configuración](src/content/docs/guides/configuration.mdx)
- [Primer Proyecto](src/content/docs/guides/quickstart.mdx)

### Referencia

- [CLI: inti sync](src/content/docs/cli/sync.mdx)
- [Generación de Tipos](src/content/docs/cli/typegen.mdx)
- [BlockRenderer](src/content/docs/registry/block-renderer.mdx)
- [Component Registry](src/content/docs/registry/components.mdx)
- [Directivas Cliente](src/content/docs/registry/client-directives.mdx)
- [Contrato de Adaptadores](src/content/docs/adapters/contract.mdx)
- [Crear Adaptador](src/content/docs/adapters/creating.mdx)
- [Adaptador Gremius](src/content/docs/adapters/gremius.mdx)
- [Introspección](src/content/docs/adapters/introspection.mdx)
