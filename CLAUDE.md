# CLAUDE.md

This file provides guidance to AI assistants (Claude Code and similar tools) working in this repository.

## Repository Overview

**Name**: lllk3660
**Status**: Skeleton / starter repository — no application code exists yet.
**Created**: April 3, 2020
**Single commit history**: The repo contains only an initial commit with a placeholder `README.md`.

This repository is a blank slate. When the project gains actual code, this file should be updated to reflect the technology stack, build system, and conventions in use.

---

## Current File Structure

```
lllk3660/
├── CLAUDE.md      ← This file
└── README.md      ← Placeholder (contains only "# lllk3660")
```

---

## Git Conventions

### Branches
- Development branches created by Claude are prefixed `claude/` (e.g., `claude/claude-md-mm8pqtvuuv6d1ydh-QMEHX`).
- The default branch is `master`.

### Commit Messages
- Use imperative, present-tense phrasing: "Add feature", "Fix bug", "Update docs".
- Keep the subject line concise (≤ 72 characters).
- Add a blank line before the body when additional context is needed.

### Push Protocol
- Always push with: `git push -u origin <branch-name>`
- Branches must start with `claude/` and match the current session ID to avoid 403 errors on the remote.
- On network failure, retry up to 4 times with exponential backoff: 2 s → 4 s → 8 s → 16 s.

---

## Development Guidance for AI Assistants

Because this repository has no code yet, there are no build, test, or lint commands to run. Follow these principles as the project grows:

1. **Read before editing** — Always read a file before modifying it.
2. **Minimal changes** — Only change what is necessary for the task; avoid unsolicited refactors or style cleanup.
3. **No speculative abstractions** — Don't add helpers, utilities, or config for hypothetical future needs.
4. **Security by default** — Validate at system boundaries (user input, external APIs); never introduce XSS, SQL injection, command injection, or other OWASP Top 10 vulnerabilities.
5. **Update this file** — When new tooling, frameworks, or conventions are adopted, update `CLAUDE.md` to keep it accurate.

---

## Updating This File

When real code lands, replace the relevant sections above with accurate information covering:

- **Tech stack** — languages, frameworks, runtime versions
- **Build commands** — how to compile/start the project
- **Test commands** — how to run unit, integration, and e2e tests
- **Lint / format commands** — code style enforcement
- **Environment setup** — required env vars, secrets, local config
- **CI/CD** — pipeline overview and required checks before merging
- **Architecture** — high-level description of components and their relationships
