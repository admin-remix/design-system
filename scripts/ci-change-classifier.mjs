/**
 * Decide whether a CI change set needs the heavy `test` job.
 *
 * Empty or unknown change sets are heavy (fail-safe for tag pushes that
 * diff equal to main). Only an explicit inert-docs allowlist may skip.
 */

const INERT_PREFIXES = ['docs/', '.agents/', '.cursor/'];

/**
 * @param {string} path
 * @returns {boolean}
 */
export function isInertPath(path) {
  const normalized = String(path || '')
    .replaceAll('\\', '/')
    .replace(/^\.\//, '');
  if (!normalized || normalized.endsWith('/')) return false;
  if (normalized.endsWith('.md')) return true;
  return INERT_PREFIXES.some((prefix) => normalized === prefix.slice(0, -1) || normalized.startsWith(prefix));
}

/**
 * @param {Iterable<string> | null | undefined} paths
 * @returns {boolean}
 */
export function isHeavyChange(paths) {
  const list = [...(paths ?? [])].map((p) => String(p).trim()).filter(Boolean);
  if (list.length === 0) return true;
  return list.some((path) => !isInertPath(path));
}

function readPathsFromArgv(argv) {
  if (argv.includes('--stdin')) return null;
  return argv.filter((a) => a !== '--stdin');
}

async function readStdinPaths() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks)
    .toString('utf8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

async function main(argv = process.argv.slice(2)) {
  const fromArgv = readPathsFromArgv(argv);
  const paths = fromArgv === null ? await readStdinPaths() : fromArgv;
  const heavy = isHeavyChange(paths);
  process.stdout.write(heavy ? 'true\n' : 'false\n');
}

if (process.argv[1]?.endsWith('ci-change-classifier.mjs')) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
