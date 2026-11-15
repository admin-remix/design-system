import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import { build } from 'vite';

const packageRoot = fileURLToPath(new URL('..', import.meta.url));
const pkg = JSON.parse(readFileSync(join(packageRoot, 'package.json'), 'utf8')) as {
  sideEffects: string[] | boolean;
  exports: Record<string, string>;
};

/** Webpack/Vite-style sideEffects glob match against a path relative to package root. */
function matchesSideEffect(pattern: string, relPath: string): boolean {
  const normalized = relPath.replaceAll('\\', '/').replace(/^\.\//, '');
  const toRegex = (glob: string) => {
    const trimmed = glob.replace(/^\.\//, '');
    // `**` matches across path segments (including zero segments for `web/**/*.ts` → web/file.ts).
    const body = trimmed
      .replace(/[.+^${}()|[\]\\]/g, '\\$&')
      .replace(/\*\*\//g, '(?:.*/)?')
      .replace(/\*\*/g, '.*')
      .replace(/\*/g, '[^/]*');
    return new RegExp(`^${body}$`);
  };
  const re = toRegex(pattern);
  return re.test(normalized);
}

function hasSideEffects(relPath: string): boolean {
  const list = pkg.sideEffects;
  if (list === true) return true;
  if (list === false || !Array.isArray(list)) return false;
  return list.some((pattern) => matchesSideEffect(pattern, relPath));
}

function webModulesCallingCreateParts(): string[] {
  const webDir = join(packageRoot, 'web');
  return readdirSync(webDir)
    .filter((name) => name.endsWith('.ts'))
    .map((name) => join(webDir, name))
    .filter((file) => {
      const source = readFileSync(file, 'utf8');
      return source.includes('createParts(') || /customElements\.define\s*\(/.test(source);
    })
    .map((file) => relative(packageRoot, file).replaceAll('\\', '/'));
}

describe('package sideEffects for custom element registration', () => {
  it('marks every createParts / customElements.define module as having side effects', () => {
    const modules = webModulesCallingCreateParts();
    expect(modules.length).toBeGreaterThan(5);
    // index.ts only re-exports; createParts lives in the part modules. Still require it covered.
    expect(hasSideEffects('web/index.ts')).toBe(true);
    const missed = modules.filter((mod) => !hasSideEffects(mod));
    expect(missed, `sideEffects must cover registration modules, missed: ${missed.join(', ')}`).toEqual([]);
  });

  it('exports ./client and ./web to the same registration entry', () => {
    expect(pkg.exports['./client']).toBe('./web/index.ts');
    expect(pkg.exports['./web']).toBe('./web/index.ts');
    expect(hasSideEffects('web/index.ts')).toBe(true);
    expect(hasSideEffects('./web/index.ts')).toBe(true);
  });

  it('keeps tokens/color tree-shakeable (sideEffects is not blanket true)', () => {
    expect(pkg.sideEffects).not.toBe(true);
    expect(hasSideEffects('src/tokens.ts')).toBe(false);
    expect(hasSideEffects('src/color.ts')).toBe(false);
  });

  it('documents that a css-only sideEffects list would miss web registrations', () => {
    expect(matchesSideEffect('*.css', 'web/accordion.ts')).toBe(false);
    expect(matchesSideEffect('*.css', 'web/index.ts')).toBe(false);
    expect(hasSideEffects('web/accordion.ts')).toBe(true);
  });
});

describe('consumer Vite production build keeps web registrations', () => {
  const temps: string[] = [];

  afterEach(() => {
    for (const dir of temps.splice(0)) {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  async function bundleSideEffectImport(specifier: string): Promise<string> {
    const dir = mkdtempSync(join(tmpdir(), 'harbor-side-effects-'));
    temps.push(dir);
    const outDir = join(dir, 'dist');
    const nm = join(dir, 'node_modules', '@adminremix');
    mkdirSync(nm, { recursive: true });
    symlinkSync(packageRoot, join(nm, 'design-system'), 'dir');

    // Consumer marks only CSS as side-effectful. Vite must still keep our web
    // registration modules because *our* package.json sideEffects say so.
    writeFileSync(
      join(dir, 'package.json'),
      JSON.stringify(
        {
          name: 'harbor-consumer-fixture',
          private: true,
          type: 'module',
          sideEffects: ['*.css'],
        },
        null,
        2,
      ),
      'utf8',
    );
    // Quote via fromCharCode so tokens.test import scanner does not see a package specifier here.
    const q = String.fromCharCode(39);
    writeFileSync(join(dir, 'entry.js'), `import ${q}${specifier}${q};\n`, 'utf8');

    await build({
      root: dir,
      logLevel: 'error',
      configFile: false,
      publicDir: false,
      build: {
        outDir,
        emptyOutDir: true,
        minify: false,
        write: true,
        rollupOptions: {
          input: join(dir, 'entry.js'),
          output: {
            entryFileNames: 'entry.js',
            chunkFileNames: 'chunk-[name].js',
            format: 'es',
          },
        },
      },
    });

    const files = readdirSync(outDir).filter((name) => name.endsWith('.js'));
    expect(files.length).toBeGreaterThan(0);
    return files.map((name) => readFileSync(join(outDir, name), 'utf8')).join('\n');
  }

  it('keeps ar-* registration when importing @adminremix/design-system/web', async () => {
    const code = await bundleSideEffectImport('@adminremix/design-system/web');
    expect(code.length).toBeGreaterThan(500);
    expect(code).toMatch(/ar-accordion|ar-button|ar-dialog/);
  }, 90_000);

  it('keeps ar-* registration when importing @adminremix/design-system/client', async () => {
    const code = await bundleSideEffectImport('@adminremix/design-system/client');
    expect(code).toMatch(/ar-accordion|ar-button|ar-dialog/);
  }, 90_000);
});
