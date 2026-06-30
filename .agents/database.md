# Database Principles

## Schema Design

### Table and Column Design

- Order columns in new tables by type size descending (largest fixed-size types first, variable-size types last) to minimize alignment padding.
- Use `text` data type instead of `string` for all string/text columns; always set a `limit:` or add a `CHECK` constraint.
- Use `bigint` (`:integer, limit: 8`) for primary keys and foreign key columns.
- Use `timestamps with time zone` for all timestamp columns.
- DO NOT use `serial`; use `bigserial` or `bigint` with auto-increment.

### Enums

- Use `SMALLINT` (`limit: 2`) for enum columns to save space.
- Define all enum values in the model; DO NOT scatter enum logic across the codebase.

### NOT NULL Constraints

- Add `NOT NULL` constraints to all columns that should never be `NULL`.
- For new tables, define `NOT NULL` directly in `create_table`.
- For `belongs_to` associations requiring presence, use `optional: false` instead of a separate `validates :field, presence: true`.

### Check Constraints

- Use `CHECK` constraints to enforce data integrity rules beyond `NOT NULL` (e.g., value ranges, format patterns).
- Name constraints explicitly using a consistent convention (e.g., `chk_<table>_<column>_<condition>`).

### Constraint Naming

- Follow consistent naming: `pk_<table>`, `fk_<table>_<column>`, `idx_<table>_on_<column>`, `chk_<table>_<column>`.
- Keep constraint names under PostgreSQL's 63-character limit.

### Anti-Patterns

- DO NOT use polymorphic associations (`source_type`/`source_id` pattern); use separate join tables for each type.
- DO NOT store serialized data (JSON, YAML, comma-separated values) in database columns; use separate columns or tables instead.
- DO NOT design new tables using Single Table Inheritance (STI); use separate tables with composition.
- DO NOT use `dependent: :destroy` or `dependent: :delete` on associations; let foreign keys with `ON DELETE CASCADE` handle cascading deletes at the database level.

---

## Indexes

- Add indexes for all columns used in `WHERE`, `ORDER BY`, `GROUP BY`, and `JOIN` clauses.
- DO NOT add an index without first checking if existing indexes can be reused or modified.
- When adding a compound index, remove any indexes that become redundant (e.g., adding `index(A, B, C)` makes `index(A, B)` and `index(A)` redundant).
- Use partial indexes (`WHERE` clause) when queries always filter on a known condition.
- DO NOT use hash indexes; use B-tree indexes.
- For unique indexes, use `nulls_not_distinct: true` when you need to enforce uniqueness including `NULL` values.

---

## Foreign Keys

- Add a foreign key whenever adding an association to a model or creating a table that references another table.
- Add an index on the foreign key column.
- Define an `ON DELETE` clause on every foreign key; use `CASCADE` in most cases, `NULLIFY` for soft-reference columns.
- Use `_id` suffix only for columns referencing another table.

---

## Migrations

### Safety

- Ensure every migration has a working `down` method (reversible via `change` or explicit `up`/`down`).
- When a data migration cannot be reversed, include a `down` method with a `# no-op` comment explaining why.
- DO NOT combine DDL (schema changes) and DML (data modifications) in a single migration.
- DO NOT acquire multiple table locks in the same migration without a parent-to-child ordering to avoid deadlocks.

### Foreign Key Operations

- Create at most one foreign key per migration when creating a table with multiple foreign keys to avoid locking more than one table at a time.
- Clean up orphaned rows **before** adding a foreign key to an existing table.

### Column Changes

- When changing a column default that application code may explicitly write, follow a two-step process: add the new default in one release, remove the old handling code in the next.
- DO NOT use `change_column` to add/remove constraints — it rewrites the entire column definition.

---

## Query Performance

### Guidelines

- Ensure queries execute under 100ms (both cold and warm cache).
- Check for N+1 query problems and minimize query count; use `.includes` or `.preload` for eager loading.
- Use `EXISTS` instead of `IN` subqueries wherever possible.
- Use subqueries instead of loading IDs into memory with `pluck` for use in another query.
- Explicitly qualify column names with table names in `SELECT` statements when using `JOIN`s to avoid ambiguous column errors.
- Prefer `ORDER BY id` over `ORDER BY created_at` unless accurate creation-date ordering is required.

### Pagination

- Include a tie-breaker unique column (e.g., `id`) in all `ORDER BY` clauses to ensure stable sort order.
- Ensure composite indexes match the exact column order of the `ORDER BY` clause.
- Prefer keyset pagination over offset pagination for large datasets.

### Batching

- Batch large write operations (INSERT/UPDATE/DELETE); DO NOT operate on unbounded datasets in a single query.
- Perform batching in background jobs, not in web requests.
- Use `ActiveRecord::Batches` (`find_each`, `find_in_batches`, `in_batches`) for iterating large tables.

### Transactions

- Keep transaction blocks as short as possible to minimize lock contention.
- DO NOT perform external network requests, file system operations, long CPU computation, or `sleep(n)` inside a transaction block.
- DO NOT issue database queries to a different database connection inside a transaction — those statements will not be rolled back.

### Large Tables

- Consider archiving, data retention policies, table partitioning, column optimization, or normalization for tables that grow rapidly.
- Use a `has_one` relationship to a new table instead of adding columns to an oversized main table when the new data applies to only a subset of rows.

## Automated Performance Enforcement

- All queries must execute under 100ms. Use `ActiveRecord::QueryRecorder` in specs to assert query counts.
- Enable `bullet` in development and test to detect N+1 queries automatically:
  ```ruby
  # Gemfile (development group)
  gem "bullet"
  ```
- AI-generated queries are subject to the same performance gates as human-written queries.
- When AI generates controller actions or service objects, also verify query performance with `bullet` and `ActiveRecord::QueryRecorder` specs.
- Use `rack-mini-profiler` in development to profile endpoint response times during review.
