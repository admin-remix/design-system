/**
 * Decide whether a CI change set needs the heavy `test` job.
 *
 * Empty or unknown change sets are heavy (fail-safe for tag pushes that
 * diff equal to main). Only an explicit inert-docs allowlist may skip.
 */

const INERT_PREFIXES = ['docs/', '.agents/', '.cursor/'] as const;

export function isInertPath(path: string): boolean {
  const normalized = String(path || '')
    .replaceAll('\\', '/')
    .replace(/^\.\//, '');
  if (!normalized || normalized.endsWith('/')) return false;
  if (normalized.endsWith('.md')) return true;
  return INERT_PREFIXES.some(
    (prefix) => normalized === prefix.slice(0, -1) || normalized.startsWith(prefix),
  );
}

export function isHeavyChange(paths: Iterable<string> | null | undefined): boolean {
  const list = [...(paths ?? [])].map((p) => String(p).trim()).filter(Boolean);
  if (list.length === 0) return true;
  return list.some((path) => !isInertPath(path));
}

function readPathsFromArgv(argv: string[]): string[] | null {
  if (argv.includes('--stdin')) return null;
  return argv.filter((a) => a !== '--stdin');
}

async function readStdinPaths(): Promise<string[]> {
  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) chunks.push(chunk as Buffer);
  return Buffer.concat(chunks)
    .toString('utf8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

async function main(argv = process.argv.slice(2)): Promise<void> {
  const fromArgv = readPathsFromArgv(argv);
  const paths = fromArgv === null ? await readStdinPaths() : fromArgv;
  const heavy = isHeavyChange(paths);
  process.stdout.write(heavy ? 'true\n' : 'false\n');
}

const invoked =
  process.argv[1]?.endsWith('ci-change-classifier.ts') ||
  process.argv[1]?.endsWith('ci-change-classifier.ts') === true;

if (invoked) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
