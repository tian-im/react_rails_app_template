# Architecture Reference

This document outlines the development architecture, directory layouts, and execution constraints for **app_name**.

---

## 1. System Architecture

```mermaid
graph TD
    subgraph Browser
        ClientApp["React SPA (Client View)"]
    end

    subgraph Docker Containers
        Rails["Rails Web Server (Port 3000)"]
        Vite["Vite Ruby Dev Server (Port 5173)"]
        Postgres["PostgreSQL Database (Port 5432)"]
    end

    ClientApp -->|HTTP requests / Assets| Rails
    Rails -->|Proxy asset compile in Dev| Vite
    Rails -->|Query DB| Postgres
```

### Monolithic Vite-Rails Integration
We use `vite-rails` (Vite Ruby) to integrate React. Rather than running separate frontend and backend apps on different domains, Rails serves as the primary router and asset proxy:
1.  **Unified Entrypoint:** Rails renders a single HTML template containing the `vite_react_refresh_tag` and `vite_javascript_tag 'entrypoints/main'`.
2.  **Routing Strategy:** 
    *   **Backend API:** `GET /api/*` routes are handled by Rails controllers.
    *   **Frontend Routing:** A wildcard route (`get '*path', to: 'home#index'`) directs all non-API URLs to the Rails controller serving the React shell. React Router handles local navigation.
    *   **Routing Order Rule:** The wildcard catch-all route must be placed at the **very bottom** of `config/routes.rb` (after API namespaces and health paths) to ensure API endpoints are not swallowed.
3.  **CORS Elimination:** By proxying all frontend bundle requests through Rails (port 3000), browser cookies and session headers work natively without CORS configuration.

---

## 2. Directory Layout
A single monolithic repository containing both Ruby (backend) and TypeScript/React (frontend) source files.

```
app_name/
├── .env.example                # Template environment variables (local .env is gitignored)
├── .dockerignore               # Patterns excluded from Docker build context
├── .gitignore                  # Git untracked pattern definitions
├── Gemfile                     # Rails dependencies (includes 'vite_rails', 'foreman', 'rspec-rails', 'rubocop')
├── package.json                # Frontend dependencies (React, TypeScript, Vite, ESLint, Prettier)
├── yarn.lock                   # Yarn package dependency lock file (committed)
├── tsconfig.json               # TypeScript path routing configuration
├── Procfile.dev                # Process manager configuration for development
├── vite.config.ts              # Vite asset configuration
├── docker-compose.yml          # Container configuration (development)
├── Dockerfile                  # Multi-stage production container build
├── AGENTS.md                   # Containerized development constraints for agents/assistants
├── ARCHITECTURE.md             # This document (Architecture reference guide)
├── bin/
│   ├── docker-entrypoint       # Container startup PID cleaning script
│   ├── lint                    # Quality checks script running RuboCop/ESLint
│   └── typecheck               # TypeScript compiler check script (yarn tsc --noEmit)
├── app/
│   ├── controllers/
│   │   ├── api/
│   │   │   └── health_controller.rb  # DB connectivity check
│   │   └── home_controller.rb        # Renders SPA shell
│   ├── views/
│   │   └── home/
│   │       └── index.html.erb        # SPA mount point
│   └── frontend/
│       ├── entrypoints/
│       │   └── main.tsx        # React mounting entry point
│       ├── components/
│       │   └── HealthCheck.tsx  # Dynamic component verifying API connection
│       └── index.css           # Minimal global stylesheets
├── config/
│   ├── database.yml            # Dockerized database configuration
│   ├── puma.rb                 # Application Puma worker configuration
│   ├── routes.rb               # Endpoint and SPA routing configuration
│   └── vite.json               # Rails-side Vite configurations
```

---

## 3. Development Environment & Process Management

### Process Manager Configuration (`Procfile.dev`)
We use `foreman` (a Ruby-native process manager) to manage backend and frontend development servers. This avoids needing `tmux` inside the container:
```
web: bin/rails server -b 0.0.0.0 -p 3000
vite: bin/vite dev
```

