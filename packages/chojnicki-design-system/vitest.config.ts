import { defineConfig } from 'vitest/config';
export default defineConfig({ test: { include: ['src/**/*.test.tsx', 'test/**/*.test.tsx'], environment: 'node' } });
