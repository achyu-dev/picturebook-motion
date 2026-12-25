---
name: open-pull-request
description: Turn a finished branch into a pull request - final checks, Conventional Commits, push, and gh pr create with the template filled in truthfully - then follow CI. Use as the last step of any change. Never merges.
---

# Opening a pull request

## 1. Before

- The change is reviewed (`review-change`) and the checks pass (`run-checks`).
- `git status --short` is clean, and `git diff origin/main...HEAD --stat` lists only what you meant to change.
- The branch is named `feat|fix|docs|chore/<issue>-<slug>` and starts from the latest `main`.
- The maintainer has agreed that the branch can be pushed.

## 2. Commits

```
<type>: <what changes, imperative, lowercase, no full stop>

<Why, and anything a reader could not guess from the diff.>

Refs #<issue>
```

commitlint checks the format. Add the attribution trailers that your tool requires.

## 3. Push and open

```sh
git push -u origin HEAD
gh pr create --base main --title "<type>: <summary>" --body-file <file>
```

Fill in `.github/PULL_REQUEST_TEMPLATE.md`:

- Write `Closes #<n>` for each issue the pull request finishes.
- Tick only what is true. Say what was not tested.
- Add screenshots or a GIF for any visible change.

## 4. After

- Watch CI with `gh pr checks --watch`. Fix the cause of a failure; never weaken the check.
- If later commits change what the pull request does, update its description.
- Leave the merge to the maintainer. Then sync `main` and take the next issue.
