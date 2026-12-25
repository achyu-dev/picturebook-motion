/**
 * Keeps `packages/core` framework-agnostic and product-neutral.
 * The core has no dependencies, so its source may only use relative imports.
 */

const PRODUCT_NAMES = /story[\s_-]?weaver|pratham/gi;

/** Scans the whole file, so names in comments and strings are caught too. */
const noProductNames = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      found: '"{{name}}" is product-specific. Keep it in an adapter package, not in the core.',
    },
  },
  create(context) {
    return {
      Program() {
        const { sourceCode } = context;
        for (const match of sourceCode.text.matchAll(PRODUCT_NAMES)) {
          context.report({
            loc: {
              start: sourceCode.getLocFromIndex(match.index),
              end: sourceCode.getLocFromIndex(match.index + match[0].length),
            },
            messageId: 'found',
            data: { name: match[0] },
          });
        }
      },
    };
  },
};

export const coreBoundaries = {
  files: ['packages/core/src/**/*.ts'],
  plugins: { boundaries: { rules: { 'no-product-names': noProductNames } } },
  rules: {
    'boundaries/no-product-names': 'error',
    'no-restricted-imports': [
      'error',
      {
        patterns: [
          {
            regex: '^[^.]',
            message: 'The core has no dependencies: no React, DOM packages, adapters or bindings.',
          },
          {
            regex: '/(adapter-[^/]+|react|vanilla|apps)/',
            message: 'The core must not reach into other packages.',
          },
        ],
      },
    ],
    'no-restricted-syntax': [
      'error',
      { selector: 'ImportExpression', message: 'The core must not load modules dynamically.' },
    ],
  },
};
