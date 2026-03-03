#!/usr/bin/env node

import { syncCommand } from '../dist/commands/sync.js';
import { devCommand } from '../dist/commands/dev.js';

const args = process.argv.slice(2);
const command = args[0];

async function main() {
    switch (command) {
        case 'sync':
            await syncCommand();
            break;
        case 'dev':
            await devCommand();
            break;
        case 'help':
        case '--help':
        case '-h':
        default:
            console.log(`
╔══════════════════════════════════════════════════════════╗
║              Inti.js CLI - The Content Layer 2.0         ║
╚══════════════════════════════════════════════════════════╝

Commands:
  inti sync    Generate TypeScript types from CMS schema
  inti dev     Start development server with hot reload
  inti help    Show this help message

Examples:
  bunx inti sync              # Sync types from configured CMS
  bunx inti sync --config ./config/inti.ts  # Use custom config

For more information, visit: https://inti.dev
            `);
            break;
    }
}

main().catch(console.error);
