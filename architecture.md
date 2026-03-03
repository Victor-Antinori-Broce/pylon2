# Inti.js Architecture

## Diagrama de Secuencia: CLI inti sync

Este diagrama ilustra el flujo de introspección y generación de código del CLI.

```mermaid
sequenceDiagram
    participant User as Desarrollador
    participant CLI as CLI (bunx inti sync)
    participant Adapter as GremiusAdapter
    participant CMS as Gremius CMS API
    participant Gen as Code Generator
    participant FS as File System (Proyecto)

    User->>CLI: Ejecuta `bunx inti sync`
    CLI->>Adapter: Llama a `adapter.introspect()`
    Adapter->>CMS: Solicita Schema (Colecciones/Campos)
    CMS-->>Adapter: Retorna JSON Schema
    Adapter-->>CLI: Devuelve Schema Estandarizado
    CLI->>Gen: Pasa Schema Estandarizado
    
    par Generación de Tipos
        Gen->>FS: Escribe `inti.d.ts` (Interfaces TS)
    and Generación de SDK
        Gen->>FS: Escribe `inti-sdk.ts` (Funciones tipadas)
    end
    
    CLI-->>User: ¡Sincronización Exitosa! Autocompletado listo.
```

## Descripción del Flujo

1. **Usuario ejecuta** `bunx inti sync` en su proyecto
2. **CLI carga** la configuración desde `inti.config.ts`
3. **CLI resuelve** el adaptador configurado (ej: GremiusAdapter)
4. **Adaptador hace introspección** del CMS via API
5. **Schema estandarizado** se devuelve al CLI
6. **Generador de código** crea dos archivos:
   - `inti.d.ts`: Interfaces TypeScript puros
   - `inti-sdk.ts`: Funciones tipadas listas para usar
7. **Desarrollador obtiene** autocompletado total en su IDE
