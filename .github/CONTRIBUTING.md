# 🤝 Contributing to picturebook-motion

Thank you for helping to make digital picture books more enjoyable to read. This guide covers how to set up the project and propose a change. Please also follow the [code of conduct](CODE_OF_CONDUCT.md).

<details>
<summary>📚 Table of contents</summary>

- [🛠️ Set up](#️-set-up)
- [🗂️ Project layout](#️-project-layout)
- [🧪 Checks](#-checks)
- [🚀 Submit a change](#-submit-a-change)
- [✨ Code guidelines](#-code-guidelines)
- [🤖 Coding agents](#-coding-agents)
- [🏷️ Labels](#️-labels)
- [🔐 Security](#-security)
- [📄 License](#-license)

</details>

## 🛠️ Set up

You need Node 22.22.1 or later and pnpm 12.28 or later.

```sh
git clone https://github.com/achyu-dev/picturebook-motion.git
cd picturebook-motion
pnpm install
pnpm dev        # demo on :5173, playground on :5174
```

`pnpm install` also sets up the git hooks.

## 🗂️ Project layout

| Folder                         | Contents                                                                |
| ------------------------------ | ----------------------------------------------------------------------- |
| `packages/core`                | Layout classifier, rule engine and animation planner. No React, no DOM. |
| `packages/vanilla`             | DOM animation player and `mount()` API                                  |
| `packages/react`               | React components                                                        |
| `packages/adapter-storyweaver` | StoryWeaver data mapping and template preset                            |
| `apps/demo`                    | Mobile-first reader prototype                                           |
| `apps/playground`              | Rule tuning and debug overlay                                           |
| `docs`                         | Project plan and technical notes                                        |

## 🧪 Checks

| Command          | What it does                                             |
| ---------------- | -------------------------------------------------------- |
| `pnpm lint`      | ESLint, including the rules that keep the core neutral   |
| `pnpm format`    | Fix formatting (`pnpm format:check` only reports)        |
| `pnpm typecheck` | Type-check all packages, apps and tests                  |
| `pnpm test`      | Unit tests (`pnpm test:coverage` adds a coverage report) |
| `pnpm build`     | Build all packages and apps                              |

The git hooks check staged files and the commit message. They report problems but never change your files. CI runs all the checks above on every pull request.

## 🚀 Submit a change

1. Find an [open issue](https://github.com/achyu-dev/picturebook-motion/issues) or open one, and comment that you would like to take it.
2. Create a branch from the latest `main`, named after the issue, such as `feat/20-rule-engine`.
3. Make the change, with tests.
4. Commit with a [Conventional Commit](https://www.conventionalcommits.org) message, such as `feat: add the rule engine`.
5. Open a pull request against `main` and fill in the template. Keep it to one issue.

CI must pass, and the maintainer reviews and merges. If you find more work along the way, open a new issue for it.

| Type        | Use for                               |
| ----------- | ------------------------------------- |
| `feat:`     | A new feature                         |
| `fix:`      | A bug fix                             |
| `docs:`     | Documentation only                    |
| `refactor:` | A code change that keeps behaviour    |
| `test:`     | Adding or changing tests              |
| `ci:`       | Workflows and checks                  |
| `chore:`    | Tooling, dependencies and maintenance |

## ✨ Code guidelines

Reading comes first. The guardrails in [AGENTS.md](../AGENTS.md#guardrails) apply to every change: text never moves, motion is gentle and can be turned off, and there is no story-specific code.

The same file lists the [code conventions](../AGENTS.md#conventions).

## 🤖 Coding agents

[AGENTS.md](../AGENTS.md) is the entry point for coding agents, and `CLAUDE.md` imports it. Skills live in `.agents/skills/`. `.claude/skills` is a link to that folder, so add or edit skills only in `.agents/skills/`.

## 🏷️ Labels

| Label                      | Used for                                       |
| -------------------------- | ---------------------------------------------- |
| `core`, `react`, `adapter` | The part of the framework that changes         |
| `data`                     | Sample stories, fixtures and image hints       |
| `a11y`, `perf`             | Accessibility and performance                  |
| `setup`, `ci`              | Tooling, workflows and checks                  |
| `docs`, `skills`           | Documentation and agent instructions           |
| `bug`, `enhancement`       | Reports and suggestions from the issue forms   |
| `good first issue`         | Small, well-defined tasks for new contributors |

## 🔐 Security

Do not report vulnerabilities in a public issue. See [SECURITY.md](SECURITY.md).

## 📄 License

By contributing, you agree that your work is released under the [MIT License](../LICENSE).
