# Git workflow rules

Before creating any branch or commit, validate against all rules in this file.

## Commit authority

NEVER commit, amend, push, or open a PR unless the user explicitly requests it. Commits are the user's responsibility to initiate, not the agent's. When asked to implement something, make the code changes but stop short of committing — wait for the user to review and decide when (or if) to commit.

## Branch naming rules

Allowed characters: lowercase letters, numbers, hyphens (`-`), underscores (`_`). No spaces. No uppercase.

Use these default patterns unless a different name is specified:

- `feature/<description>` for new features
- `fix/<description>` for bug fixes
- `docs/<description>` for documentation-only changes
- `refactor/<description>` for code refactoring
- `<issue-number>-<description>` for issue-linked changes

Do not use 40-character hexadecimal strings (these conflict with Git commit hashes).

## Commit message rules

### Subject line (required)

1. 72 characters maximum
1. Start with a capital letter
1. No period at the end
1. Minimum 3 words
1. Imperative mood: "Add feature", not "Added feature"
1. No emojis

### Body (conditional)

Required when the commit changes 30 or more lines across 3 or more files.

If a body is included:

- Separate from subject with one blank line
- 72 characters maximum per line
- Explain why the change is being made, not what it does

## Commit granularity

Each commit should represent one coherent concern with a single review context and a clean rollback profile. A reviewer should be able to evaluate a commit without needing to understand changes in sibling commits.

When a change spans multiple concern types, split proactively before the first commit — not after a reviewer flags it. Common concern boundaries:

| Concern | What it contains |
|---|---|
| Documentation | `*.md` files, API docs — standalone doc-only changes |
| Database schema | Migration files — always isolated; never bundle migrations with unrelated feature code in the same commit |
| Implementation | The functional change: models, services, controllers, components, business logic |
| Tests | Specs for the implementation — travel with the implementation commit unless the suite is large enough to warrant a dedicated commit |
| Tooling / scripts | Shell scripts, CI pipeline config, build tooling, linting rules, package.json scripts |

These are not mechanical rules — use judgment. The test: could this commit be reverted independently without breaking the others? If not, it should probably be split further.

## Integration workflow

### Rebase, not merge
When integrating parallel stream branches into an integration branch, use `git rebase` rather than `git merge`. Rebase produces a clean, linear history without merge commits. Merge commits add noise and make targeted rollbacks harder to reason about.

### Post-integration validation
After rebasing or merging any set of parallel stream branches into an integration branch, run the project's full validation suite (tests, lint, type-check) before declaring the work complete. Do not move on to the next phase or open a PR until all checks pass.
