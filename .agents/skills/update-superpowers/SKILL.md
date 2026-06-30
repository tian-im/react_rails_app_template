---
name: update-superpowers
description: Update the vendored superpowers plugin to the latest version from GitHub. Run scripts/update-superpowers.sh to fetch, replace, and preserve custom files.
---

# Update Superpowers

Fetches the latest superpowers release from GitHub and replaces the vendored `.superpowers/` directory while preserving custom files (`plugin.json`, `rules/superpowers.md`).

## When to use

- User asks to update superpowers
- User wants the latest superpowers features or fixes
- After a new superpowers release is announced

## Steps

1. Run `bash scripts/update-superpowers.sh`
2. Review changes with `git diff .superpowers/`
3. Commit with `git add .superpowers/ && git commit -m "Update superpowers"`
