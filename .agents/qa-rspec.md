# RSpec (Backend Testing) Principles

## TDD Mandate

All backend code must be developed test-first:
1. Write a failing spec (RED) — one behavior per example
2. Verify it fails for the right reason
3. Write minimal production code to pass (GREEN)
4. Verify it passes
5. Refactor while keeping specs green

No exceptions without explicit user permission.

## Checklist

### General RSpec Guidelines

- Use a single, top-level `RSpec.describe ClassName` block.
- Use `.method` to describe class methods and `#method` to describe instance methods.
- Use `context` to test branching logic.
- Prefer table-based tests over multiple `context` blocks that differ only in `let` values.
- Follow the Four-Phase Test pattern, using newlines to separate phases.
- DO NOT assert against the absolute value of a sequence-generated factory attribute; set the attribute explicitly.
- DO NOT use `expect_any_instance_of` or `allow_any_instance_of` in RSpec.
- DO NOT supply the `:each` argument to hooks — it's the default.
- Prefer `before`/`after` hooks scoped to `:context` over `:all`.
- Use `:aggregate_failures` when there is more than one expectation in a test.
- Use `specify` rather than `it do` for empty test description blocks that are self-explanatory.
- Use `non_existing_record_id`/`non_existing_record_iid`/`non_existing_record_access_level` when you need an ID/IID/access level that doesn't actually exist.

### `subject` and `let` Variables

- Prefer table-based/parameterized tests instead of repeating `let` definitions across contexts.
- Prefer `let!` over instance variables, `let` over `let!`, and local variables over `let`.
- Use `let` to reduce duplication throughout an entire spec file.
- DO NOT use `let` to define variables used by a single test — define them as local variables inside the `it` block.
- DO NOT define a `let` variable inside the top-level `describe` block that's only used in a more deeply-nested `context` or `describe` block.
- DO NOT override the definition of one `let` variable with another.
- DO NOT define a `let` variable that's only used by the definition of another — use a helper method instead.
- Use `let!` only when strict evaluation with defined order is required.
- DO NOT reference `subject` directly in examples — use a named subject `subject(:name)` or a `let` variable instead.

### Table-Based / Parameterized Tests

- Include `using RSpec::Parameterized::TableSyntax` when using table syntax.
- DO NOT use procs, stateful objects, or FactoryBot-created objects directly in `where` blocks — use `ref(:symbol)` instead.

### Factory Usage and Test Performance

- Prefer `build_stubbed` or `build` over `create` when database persistence is not required.
- Prefer `instance_double` and `spy` over `FactoryBot.build(...)` for pure isolation.
- DO NOT use stubs inside factories; use RSpec mocks in the spec instead.
- Use `build`/`create` callbacks sparingly and prefer traits to clean up factory definitions.

### Test Slowness

- DO NOT add the `:js` metadata to a feature spec unless the test requires JavaScript reactivity in the browser.
- Use negative Capybara matchers (e.g., `have_no_link`) rather than negating positive matchers (`expect(page.has_link?(...)).to be(false)`).
- Confirm the page is loaded with a positive matcher before checking for element absence to avoid false positives.
- Mock external processes (shell-outs, Git commands, network calls) in feature and integration specs.
- Prefer `build_stubbed` or `build` in shared examples — DO NOT use `create` unless the contract explicitly requires database state.

### Feature/System Tests

- Create only the necessary records in the database.
- Test a happy path and one less-happy path — test all other paths with unit or integration tests.
- Test what's displayed on the page, not the internals of ActiveRecord models.
- Query by element text label rather than by ID, class name, or `data-testid` in UI tests.
- Use semantic Capybara actions (`click_button`, `click_link`, `fill_in`, `select`, `check`, `choose`, `attach_file`).

### Time-Sensitive Tests

- Use `ActiveSupport::Testing::TimeHelpers` (`travel_to`, `freeze_time`) for any test that exercises time-sensitive behavior.
- Reload objects created before time-frozen examples to get timestamps with correct database precision.

### Query Performance Tests

- Use `ActiveRecord::QueryRecorder` to assert that N+1 problems do not exist and that query counts do not increase unnoticed.

### Shared Contexts and Shared Examples

- Place shared examples used only within one bounded context in that context's directory structure.
- Place shared examples used across multiple bounded contexts under `spec/support/shared_*`.
- DO NOT move shared examples to `spec/support/shared_*` unless they are actually shared across different contexts.
- Profile and optimize slow shared examples before extracting them — a shared example included across 10 spec files multiplies its cost tenfold.

### Helpers

- Place helpers shared across spec files under `spec/support/helpers/`.
- Follow Rails naming/namespacing convention where `spec/support/helpers/` is the root.
- DO NOT modify RSpec configuration inside helper modules — include helpers explicitly in specific specs or via `RSpec.configure` in support files.

### Factories

- Place factory definitions in `spec/factories/`, named using the pluralization of their corresponding model.
- Define only one top-level factory per file.
- Use traits to clean up factory definitions and usages.
- DO NOT define attributes in a factory that are not required for the record to pass validation.
- DO NOT supply attributes when instantiating from a factory that are not required by the test.
- Use implicit, explicit, or inline associations instead of `create`/`build` in callbacks for association setup.
- DO NOT use `skip_callback` in factories.

### Matchers

- Use named HTTP status symbols (`:ok`, `:no_content`) over numeric codes.
- Use `be_like_time` or `be_within` when comparing timestamps from the database to Ruby `Time` objects.
- Use `match_schema` / `match_response_schema` to validate JSON responses against a schema.

### Property-Based Testing

For pure functions and data transformations, write property-based tests alongside example-based tests:

- Use `RSpec::PropertyTesting` or manual `Array.new(100)` loops with randomized inputs for Ruby.
- Property tests describe invariants that must hold for all valid inputs — not just the examples you can think of.
- AI-generated example tests cover the known cases; property tests gate correctness across the entire input space.
- Apply to: validators, serializers, calculators, formatters, query builders, and any pure transformation pipeline.
- DO NOT use property-based tests where side effects, database state, or external services are involved — keep them pure.
- When AI generates implementation code, also ask it to generate property tests that verify the core invariants of the generated logic.
