# Contributing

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

## Workflow and rules

[AGENTS.md](../AGENTS.md) covers the guardrails, code conventions and pull request steps. They apply to everyone, not only to agents.
