/**
 * Mirrors `.claude/skills/` to `.agent/skills/`, so every agent reads the same skills.
 *
 *   node scripts/sync-skills.js           copy, and remove files that are not in the source
 *   node scripts/sync-skills.js --check   report differences and exit 1 if there are any
 */
import { cpSync, existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function listFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => !entry.isDirectory())
    .map((entry) => path.relative(dir, path.join(entry.parentPath, entry.name)));
}

/** Returns one line per file that is missing, extra or different in the mirror. */
export function compareSkills(source, mirror) {
  const sourceFiles = new Set(listFiles(source));
  const mirrorFiles = new Set(listFiles(mirror));
  const problems = [];
  for (const file of sourceFiles) {
    if (!mirrorFiles.has(file)) problems.push(`missing: ${file}`);
    else if (!readFileSync(path.join(source, file)).equals(readFileSync(path.join(mirror, file)))) {
      problems.push(`different: ${file}`);
    }
  }
  for (const file of mirrorFiles) {
    if (!sourceFiles.has(file)) problems.push(`extra: ${file}`);
  }
  return problems.sort();
}

export function syncSkills(source, mirror) {
  rmSync(mirror, { recursive: true, force: true });
  if (existsSync(source)) cpSync(source, mirror, { recursive: true });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = path.resolve(import.meta.dirname, '..');
  const source = path.join(root, '.claude/skills');
  const mirror = path.join(root, '.agent/skills');

  if (process.argv.includes('--check')) {
    const problems = compareSkills(source, mirror);
    if (problems.length > 0) {
      console.error('.agent/skills does not match .claude/skills. Run `pnpm skills:sync`.');
      for (const problem of problems) console.error(`  ${problem}`);
      process.exitCode = 1;
    }
  } else {
    syncSkills(source, mirror);
  }
}
