# Backend Ruby/Rails Principles

## Checklist

### Ruby Style

- Order methods by level of abstraction (high-level orchestrator methods before helpers) within each visibility section.
- DO NOT nest beyond two levels of method calls in the stepdown pattern; refactor into separate classes if needed.
- Use `attr_reader` for public attributes only when accessed outside the class.
- Separate code with newlines only to group related logic; add a newline before blocks. Exception: do not add a newline when a code block starts or ends right inside another code block.
- Use `for_` prefix for scopes filtering by `belongs_to` associations (e.g., `scope :for_project`).
- Use `with_` prefix for scopes using `joins`, `includes`, or filtering by `has_one`/`has_many`/boolean conditions.
- Use `including_` prefix for scopes that eager-load associations via `includes` without changing the result set.
- Use `order_by_` prefix for scopes that apply `order`.
- Freeze constants (`CONSTANT = 'value'.freeze`).
- DO NOT call application logic (DB queries, service calls, I18n helpers) when defining class-level constants; use a method instead so the logic runs at call time.
- Prefer `excluding` over hand-written `where.not(id: record)` when excluding specific records already loaded in memory.

### ActiveRecord / Rails

- DO NOT add new lifecycle logic via ActiveRecord callbacks; put it in a service class instead. Exception: callbacks are acceptable for cache counter increments or data normalization on the current model only.
- DO NOT override `has_many through:` or `has_one through:` associations; overriding changes `destroy()` behavior.
- DO NOT open database connections or issue queries from Rails initializers; tasks like `db:drop` and `db:test:prepare` will fail if an active session is held.
- DO NOT issue database queries in routes.

### Internationalization (i18n)

- Wrap all user-visible strings with `_()`, `s_()`, or `n_()` helpers; use `t()` for view-level translations.
- DO NOT translate strings at class or module load time (e.g., in constants or memoized class methods); keep translations dynamic.
- DO NOT split sentences across multiple translation calls; externalize the full sentence with interpolation placeholders.
- DO NOT include HTML in translation strings; use named placeholders and `html_safe`-aware helpers.
- Pass only string literals to translation helpers; DO NOT pass variables, function calls, or interpolated strings.
- Use `%{named}` placeholders rather than positional `%d` in strings; use `n_()` with `%{count}` for counted strings.
- Add errors to `:base` with a complete sentence rather than to a specific attribute when the message is a full sentence, to avoid Rails prepending the humanized attribute name.
- In RSpec, use the same externalizing helper in expectations (e.g., `have_content( _('...'))`); DO NOT hard-code translated strings.

### Code Comments

- Focus comments on the "why" (rationale, constraints, edge cases), not the "what" or "how".
- Add a link to a tracking issue in any comment describing a follow-up action or technical debt.
- Use YARD syntax (`@param`, `@return`) when documenting method arguments or return values.
- Annotate methods whose return value should not be used with `@return [void]` and explicitly `return nil` at the end.

### Gotchas

- DO NOT `rescue Exception`; rescue specific exception classes.
- DO NOT use `expect_any_instance_of` or `allow_any_instance_of` in RSpec; use `expect_next_instance_of`, `allow_next_instance_of`, or named doubles.
- When a method takes keyword arguments, use `f(k: v)` or `f(**{k: v})`; DO NOT use `f({k: v})` — it is only valid if `f` takes a positional `Hash`.
- In RSpec `with` matchers, pass an explicit `Hash` literal `{ a: 42 }` (with braces) when the method under test takes a positional options hash, not keyword arguments, to avoid matcher failures.
