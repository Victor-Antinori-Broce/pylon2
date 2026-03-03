# Inti.js Monorepo

The Content Layer 2.0 - A modern, agnostic content management framework built on Astro and Bun.

## Architecture

This monorepo is organized into the following structure:

```
inti/
├── packages/
│   ├── core/              # @inti/core - Core engine and types
│   ├── cli/               # @inti/cli - CLI tooling
│   └── adapter-gremius/   # @inti/adapter-gremius - Official Gremius CMS adapter
├── apps/
│   └── demo-site/         # Demo Astro application
└── package.json           # Root workspace configuration
```

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed on your system

### Installation

```bash
# Install all dependencies across workspaces
bun install
```

### Development

```bash
# Start the demo site
bun run dev

# Or navigate to the app directly
cd apps/demo-site
bun run dev
```

### Building

```bash
# Build all packages
bun run build

# Build specific package
bun run --filter @inti/core build
```

## Workspaces

### @inti/core

The core package containing:
- **Types**: Agnostic contract interfaces (IntiPage, IntiBlock, IntiSchema)
- **Registry**: Component registration system for hot-swapping
- **Runtime**: In-memory cache store (IntiStore)
- **Adapters**: Base adapter classes
- **Astro**: BlockRenderer and FallbackBlock components

### @inti/cli

Command-line interface for:
- `inti sync`: Generate TypeScript types from CMS schema
- `inti dev`: Development server with hot reload

### @inti/adapter-gremius

Official adapter for Gremius CMS.

### @inti/demo-site

Example Astro application demonstrating Inti.js usage.

## Adding a New Adapter

To create a new CMS adapter:

1. Create a new package in `packages/adapter-<name>/`
2. Extend `IntiAdapter` from `@inti/core`
3. Implement `parsePage()` and optionally `parseNavigation()`

Example:

```typescript
import { IntiAdapter } from '@inti/core/adapters';
import type { IntiPage } from '@inti/core/types';

export class MyAdapter extends IntiAdapter<MyPayload> {
    constructor() {
        super('MyCMS');
    }

    parsePage(raw: MyPayload): IntiPage {
        // Transform CMS data to IntiPage
    }
}
```

## License

MIT
