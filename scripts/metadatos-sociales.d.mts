import type { Plugin } from 'vite'
export function productionUrl(...candidates: string[]): string | null
export function socialMetadata(configured: string, deployed: string): Plugin
