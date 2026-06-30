# Agent Rules

This file outlines the constraints and instructions for AI agents and assistants working in this repository.

## Local Overrides

Read `@AGENTS.local.md` if it exists.

## Context Loading

Load the following instruction files based on your current task:

- When working with **git, commits, or branches**: Read `.agents/git.md`
- When **reviewing code or giving feedback**: Read `.agents/code-review.md`
- When writing **Ruby/Rails backend code**: Read `.agents/backend-ruby.md`
- When writing **RSpec tests**: Read `.agents/qa-rspec.md`
- When writing **React/frontend tests**: Read `.agents/qa-frontend.md`
- When writing **React/frontend components**: Read `.agents/qa-frontend.md`
- When working with **security-sensitive code** (auth, tokens, input handling): Read `.agents/security.md`
- When making **database changes** (migrations, schema, queries): Read `.agents/database.md`

## Always-on rules

These apply to every task without needing a trigger:

- **Test-driven development** — write the test first, watch it fail, then write minimal code to pass. No production code without a failing test first. Follow the Red-Green-Refactor cycle. Exceptions only with explicit user permission.
- **No auto-commits** — NEVER commit, amend, push, or open a PR unless the user explicitly requests it. Make code changes but stop short of committing.
- **Minimal fix** — apply the smallest change that solves the problem; do not expand scope across layers unless each layer is genuinely load-bearing
- **Verify version existence** — when adding a new dependency or bumping a language/framework version (e.g., `.ruby-version`, `Gemfile`, `package.json`, `Dockerfile` base images), check official sources (rubygems.org, npmjs.com, ruby-lang.org, Docker Hub) for the latest available version. Never use a version from memory or training data — always verify before writing.
- **Search docs for unfamiliar APIs** — when using a library method, configuration, or pattern you are not confident about, search the library's official documentation (via web search or fetching docs URLs) rather than guessing from training data. Projects often run latest stable versions whose APIs may differ from what is in your training data.
- **Docs stay in sync** — after making a significant change (new features, new conventions, new tooling, architecture shifts, security or database policy changes), update the relevant instruction file:
  - Architecture/Infrastructure changes → update `ARCHITECTURE.md`
  - New or changed conventions or best practices → update the relevant `.agents/` file
  - New tools, dependencies, workflows, or development constraints → update `AGENTS.md`
- **Reuse before creating** — before adding any new component, scan `ui/`, `shared/`, and `layout/` for existing components that can be reused or composed. Only create a new component when nothing matches. When a daisyUI variant is missing, add it to the existing component — do not create a new one.
- **ui/ is for daisyUI primitives only** — `ui/` contains one wrapper per daisyUI CSS class namespace. No composed or business components belong here. No custom abstractions that don't map directly to a daisyUI component.
- **Confirm shared infrastructure changes** — before adding, updating, or deleting anything in `ui/`, `shared/`, `layout/`, or `catalog.ts`, confirm with the user first.
- **Look up lucide-react icons before creating new ones** — before adding a new icon (inline SVG, custom SVG component, etc.), search the lucide-react icon set inside the Docker container with `docker compose exec web ls node_modules/lucide-react/dist/esm/icons/ | grep -i <search-term>`. If an icon exists, use it. If no matching icon exists, present the closest available options to the user and confirm before creating a custom icon.
- **Always use literal class name strings, not dynamic template literals** — Tailwind v4's JIT engine scans source files for complete class name strings. Template literals like `` `btn-${color}` `` hide the individual class names, causing Tailwind to omit their CSS. Instead, use a static Record/mapping object that lists every possible class name as a literal string value. This ensures all variant CSS is generated regardless of which variants tests or stories exercise.
- **No raw HTML elements** — never use bare `<button>`, `<input>`, `<select>`, `<textarea>`, `<a>`, `<table>`, or `<fieldset>` in JSX. Always use the corresponding daisyUI wrapper from `app/frontend/components/ui/`. Check `catalog.ts` for the full list.
- **ui/ components never import from the barrel** — components inside `ui/` import sibling files directly (e.g., `import Label from './Label'`), never from `~/components/ui` or `./index`. The barrel is for external consumers only.
- **Verify daisyUI components against official docs** — when adding or updating any `ui/` component, fetch the official source doc from `https://raw.githubusercontent.com/saadeghi/daisyui/refs/heads/master/packages/docs/src/routes/(routes)/components/<kebab-case-name>/+page.md` and verify ALL classnames in the frontmatter. Do not rely on memory — the docs are authoritative.

## Development Rule
ALL development, testing, linting, and package manager commands MUST run inside the docker-compose container.
Use `docker compose exec web <command>` or `docker compose run --rm web <command>`.
NEVER run `rails`, `rspec`, `rubocop`, `yarn`, or `tsc` on the host machine.

---

## Project Notes

- Default branch: `main`
- All commands must run inside the Docker container (see Development Rule above)
- The `.agents/` directory holds modular agent instruction files for context-specific tasks

---

## Architectural Context
For detailed setup instructions, directory structure layouts, port mappings, and testing configurations, read:
*   [ARCHITECTURE.md](ARCHITECTURE.md)

---

## Knowledge Graph
This project supports a knowledge graph at `.understand-anything/knowledge-graph.json` (auto-generated, not committed).

**When answering codebase questions,** use the `understand-chat` skill to query the knowledge graph instead of reading raw source files. The graph contains nodes (files, functions, classes, configs, docs), edges (imports, calls, depends_on, configures, tested_by), architectural layers, and a guided tour — querying it is far more token-efficient than reading files.

**Build or update the knowledge graph:**
- Run `/understand` to build from scratch or incrementally update
- After merging PRs or large refactors, run `/understand --full` for a complete rebuild
