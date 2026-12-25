import { expect, test } from 'vitest';
import { packageName } from '../src/index.js';

test('exports its package name', () => {
  expect(packageName).toBe('@picturebook-motion/adapter-storyweaver');
});
