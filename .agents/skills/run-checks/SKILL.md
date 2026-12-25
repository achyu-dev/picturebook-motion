---
name: run-checks
description: Run every check that CI runs on a pull request, plus the ones it does not run (dev servers, workflow syntax), and report the results truthfully. Use before committing, before opening a pull request, and to verify someone else's branch.
---

# Running the checks

## What CI requires

These do not depend on each other, so run them side by side:

```sh
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test:coverage
pnpm build
```

Tests and lint read the packages' source, so neither needs a build first.

## What CI does not run

| You changed                      | Also run                                                         |
| -------------------------------- | ---------------------------------------------------------------- |
| An app or a renderer             | `pnpm dev`, then look at the page at phone width                 |
| A workflow or action             | [`actionlint`](https://github.com/rhysd/actionlint)              |
| Dependencies or the Node version | `pnpm install --frozen-lockfile` and all checks in a fresh clone |
| A lint rule or a git hook        | A deliberate violation, to prove that it still fails             |

## Report

List each command with its result, then anything you did not run and why. If a check also fails on `main`, say so and show the evidence.
