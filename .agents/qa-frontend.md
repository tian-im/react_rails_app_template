# Frontend Testing (React/Vitest/Testing Library) Principles

## TDD Mandate

All frontend code must be developed test-first:
1. Write a failing test (RED) — one behavior per test
2. Verify it fails for the right reason
3. Write minimal production code to pass (GREEN)
4. Verify it passes
5. Refactor while keeping tests green

No exceptions without explicit user permission.

## File Structure

- Story files live in `__stories__/` subdirectory next to the component.
  - Example: `app/frontend/components/ui/Button.tsx` → `app/frontend/components/ui/__stories__/Button.stories.tsx`
- Test files live in `__tests__/` subdirectory next to the component.
  - Example: `app/frontend/components/ui/Button.tsx` → `app/frontend/components/ui/__tests__/Button.test.tsx`

## Test Setup

- Import test utilities from `vitest`: `describe`, `it`, `expect`, `vi`, `beforeEach`, `afterEach`
- Import render utilities from `@testing-library/react`: `render`, `screen`, `cleanup`
- `@testing-library/jest-dom/vitest` is loaded globally via `setupFiles` in vitest config
- Call `cleanup()` in `afterEach` for every test suite
  - **Why:** The project does **not** set `globals: true` in `vitest.config.ts`, so `@testing-library/react`'s auto-cleanup (which relies on a global `afterEach`) does not activate. Without explicit `afterEach(cleanup)`, rendered DOM accumulates between tests, causing false-positive query matches and cross-test pollution. See the [official Vitest setup docs](https://testing-library.com/docs/react-testing-library/setup#auto-cleanup-in-vitest).
  - Pattern:
    ```tsx
    import { afterEach } from 'vitest';
    import { cleanup } from '@testing-library/react';

    afterEach(() => { cleanup(); });
    ```

## Test Structure

- Wrap all tests in a top-level `describe("ComponentName", () => {})` block
- Test rendering with default props → `expect(el).toBeDefined()`
- Test each variant/state prop applies the correct CSS class → `expect(el.className).toContain("class")`
- Test `className` prop merges with computed classes
- Test `ref` forwarding with `React.createRef()` and `expect(ref.current).toBeInstanceOf(HTMLElement)`

## Component Usage Mandate

**Never use raw HTML form/link/table elements in JSX.** Every element that has a
corresponding daisyUI wrapper in `app/frontend/components/ui/` must use the wrapper
instead:

| Forbidden               | Use Instead           | Import                    |
| ----------------------- | --------------------- | ------------------------- |
| `<button>`                | `<Button>`              | `~/components/ui/Button`    |
| `<input>`                 | `<Input>`               | `~/components/ui/Input`     |
| `<textarea>`              | `<Textarea>`            | `~/components/ui/Textarea`  |
| `<select>`                | `<Select>`              | `~/components/ui/Select`    |
| `<a>`                     | `<Link>`                | `~/components/ui/Link`      |
| `<table>`                 | `<Table>`               | `~/components/ui/Table`     |
| `<fieldset>`              | `<Fieldset>`            | `~/components/ui/Fieldset`  |
| `<input type="checkbox">` | `<Checkbox>` / `<Toggle>` | `~/components/ui/Checkbox`  |
| `<input type="radio">`    | `<Radio>`               | `~/components/ui/Radio`     |
| `<input type="range">`    | `<Range>`               | `~/components/ui/Range`     |
| `<input type="file">`     | `<FileInput>`           | `~/components/ui/FileInput` |
| `<label>`                 | `<Label>`               | `~/components/ui/Label`     |
| `<kbd>`                   | `<Kbd>`                 | `~/components/ui/Kbd`       |

Check `app/frontend/components/ui/catalog.ts` before writing any JSX element
— if a wrapper exists, use it.

## daisyUI Doc Reference

When implementing or updating any `ui/` component, always fetch the official
daisyUI source doc to confirm the complete `classnames:` frontmatter:

```
https://raw.githubusercontent.com/saadeghi/daisyui/refs/heads/master/packages/docs/src/routes/(routes)/components/<kebab-case-name>/+page.md
```

Example: `button` → `.../components/button/+page.md`
Example: `hover-3d` → `.../components/hover-3d/+page.md`

