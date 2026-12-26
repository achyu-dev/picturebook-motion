# Guide for agents and contributors

picturebook-motion decides, per page, whether and how to animate an illustrated picture book. It uses shared rules and has no per-story code. StoryWeaver's reader is the first consumer, not the only one.

The full scope and architecture are in [docs/PLAN.md](docs/PLAN.md). How StoryWeaver builds its pages is in [docs/storyweaver-pages.md](docs/storyweaver-pages.md). Work is tracked in [issue #1](https://github.com/achyu-dev/picturebook-motion/issues/1).

## Commands

| Command                             | What it does                                    |
| ----------------------------------- | ----------------------------------------------- |
| `pnpm install`                      | Install dependencies and git hooks              |
| `pnpm dev`                          | Demo on :5173 and playground on :5174           |
| `pnpm lint`                         | ESLint, including the core boundary rules       |
| `pnpm format` / `pnpm format:check` | Fix or check formatting                         |
| `pnpm typecheck`                    | Type-check all packages, apps and tests         |
| `pnpm test` / `pnpm test:coverage`  | Unit tests; they run on source, without a build |
| `pnpm vitest run --project core`    | Tests for one package                           |
| `pnpm build`                        | Build all packages and apps                     |

## Layout

- `packages/core`: page schema, layout classifier, rule engine and planner. Pure functions, no dependencies.
- `packages/vanilla`: DOM animation player and `mount()`. May use `core`.
- `packages/react`: React components. May use `core` and `vanilla`.
- `packages/adapter-storyweaver`: everything specific to StoryWeaver. May use `core`.
- `apps/demo` and `apps/playground`: the reader prototype and the rule-tuning tool.
- Unit tests go in `packages/<name>/test/`. Tests for repo tooling go in `tests/`.

## Guardrails

These are never traded away for a nicer effect:

- Text never moves, flashes or blurs. Text boxes and speech bubbles keep their original positions.
- No flashing, no rapid motion and no infinite loops. Motion settles.
- Animate only `transform` and `opacity`. Pause when a page is offscreen or the tab is hidden.
- Respect `prefers-reduced-motion` and the motion toggle. The static reader must be fully usable by itself.
- Never alter the original illustrations, text or page order.
- A static page is a valid result. When in doubt, do not animate.
- No story-specific code. Fix the shared rules instead.

## Conventions

- `packages/core` stays product-neutral. Lint rejects product names, DOM or React code, and any non-relative import there.
- TypeScript is strict. Relative imports in packages end in `.js`.
- TypeScript stays below 6.1 until `typescript-eslint` supports newer versions.
- Fixtures keep their license and attribution. Do not commit the challenge PDFs or `refs/`.
- Do not work around logins or the 401 on StoryWeaver's page content API.

## Workflow

1. Pick the next issue in the order given in issue #1.
2. Branch from an up-to-date `main`: `feat|fix|docs|chore/<issue>-<slug>`.
3. Use [Conventional Commits](https://www.conventionalcommits.org).
4. Run lint, format check, typecheck, tests and build before pushing.
5. Open one PR per issue with `Closes #<n>`, test notes, and screenshots for UI work. CI must pass.
6. The maintainer reviews and merges. Agents never merge.
7. New scope becomes a new issue, not a bigger PR.

## Skills

Skills live in `.agents/skills/<name>/SKILL.md`. `.claude/skills` is a link to the same folder.

| Skill                                                                  | Use it                                                  |
| ---------------------------------------------------------------------- | ------------------------------------------------------- |
| [run-checks](.agents/skills/run-checks/SKILL.md)                       | Before a commit or pull request, or to verify a branch  |
| [review-change](.agents/skills/review-change/SKILL.md)                 | Before opening a pull request, or to review one         |
| [open-pull-request](.agents/skills/open-pull-request/SKILL.md)         | As the last step of a change                            |
| [storyweaver-templates](.agents/skills/storyweaver-templates/SKILL.md) | For the StoryWeaver adapter, capture script or fixtures |
| [motion-guardrails](.agents/skills/motion-guardrails/SKILL.md)         | When adding, changing or reviewing motion               |

Issue #29 adds `rule-authoring` and `product-adapter`.

[docs/third-party-skills.md](docs/third-party-skills.md) explains why no third-party skills are installed.
