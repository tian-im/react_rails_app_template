# app_name

## Prerequisites

- Docker & Docker Compose

## Quick Start

```sh
# Build images, install deps, set up DB, start containers
bin/setup

# Or step by step:
docker compose build
docker compose up -d
docker compose exec web bin/rails db:prepare
```

The app will be available at http://localhost:3000.

## Pre-commit Hooks

`bin/setup` installs a pre-commit hook that runs:

1. **Lint** — RuboCop, ESLint, TypeScript (`bin/lint`)
2. **Format check** — Prettier
3. **Frontend tests** — Vitest (642 tests)
4. **Rails tests** — RSpec

To install manually:

```sh
ln -sf ../../scripts/pre-commit .git/hooks/pre-commit
chmod +x .git/hooks/pre-commit
```

## Development

All commands run inside Docker:

```sh
# Tests
docker compose exec web yarn test           # Frontend (Vitest)
docker compose exec -e RAILS_ENV=test web bundle exec rspec  # Backend

# Lint
docker compose exec web bin/lint

# TypeScript
docker compose exec web yarn tsc --noEmit

# Rails console
docker compose exec web bin/rails c

# Storybook
open http://localhost:6006

# Rebuild after dependency changes
docker compose build
docker compose up -d
```

## Architecture

See [ARCHITECTURE.md](ARCHITECTURE.md) for directory layout, routing, and configuration details.

## Stack

| Layer       | Technology                     |
| ----------- | ------------------------------ |
| Backend     | Rails 8.1, Ruby 4.0.5         |
| Frontend    | React 19, TypeScript 6         |
| UI          | daisyUI 5, Tailwind CSS 4      |
| Database    | PostgreSQL 16                  |
| Bundler     | Vite (via vite_rails)          |
| Testing     | RSpec, Vitest, Storybook       |