### Scaffolding Strategy
To prevent asset conflicts and ensure layout template compilation support (which is disabled by Rails' `--api` mode), the Rails skeleton is bootstrapped using explicit skips while preserving standard view layout capabilities:
```bash
rails new . --skip-javascript --skip-hotwire --skip-importmap --skip-asset-pipeline -T
```
This ensures `ApplicationController` inherits from `ActionController::Base` rather than the restrictive `ActionController::API`, allowing `HomeController` to render the React SPA mounting layout (`index.html.erb`) with custom Vite tags. Individual API endpoints will inherit from `ActionController::API` or specify layout-free renderers. The `-T` flag excludes standard MiniTest scaffolding.

### Docker Ignore Configuration (`.dockerignore`)
To optimize build caching and prevent host-compiled files from bleeding into the image layers, the following local files and folders are excluded from copy boundaries:
```
.git/
.bundle/
node_modules/
tmp/
log/
.env
*.md
package-lock.json
.pnp.*
.yarn/
public/vite/
public/vite-dev/
```

### Git Exclusions Configuration (`.gitignore`)
Development and asset compiler output directories are excluded from git:
```
/.bundle
/node_modules
/.env
/tmp
/log
/public/vite
/public/vite-dev
/package-lock.json
.pnp.*
.yarn/
```
*(Yarn dependencies are locked via `yarn.lock`, which must remain committed).*

### Container Startup Script (`bin/docker-entrypoint`)
Dependencies are pre-packaged during image build. The entrypoint acts as a runtime preparation wrapper, cleaning up lockfiles and handling PID cleanup:
```bash
#!/bin/sh
set -e

# Clean up server PID files on container termination or shutdown
rm -f /app/tmp/pids/server.pid
trap 'rm -f /app/tmp/pids/server.pid' EXIT INT TERM

exec "$@"
```

### Docker Compose Services (`docker-compose.yml`)
The development container orchestrates two key services:
1.  **Database (`db`):** `postgres:16-alpine`. Uses a named Docker volume (`postgres_data`) to persist tables. Includes a database readiness health check:
    ```yaml
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      timeout: 5s
      retries: 5
    ```
2.  **Web Application (`web`):** Runs the development process using `bundle exec foreman start -f Procfile.dev`.
    *   **Build Target:** The service build block must explicitly target the `development` stage in the Dockerfile (`build: { context: ., dockerfile: Dockerfile, target: development }`) to ensure development dependencies, Node/Yarn, and testing libraries are package-compiled.
    *   **Process Isolation:** Foreman runs Rails (port 3000) and Vite (port 5173) in a shared container namespace. If either server crashes, Foreman prints the stack trace and exits, signaling the container daemon.
    *   **Restart Settings:** Exposes `restart: unless-stopped` to handle container recovery during cold boots if the database service requires additional startup seconds.
    *   **Security & Permissions:** Runs under a dedicated non-root user `rails:rails` (UID/GID 1000) created in the Dockerfile. It closes privilege escalation and drops unnecessary kernel capabilities by utilizing:
        ```yaml
        security_opt:
          - no-new-privileges:true
        cap_drop:
          - ALL
        ```
    *   **Environment Variables Mapping:** Connects the root environment file explicitly to the service runtime context:
        ```yaml
        env_file:
          - .env
        ```
    *   **Permissions Hardening (Volume Ownership):** The `Dockerfile` pre-creates the mount directories (`/usr/local/bundle`, `/app/node_modules`, `/app/tmp`, `/app/log`) and runs `chown -R rails:rails` on them *before* switching to `USER rails` to secure permissions.
    *   **Mounts:** Binds the current directory to enable live code updates.
    *   **Performance & Named Volumes:** Excludes host-container syncing for package dependencies using **named volumes** (Yarn v1 compatibility):
        *   `node_modules_volume:/app/node_modules` (Yarn packages)
        *   `bundle_cache_volume:/usr/local/bundle` (Bundled Ruby gems)
        *   Anonymous volumes for `/app/public/vite` and `/app/tmp/vite-rails`.
        *   *Dependency Updates:* Since named volumes persist across container builds and boots, when `Gemfile` or `package.json` updates, developers must run `docker compose down -v` to discard the stale volumes, followed by `docker compose build` and `docker compose up` to initialize containers with the new packages.
    *   **Ports:** Exposes port `3000` (Rails + Asset proxy) and port `5173` (Vite dev server for HMR socket access). Port 5173 exposure is restricted exclusively to development environments.
    *   **Dependencies:** Uses `depends_on: { db: { condition: service_healthy } }` to guarantee that Rails boots only after PostgreSQL is ready.

### Tooling & Quality Scripts
To define clear targets for CI hooks and local verification, the skeleton includes execution wrappers under `bin/`:
*   `bin/lint` — Executes RuboCop (backend) and ESLint/Prettier (frontend) style checks:
    ```bash
    bundle exec rubocop && yarn lint
    ```
*   `bin/typecheck` — Runs TypeScript compiler checks against client assets:
    ```bash
    yarn tsc --noEmit
    ```

### Database Configuration (`config/database.yml`)
The database configurations share connection settings via `DATABASE_URL` (which points to the PostgreSQL engine host without a database name suffix) and define the database namespaces explicitly to support clean scaling across multiple environments:
```yaml
default: &default
  adapter: postgresql
  encoding: unicode
  pool: <%= ENV.fetch("RAILS_MAX_THREADS") { 5 } %>
  url: <%= ENV.fetch("DATABASE_URL") { "postgres://postgres:postgres@db:5432" } %>

development:
  <<: *default
  database: app_name_development

test:
  <<: *default
  database: app_name_test
```

In `.env` (derived from the template `.env.example`), `DATABASE_URL` targets the PostgreSQL engine host:
```env
DATABASE_URL=postgres://postgres:postgres@db:5432
```

### Vite Rails Configuration (`config/vite.json`)
The Rails-side Vite integration configuration handles assets directory target mappings and environment flags:
```json
{
  "all": {
    "sourceCodeDir": "app/frontend",
    "watchDelay": 200,
    "publicOutputDir": "vite",
    "autoBuild": false
  },
  "development": {
    "autoBuild": true,
    "publicOutputDir": "vite-dev"
  },
  "test": {
    "autoBuild": false
  }
}
```

### HMR WebSocket Configuration
In `vite.config.ts`, Vite is configured to listen on `0.0.0.0` and HMR client port is set explicitly so that the browser can establish direct HMR socket connection to Vite:
```typescript
server: {
  host: '0.0.0.0',
  port: 5173,
  hmr: {
    host: 'localhost',
    port: 5173,
  },
}
```

---

## 4. Verification & Testing

### Health Check Endpoint (`GET /api/health`)
To verify connectivity end-to-end, `HealthController` inherits from `ActionController::API` (bypassing CSRF authenticity validation automatically) and executes an active database check:
```ruby
class Api::HealthController < ActionController::API
  def index
    db_active = ActiveRecord::Base.connection.active? rescue false
    if db_active
      render json: { status: "ok", database: "connected", timestamp: Time.current }
    else
      render json: { status: "error", database: "disconnected" }, status: :service_unavailable
    end
  end
end
```

### React Integration
*   The React app calls `fetch('/api/health')` on mount.
*   Displays a clean status widget:
    *   🟢 **System Operational:** Connected to Rails & Postgres.
    *   🔴 **System Error:** Connection failed (displays error response).

### Testing Framework Specification
To ensure verification loops can run on CI and locally, the skeleton includes `rspec-rails` preset:
*   **Gemfile:** `rspec-rails` added to `development, test` groups.
*   **Database:** `app_name_test` database is configured in `database.yml`.
*   **Setup:** The initial bootstrapping command runs the generator to establish config templates and helper files:
    ```bash
    docker compose run --rm web rails generate rspec:install
    ```
    This creates the `spec/` structure, helper binstubs (`bin/rspec`), and configuration helpers (`spec/spec_helper.rb`, `spec/rails_helper.rb`).
*   **Execution:** Running `docker compose exec -e RAILS_ENV=test web bundle exec rspec` runs the test suite. 
    *   *Note: Before running tests for the first time or after a migration change, the test database must be prepared explicitly by executing: `docker compose run --rm -e RAILS_ENV=test web bin/rails db:prepare`.*

---

## 5. Agent & Assistant Development Constraints (`AGENTS.md`)
To guarantee consistency across development toolchains and avoid environment leaks (where commands run natively on host environments), the workspace root `AGENTS.md` file enforces execution constraints:
```
## Development Rule
ALL development commands MUST run inside the docker-compose container.
Use `docker compose exec web <command>` or `docker compose run --rm web <command>`.
NEVER run `rails`, `rspec`, `rubocop`, `yarn`, or `tsc` on the host machine.
```
