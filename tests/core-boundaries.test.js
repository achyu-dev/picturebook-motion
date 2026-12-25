import { ESLint } from 'eslint';
import { describe, expect, test } from 'vitest';

const eslint = new ESLint();

/** Lints `code` as if it were the content of an existing file. */
async function ruleIds(code, filePath = 'packages/core/src/index.ts') {
  const [result] = await eslint.lintText(code, { filePath });
  return result.messages.map((message) => message.ruleId);
}

describe('core package boundaries', () => {
  test.each([
    ['React', `export { useState } from 'react';`],
    ['a DOM-only package', `export { gsap } from 'gsap';`],
    ['an adapter', `export { packageName } from '@picturebook-motion/adapter-example';`],
    ['another package by path', `export { packageName } from '../../react/src/index.js';`],
  ])('rejects importing %s', async (_name, code) => {
    expect(await ruleIds(code)).toEqual(['no-restricted-imports']);
  });

  test('rejects dynamic imports', async () => {
    expect(await ruleIds(`export const load = () => import('./x.js');`)).toContain(
      'no-restricted-syntax',
    );
  });

  test.each([
    ['an identifier', `export const storyWeaverPreset = 1;`],
    ['a string', `export const source = 'story-weaver';`],
    ['a comment', `// Matches the StoryWeaver reader\nexport const a = 1;`],
  ])('rejects a product name in %s', async (_name, code) => {
    expect(await ruleIds(code)).toEqual(['boundaries/no-product-names']);
  });

  test('allows neutral code, and product names outside the core', async () => {
    expect(await ruleIds(`export const packageName = 'x';`)).toEqual([]);
    expect(
      await ruleIds(
        `export const storyWeaver = 'StoryWeaver';`,
        'packages/adapter-storyweaver/src/index.ts',
      ),
    ).toEqual([]);
  });
});
