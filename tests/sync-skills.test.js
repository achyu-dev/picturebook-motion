import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { compareSkills, syncSkills } from '../scripts/sync-skills.js';

let root, source, mirror;

function write(dir, file, content) {
  const target = path.join(dir, file);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, content);
}

beforeEach(() => {
  root = mkdtempSync(path.join(tmpdir(), 'skills-'));
  source = path.join(root, 'source');
  mirror = path.join(root, 'mirror');
});

afterEach(() => rmSync(root, { recursive: true }));

test('reports missing, different and extra files', () => {
  write(source, 'a/SKILL.md', 'a');
  write(source, 'b/SKILL.md', 'new');
  write(mirror, 'b/SKILL.md', 'old');
  write(mirror, 'c/SKILL.md', 'c');
  expect(compareSkills(source, mirror)).toEqual([
    `different: ${path.join('b', 'SKILL.md')}`,
    `extra: ${path.join('c', 'SKILL.md')}`,
    `missing: ${path.join('a', 'SKILL.md')}`,
  ]);
});

test('sync makes the mirror identical, including nested files', () => {
  write(source, 'a/SKILL.md', 'a');
  write(source, 'a/references/notes.md', 'notes');
  write(mirror, 'old/SKILL.md', 'old');
  syncSkills(source, mirror);
  expect(compareSkills(source, mirror)).toEqual([]);
});

test('having no skills at all is valid', () => {
  expect(compareSkills(source, mirror)).toEqual([]);
  syncSkills(source, mirror);
  expect(compareSkills(source, mirror)).toEqual([]);
});
