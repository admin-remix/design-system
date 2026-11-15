import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { renderTokensCss } from '../src/tokens.ts';

const target = fileURLToPath(new URL('../styles/tokens.css', import.meta.url));
writeFileSync(target, renderTokensCss());
console.log(`Wrote ${target}`);
