# Observability Principles

## Mandate

Every new controller action, service object, job, and background worker must produce
structured observability output. AI generates the observability instrumentation
alongside the implementation code — they are not separate tasks.

## Structured Logging

- Use `Rails.logger` with tagged logging (`ActiveSupport::TaggedLogging`) for all
  request-scoped log entries.
- Log at appropriate levels:
  - `debug` — internal state useful during development
  - `info` — request lifecycle events (start, complete, redirect)
  - `warn` — handled errors, deprecations, degraded behavior
  - `error` — unhandled exceptions, data inconsistencies
- Include a correlation ID (`request_id`) in every log entry so log lines can be
  traced across services.
- DO NOT log personal data, credentials, tokens, or raw user input (see security.md).

## Error Tracking

- All unhandled exceptions must be captured by an error tracking service (e.g., Sentry).
- Wrap external service calls (HTTP, background jobs) with error context:
  - Include the service name, operation, and relevant identifiers.
  - Set error severity based on impact: `warning` for retryable, `error` for user-facing,
    `fatal` for data loss.
- DO NOT swallow exceptions silently; always log or report them.

## Metrics and Tracing

- Instrument key operations with timing metrics:
  - Controller actions (response time)
  - Database queries exceeding 100ms
  - External HTTP calls
  - Background job duration
- Use OpenTelemetry or equivalent for distributed tracing across service boundaries.

## Health Checks

- Every service must expose a health endpoint that verifies:
  - Database connectivity
  - Cache/memory store connectivity
  - Any critical external service availability
- The Rails health check at `/up` is already configured; extend it as new dependencies
  are added.

## Observability as Runtime Tests

Observability is the test suite for edge cases you didn't think to write tests for:

- Dashboard every AI-generated module in production — if any signal degrades, investigate.
- Use canary deployments for AI-generated code and monitor observability signals before
  rolling out fully.
- Observability data feeds back into development: patterns of production errors guide
  test case creation.
