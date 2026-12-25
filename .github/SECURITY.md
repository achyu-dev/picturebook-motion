# 🔐 Security policy

## Supported versions

Nothing has been released yet. Fixes go to the `main` branch.

## Reporting a vulnerability

**Please do not open a public issue.** Use [private vulnerability reporting](https://github.com/achyu-dev/picturebook-motion/security/advisories/new) and include:

- what the problem is and what it could lead to
- the steps to reproduce it
- a suggested fix, if you have one

## What to look for

The library runs in the browser and handles story data from other sources. These matter most:

- story text or image URLs that could run code in the host page
- a dependency with a known vulnerability
- a CI workflow that could expose a token or let someone change the repository

The project has no server, user accounts or tracking.
