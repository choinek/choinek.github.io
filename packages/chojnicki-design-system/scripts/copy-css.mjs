// Copies every .css file from src/ into dist/, keeping the folder layout.
import { cpSync, statSync } from 'node:fs';
cpSync('src', 'dist', { recursive: true, filter: (p) => statSync(p).isDirectory() || p.endsWith('.css') });