**Check ALL variants.** The `classnames:` section is the authoritative source. Common
gaps found in audits:
- Missing `md` size variant (it's the default, easy to skip)
- Missing v5 additions (`menu-dropdown`, `menu-dropdown-toggle`,
  `menu-dropdown-show`, `list-col-wrap`, `list-col-grow`, etc.)
- Always include every size/color/style listed, even if it seems redundant

## Component Implementation Template

Every `ui/` component follows this exact pattern:

```tsx
import type { ComponentPropsWithoutRef } from 'react';
import cn from '../../lib/cn';

// 1. Type the variant unions
type FooColor = 'neutral' | 'primary' | ...;
type FooSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

// 2. Map them as Record objects (never template literals)
const colorMap: Record<FooColor, string> = { ... };
const sizeMap: Record<FooSize, string> = { ... };

// 3. Props: variant props + className + children + element props
type FooProps = { color?: FooColor; size?: FooSize; className?: string; children?: React.ReactNode }
  & ComponentPropsWithoutRef<'div'>;

// 4. Base class ALWAYS applied first in cn()
// 5. Variant classes via Record lookup
// 6. Modifier classes via boolean && pattern
// 7. className is always LAST in cn()
function Foo({ color, size, className, children, ...rest }: FooProps) {
  const classes = cn(
    'foo',                       // base class — always applied
    color && colorMap[color],    // variant — Record lookup
    size && sizeMap[size],       // variant — Record lookup
    className,                   // consumer className — ALWAYS last
  );
  return <div className={classes} {...rest}>{children}</div>;
}

// 8. Sub-components via dot notation
function FooBar({ className, children, ...rest }: ComponentPropsWithoutRef<'div'>) {
  return <div className={cn('foo-bar', className)} {...rest}>{children}</div>;
}
Foo.Bar = FooBar;

export default Foo;
```

**Rules enforced by this pattern:**
- No conditional base class (base is always applied)
- No template literals for class names (Tailwind v4 JIT requirement)
- Props never leak `any` types (use `Record<string, unknown>` for polymorphic cast)
- Sub-components always follow the same `className` + `children` + spread pattern

## Barrel Import Restriction

`ui/` components import from sibling files directly, **never** from the barrel:

```tsx
// Correct — direct import
import Label from './Label';

// Wrong — barrel import
import { Label } from '~/components/ui';
```

The barrel at `ui/index.ts` is for external consumers only. Using it inside `ui/`
creates circular import risk.

## Adding a New UI Component

When adding a component to `ui/`:

1. Fetch the official daisyUI doc (see daisyUI Doc Reference above) and confirm
   ALL `classnames:` variants
2. Create `Component.tsx` following the Component Implementation Template above
3. Add entry to `catalog.ts` with name (exact match to filename), description,
   importPath
4. Create `__tests__/Component.test.tsx` — test default render, each variant
   class, className merge, ref forwarding
5. Create `__stories__/Component.stories.tsx` — one story per meaningful variant
6. Run `docker compose exec web npx eslint app/frontend/components/ui/Component.tsx`
7. Run `docker compose exec web npx vitest run --coverage` and ensure 100% coverage
   holds

## Storybook Stories

- Import `Meta` and `StoryObj` from `@storybook/react`
- Title mirrors the component's folder path relative to `app/frontend/components/`:
  - `app/frontend/components/ui/Button.tsx` → `title: 'UI/Button'`
  - `app/frontend/components/HealthCheck.tsx` → `title: 'HealthCheck'`
  - Each directory level becomes a `/`-delimited namespace segment
- One named export per meaningful variant/state
- Use `argTypes` for props with `select` controls
- Default export is the `Meta` object

## Property-Based Testing

For pure functions and data transformations, write property-based tests using `fast-check`
alongside example-based tests:

```tsx
import fc from 'fast-check';

describe('formatCurrency', () => {
  it('never throws for any valid number input', () => {
    fc.assert(
      fc.property(fc.float(), (value) => {
        expect(() => formatCurrency(value)).not.toThrow();
      })
    );
  });
});
```

- Property tests describe invariants that hold for all valid inputs — not just the examples you can think of.
- AI-generated example tests cover known cases; property tests gate correctness across the entire input space.
- Apply to: validators, formatters, serializers, calculators, and any pure transformation function.
- DO NOT use property-based tests for components with side effects, DOM rendering, or async data fetching — use example-based tests for those.
- When AI generates a pure utility function, also ask it to generate property tests verifying the core invariants.
