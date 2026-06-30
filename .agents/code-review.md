# Code Review Guidelines

## Review methodology

Work through these layers in order when reviewing any change:

1. **Scope and intent** — understand what the change is trying to do before evaluating how it does it
2. **TDD compliance** — verify that tests exist for each new behavior and that they were written first (tests should read like a spec, not an afterthought)
3. **Architecture** — does the approach fit the codebase's established patterns? Does it introduce debt?
4. **Blockers** — regressions, security issues, missing error handling, test coverage gaps, pattern violations, unreachable code
5. **Improvements** — non-blocking but meaningful suggestions worth making
6. **Nitpicks** — style, naming, minor inconsistencies — label these explicitly as nitpicks so the author knows they are not blockers

## Version bumps

When a diff changes a language or framework version (`.ruby-version`, `Gemfile`, `package.json`, `Dockerfile` base images), verify the new version exists via official sources before questioning it. Use ruby-lang.org, rubygems.org, npmjs.com, or Docker Hub. Never claim a version does not exist based on memory or training data cutoff dates.

## Verdict

- Any blocker present → **Request Changes**. Do not approve with unresolved blockers.
- Nitpicks only → **Approve** (note them, but do not block on them)
- No issues → **Approve**

## Minimal change principle

Prefer the smallest change that correctly solves the problem. When reviewing, flag unnecessary scope creep — changes to files or layers not required for the fix add risk without benefit. If a change touches more than what the task requires, question whether each additional change is genuinely load-bearing.

## Debugging during review

When a bug resists 1–2 fix attempts, stop speculating through code alone. Ask the author to verify runtime state directly: console output, DevTools element inspection, computed styles, network requests. Formulate precise questions ("what classes are on this element?", "what does this variable log as?") — one targeted observation resolves what many iterations of code guessing cannot.
