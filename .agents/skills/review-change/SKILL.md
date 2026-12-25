---
name: review-change
description: Review a diff (your own before a pull request, or someone else's) against this project's guardrails - text stability, motion safety, core neutrality, accessibility, performance, tests and docs - and report findings with failure scenarios. Use before opening any pull request and when asked to review one.
---

# Reviewing a change

## Get the diff

```sh
git fetch origin
git diff origin/main...HEAD --stat
git diff origin/main...HEAD
gh pr diff <n>        # someone else's pull request
```

Read each changed file in full, and the issue it closes.

## Checklist

**Scope**

- Every acceptance criterion in the issue is met. Nothing unrelated is included.

**Reading and motion**

- Text, text boxes and speech bubbles never move, flash or blur, and keep their positions.
- Motion is slow, settles, and uses only `transform` and `opacity`.
- It stops when the page is offscreen, the tab is hidden, or reduced motion is on.
- With motion off, the page is complete and usable.

**Reuse**

- No story ids, titles or per-page special cases in rules or renderers.
- `packages/core` has no product names, dependencies, React or DOM code.
- StoryWeaver knowledge stays in `packages/adapter-storyweaver`.

**Correctness**

- Missing images, empty text, odd sizes, right-to-left text and unknown layouts are handled.
- Every decision the engine makes carries a reason, including the decision to stay static.

**Accessibility and performance**

- Controls work by touch, keyboard and screen reader, and meet WCAG AA contrast.
- Listeners, observers and animations are cleaned up. No layout shift. No unexplained growth in bundle size.

**Content**

- Fixtures keep their source, license and attribution. Original art and text are unchanged.

**Tests and docs**

- New behaviour is tested, and the test fails without the change.
- `AGENTS.md`, `CONTRIBUTING.md` and `docs/` still describe what the code does.

## Verify, do not assume

Try to break each thing you doubt: a unit test with the edge case, or the page in `pnpm dev`. A finding blocks only if you can say what goes wrong and when.

## Report

```markdown
## Verdict

approve | changes required

## Findings (most severe first)

1. [blocking | should-fix | nit] `path/file.ts:12`: problem. Failure scenario: input and wrong result. Fix: suggestion.

## Checked and fine

- area: how it was verified
```

Post comments only if the maintainer asked for them. Never approve or merge.
