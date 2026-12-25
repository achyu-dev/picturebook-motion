# picturebook-motion

Rule-based animation engine that brings illustrated picture-book pages to life on mobile. Built for StoryWeaver, reusable by any reader.

> Enhance the joy of reading, not distract from it.

**Status:** early development. The packages and apps are placeholders for now.

## What it will do

- Read a page's layout (image, text, text boxes, speech bubbles) and decide whether and how to animate it.
- Use shared, configurable rules, with no per-story code.
- Keep text still and readable, and respect reduced-motion settings.
- Work with other picture-book products through small adapters.

## Development

Needs Node 22.22.1 or later and pnpm 12.28 or later.

```sh
pnpm install
pnpm dev        # demo on :5173, playground on :5174
pnpm lint
pnpm format     # or format:check to only report
pnpm typecheck
pnpm test       # or test:coverage
pnpm build
```

`pnpm install` also sets up git hooks. They check staged files with ESLint and Prettier, and commit
messages against [Conventional Commits](https://www.conventionalcommits.org). They report problems
but never change your files; run `pnpm format` to fix formatting.

| Folder                         | Contents                                                                |
| ------------------------------ | ----------------------------------------------------------------------- |
| `packages/core`                | Layout classifier, rule engine and animation planner. No React, no DOM. |
| `packages/vanilla`             | DOM animation player and `mount()` API                                  |
| `packages/react`               | React components                                                        |
| `packages/adapter-storyweaver` | StoryWeaver data mapping and template preset                            |
| `apps/demo`                    | Mobile-first reader prototype                                           |
| `apps/playground`              | Rule tuning and debug overlay                                           |

## Project plan

- [docs/PLAN.md](docs/PLAN.md): scope, guardrails, architecture and milestones
- [Tracking issue](https://github.com/achyu-dev/picturebook-motion/issues/1): all work in dependency order

This project is an entry for the StoryWeaver Immersive Reading Challenge 2027. It is not an official StoryWeaver product.

## License

Code is released under the [MIT License](LICENSE). Sample stories keep their own licenses and attribution.
