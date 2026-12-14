---
name: design
description: Design database schemas and migrations that stay correct for every reader, including soft delete, versioned rows, audit tables, constraints and safe migrations with rollback. Use when adding or changing tables, columns, indexes or migrations, designing a data model, adding soft delete or history, or reviewing a schema change.
---

# db:design

## Migrations

- Additive first: new columns nullable or with a default, in their own migration. A destructive change (drop, rename, type change) is a separate step, said out loud, with a backup or a way back.
- Every migration states: destructive or not, backfill needed or not, and how to roll back. That text goes in the PR's Database changes section.
- Never run a reset or drop command against a database that is not a disposable test database.
- After pulling a schema change, regenerate the client (`prisma generate` or the project's equivalent) before building, and restart the dev server: hot reload keeps the old client. A build does not regenerate it for you.
- Read every generated migration before applying it. Generators propose `DROP INDEX` for indexes they cannot declare (HNSW, partial, expression indexes). Delete that line, and keep a test that checks the index still exists.

## Soft delete

- Columns: `deleted_at` and `deleted_by`, added in their own migration.
- One shared filter for active rows (`ACTIVE_<ENTITY>`), applied to every read. A new query without it is the bug: a paged list added later once missed it and showed deleted rows.
- The rule reaches every reader: lists, detail pages, relation lists both ways, pickers, other features that reference the entity, exports, search indexes and background sync jobs.
- A row that references the entity carries the entity's `deleted_at` in its response, so the UI can mark it instead of showing a deleted record as live.
- Decide and test delete blockers (has children) and restore blockers (unique key now taken, parent deleted).
- Unique keys: decide whether a deleted row still holds its key, and say so. A partial unique index over live rows only breaks `ON CONFLICT` and ORM `upsert` (Postgres 42P10): find the live row, then update or create. A lookup uses that index only when it also filters `deleted_at IS NULL`.

## Versioned rows (history)

- Never update a versioned row in place. An edit closes the current row (`valid_to = now`) and inserts the next version. `valid_to` is exclusive.
- An import only adds rows; it never deletes.
- All writes go through one service layer, so the versioning rule lives in one place.
- Validate date order (`valid_from` before `valid_to`) on the server.
- "Current" usually means `valid_to IS NULL`, so a future-dated version is live the moment it is approved. Decide whether that is right, and test it.
- Derived data keyed by a content hash (embeddings, caches) goes stale when a field outside the hash changes. Write down which fields feed the hash.

## Integrity

- Put rules the data must always hold in the database (not null, unique, foreign keys, checks), not only in code.
- Audit tables: revoke UPDATE and DELETE from the app role in a migration, and test that the app gets a permission error (Postgres 42501) when it tries.
- A purge or supersede must restore the true state without creating duplicates. Test it twice in a row.
- Fixed-size columns (vector width, code length): validate the size before writing, never store a wrong-sized value.

## Queries

- Write queries out in full, no shorthand that hides which fields are read.
- A relation that holds many records gets a plural or `List` name, so a reader knows it is unbounded.
- Paged queries have a max page size and a stable order (a unique tie-breaker), or pages repeat and skip rows.
- Escape `%`, `_` and `\` in user text before a LIKE or `contains` search. Array `has` matches exact case and whole entries only; say so where search uses it.
- Choices users pick from (types, categories, statuses that grow) are master data: a table with its own management page, not a hardcoded list.

## Adjacent

- `backend:code`: load it when writing the code for the schema, for where the shared filters and the single write path live.
- `qa:plan`: load it when the schema change is done, to turn these rules into acceptance checks.
- `pr:describe`: load it when writing the PR, for the Database changes section.
