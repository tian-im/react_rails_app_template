# Security Principles

## Checklist

### Secrets and Credentials in Code

- DO NOT commit real credentials, API keys, tokens, or passwords to the repository.
- DO NOT commit files containing local file system paths (e.g., `/Users/`, `/home/`, `C:\Users\`); use relative paths or `.gitignore` auto-generated directories.
- Use `.env.example` with placeholder values as a template; never include real secrets in example files.
- Use Docker Compose variable substitution (`${VAR:-default}`) for service credentials so they can be overridden without modifying tracked files.
- Review changes before committing: scan for personal folder names, email addresses, and hardcoded credentials.
- Auto-generated files (knowledge graphs, scan results, build artifacts) that embed local paths MUST be gitignored.
- Use `config/credentials.yml.enc` (Rails encrypted credentials) for production secrets; keep `config/master.key` in `.gitignore`.
- DO NOT hardcode credentials in CI pipeline configs; use CI/CD variables. In Docker Compose CI overrides, use `${VAR:?error message}` to require explicit configuration rather than providing a hardcoded default.

### Permissions & Authorization

- Write specs that assert both what actors **can** and **cannot** do (abuse cases).
- Return `404 Not Found` (not `403 Forbidden`) when authorization fails on resource endpoints, to avoid revealing resource existence; use `403` only when displaying a specific denial message.
- Use Pundit or CanCanCan policies consistently; DO NOT scatter authorization checks across controllers.
- DO NOT cascade permissions through intermediate abilities; add each permission directly.

### Regular Expressions

- Use `\A` and `\z` anchors instead of `^` and `$` in Ruby regexes to match the full string, not individual lines.
- Pass an explicit `timeout:` parameter to `Regexp.new` when using advanced features (back-references, look-around, large fixed repetitions).
- DO NOT use nested quantifiers (e.g., `(a+)+`) in regexes.
- Perform simple input validation (e.g., maximum length) before applying a regular expression to user input.

### SSRF (Server-Side Request Forgery)

- Validate URLs by parsing with `URI` and checking each component (scheme, host, port, path); DO NOT validate with `.start_with?` or `.end_with?`.
- Block connections to localhost (`127.0.0.1/8`, `::1`), RFC 1918 ranges, and link-local addresses (`169.254.0.0/16`).
- Disable or validate redirect destinations for HTTP connections.
- Set a reasonable timeout for all outbound HTTP calls.

### XSS (Cross-Site Scripting) — Ruby/Rails

- DO NOT use `html_safe`, `raw`, or `!=` in ERB with user-controlled values.
- Sanitize and validate URL schemes when calling `link_to` or `redirect_to` with user-controlled parameters.
- Reject input that fails allowlist validation — DO NOT sanitize and accept it.

### XSS (Cross-Site Scripting) — JavaScript/React

- DO NOT use `innerHTML` or `dangerouslySetInnerHTML` with user-controlled values.
- Sanitize unsafe HTML with a library like DOMPurify before inserting into the DOM.
- Validate the `origin` of `postMessage` messages against an allowlist.
- DO NOT include external fonts, CSS, or JavaScript; serve assets locally.

### JSON Parsing

- Rescue `JSON::ParserError` when parsing untrusted input (HTTP bodies, webhook payloads, user-uploaded files, external API responses) and return a safe error response.

### JWT

- Use asymmetric algorithms (RS256, ES256) over symmetric ones (HS256) for JWT signing.
- Include `exp`, `iat`, `iss`, and `aud` claims in every JWT payload.
- Hardcode the expected algorithm during token verification; DO NOT accept `none` or allow algorithm negotiation.
- Verify the token signature before acting on any claims.

### Path Traversal

- Validate user-supplied paths by resolving against a known base directory and verifying the result starts with that base.
- Be aware that `Pathname#join` with an absolute second argument discards the base path; validate before joining.

### OS Command Injection

- Use `FileUtils` or Ruby file APIs instead of shell commands where a Ruby API exists.
- Split commands into separate tokens (array form) instead of passing a single interpolated string.
- Always use `--` to separate options from arguments in shell commands.
- DO NOT use backticks for shell commands; use `Open3.capture3` or similar safe APIs.
- DO NOT start file paths with user input; prefix `./` to relative user-supplied paths.

### Credentials & Secrets

- Store secrets as salted hashes when only comparison is needed.
- DO NOT commit credentials to repositories.
- DO NOT log credentials under any circumstances; log a non-sensitive identifier instead.
- DO NOT send credentials in URL parameters.
- Use masked CI/CD variables for credentials in pipelines.
- Use `Rails.application.credentials` (or an environment-variable-based approach) for secrets; DO NOT hard-code them.
- Set `config.filter_parameters` in Rails to filter sensitive parameters from logs.
- Use `encrypts` (ActiveRecord encryption) for attributes that must be stored but remain decryptable.

### Logging

- Log authentication/authorization failures, account lockouts, and sensitive operations.
- DO NOT log personal data beyond identifiers (user ID, UUID) or IP addresses (when necessary).
- DO NOT log credentials, tokens, passwords, or keys under any circumstances.
- DO NOT log unvalidated user input directly.

### TLS

- Use TLS 1.2 or later; DO NOT use TLS 1.0 or 1.1.

### Mass Assignment

- Use `ActionController::StrongParameters` (`params.require(...).permit(...)`) in all Rails controllers; DO NOT use raw `params[:key]` where a typed value is expected.
- Use `config.active_record.action_on_unpermitted_parameters` in production to raise or log on unpermitted parameters.

### AI / LLM Features

- Treat all LLM responses as untrusted; sanitize before rendering (apply XSS guidelines).
- Implement rate limiting on model endpoints.
- Validate and sanitize all inputs to LLM prompts to mitigate prompt injection.

### Email

- Validate that email parameters are single values (strings), not arrays, before passing to mailers.
- Use allowlist validation for email recipient domains when applicable.

### XML / XXE

- Use Nokogiri with default (safe) parse options.
- DO NOT set `noent`, `dtdload`, `huge`, or `nononet` Nokogiri parse options when processing user-supplied XML.

### Archive File Handling

- Expand and verify the destination path before writing each archive entry; raise an error if the resolved path escapes the destination directory.
- Skip symlink entries during extraction; DO NOT follow symbolic links from archive files.

### Content Security Policy (CSP)

- Set `default-src` to `:self` (and `:https` when external resources are required) to prevent injection of unauthorized content.
- Avoid `'unsafe-inline'` in `script-src`; use nonces or hashes for inline script allowance.
- Avoid `'unsafe-eval'` in `script-src` unless absolutely required (e.g., by a dev tool); remove in production.
- Use `config.content_security_policy_report_only = true` initially to gather violation data before enforcing.
- See `config/initializers/content_security_policy.rb` for the current policy.

### CORS

- This project eliminates CORS by serving the SPA and API from the same origin (Rails proxies all requests).
- If a subdomain or separate API domain is introduced later, use `rack-cors` and restrict `origins` to a specific allowlist — never use `*`.

### CSRF

- Rails includes `protect_from_forgery` with `:exception` strategy by default; DO NOT disable it on stateful endpoints.
- For API-only controllers (inheriting from `ActionController::API`), disable CSRF and use token-based authentication instead.
- Use `form_authenticity_token` in all non-GET forms; Rails generates this automatically in standard form helpers.
- When sending non-GET requests from the SPA, include the CSRF token from `<meta name="csrf-token">` in request headers.

### File Upload Validation

- Restrict allowed content types to a minimal allowlist (e.g., `image/png`, `image/jpeg`, `application/pdf`); do not rely on file extension alone.
- Enforce a maximum file size at the application level and at the reverse proxy/load balancer level.
- Reject files whose detected MIME type does not match the declared content type.
- Scan uploaded files for malware if the application handles user-to-user file sharing.
- Store uploaded files outside the web root (ActiveStorage does this by default).

### Rate Limiting

- Use `Rack::Attack` (configured in `config/initializers/rack_attack.rb`) to throttle requests by IP.
- Apply stricter limits to auth endpoints (login, password reset) and mutation-heavy endpoints (POST/PUT/PATCH/DELETE).
- Return `429 Too Many Requests` for throttled clients (configured in `rack_attack.rb`).
- Implement per-user rate limiting for AI/LLM endpoints to prevent abuse and control costs.
- Review throttle thresholds periodically against legitimate usage patterns.

### Session Security

- Use `config.force_ssl = true` in production to set `Secure` flag on all session cookies.
- Set `config.session_store :cookie_store, same_site: :lax` to mitigate CSRF via cross-site requests.
- Enable `http_only` on session cookies to prevent JavaScript access (`Rails.configuration.session_options[:http_only] = true` is default).
- Rotate session IDs on login and privilege escalation to prevent session fixation.
- Use `config.action_dispatch.signed_cookie_digest` with SHA256 for cookie integrity.
- Do not store sensitive data (roles, permissions, PII) directly in the session; store a user ID and fetch from the database.

### Container Security

- Run containers as a non-root user (see `USER rails` in `Dockerfile`); never run as root in production.
- Drop unnecessary kernel capabilities with `cap_drop: ALL` in `docker-compose.yml`; add back only what is needed.
- Use `security_opt: [no-new-privileges:true]` to prevent privilege escalation within the container.
- Pin base images to specific versions (e.g., `ruby:4.0.5-alpine`, `postgres:16-alpine`); do not use `latest`.
- Scan container images for vulnerabilities as part of the CI pipeline.

## CI Enforcement

The following automated security gates run in CI and must pass before merge:

| Gate              | Tool             | What It Catches                                             |
| ----------------- | ---------------- | ----------------------------------------------------------- |
| SAST              | Brakeman         | Rails-specific vulnerabilities (SQL injection, XSS, etc.)    |
| Secret scan       | gitleaks         | Hardcoded credentials, API keys, tokens, and secrets in code |
| Dependency CVEs   | bundler-audit    | Known CVEs in Ruby dependencies (Gemfile.lock)              |
| Dependency CVEs   | yarn npm audit   | Known CVEs in JavaScript dependencies (package.json)         |
| Dep. auto-update  | Renovate / Dependabot | Automated PRs for out-of-date dependencies (configured in project) |
| Type checking     | tsc --noEmit     | Type-level correctness in TypeScript (runs in lint stage)    |

- All AI-generated dependency additions are automatically checked against CVE databases.
- DO NOT bypass or disable these gates in CI without explicit team approval.
- When adding a new dependency, verify it has no known CVEs before committing.
