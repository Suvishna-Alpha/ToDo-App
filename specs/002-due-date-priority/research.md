# Research: Due Dates and Priority Levels

**Branch**: `002-due-date-priority` | **Date**: 2026-04-03
**Phase**: 0 — Outline & Research

---

## Decision 1: Extending the Task Data Model

**Decision**: Add two optional fields to the existing Task object: `dueDate` (string,
`"YYYY-MM-DD"` format, or `null`) and `priority` (`"High"` | `"Medium"` | `"Low"` | `null`).

**Rationale**: The existing `loadTasks` / `saveTasks` pair already handles JSON round-trips.
Adding optional fields to the object is backward-compatible: tasks created before this
feature have neither field, and all new code treats a missing or null field as "unset".
No migration is needed.

**Alternatives considered**:

- *Separate localStorage keys for due dates and priorities* — avoids touching the task
  object but requires synchronising two arrays by ID on every operation. More complexity
  for no benefit.

---

## Decision 2: `createTask` Signature Extension

**Decision**: `createTask(name, dueDate = null, priority = null)` — two optional
parameters added at the end. Existing callers with one argument continue to work unchanged.

**Rationale**: Keeps the existing test coverage valid. Both new fields default to `null`,
which is consistent with "unset" semantics throughout the codebase.

---

## Decision 3: New `updateTask` Function (replaces `editTask` for extended edits)

**Decision**: Add `TaskStore.updateTask(tasks, id, changes)` where `changes` is a plain
object with any subset of `{ name, dueDate, priority }`. `editTask` is retained unchanged
so existing tests continue to pass.

**Rationale**: `editTask` only updates `name`. Rather than overloading its signature,
a generic `updateTask` cleanly handles all three mutable fields without breaking the
existing test suite. `app.js` will call `updateTask` from the edit-save handler going
forward; `editTask` remains available but is no longer called by `app.js` for full edits.

**Implementation**:
```js
updateTask(tasks, id, changes) {
  return tasks.map(t => t.id === id ? { ...t, ...changes } : t);
}
```

**Alternatives considered**:

- *Extend `editTask` with optional extra params* — breaks the single-responsibility
  of the existing function and requires updating its tests.

---

## Decision 4: `isOverdue` Function

**Decision**: `TaskStore.isOverdue(task, todayStr)` where `todayStr` is `"YYYY-MM-DD"`.
Returns `true` iff `task.dueDate` is a non-null string that is lexicographically less than
`todayStr`.

**Rationale**: ISO 8601 date strings (`"YYYY-MM-DD"`) sort correctly with plain string
comparison — no `Date` parsing needed. Accepting `todayStr` as a parameter makes the
function pure and trivially testable with any date.

**Implementation**:
```js
isOverdue(task, todayStr) {
  return typeof task.dueDate === 'string' && task.dueDate < todayStr;
}
```

`app.js` computes `todayStr` once at render time:
```js
const today = new Date().toISOString().slice(0, 10); // "2026-04-03"
```

**Alternatives considered**:

- *Compare `Date` objects* — requires parsing, timezone handling, and is harder to unit-test
  without mocking `Date`. String comparison is sufficient and simpler.

---

## Decision 5: Due Date Input Control

**Decision**: Native `<input type="date">` in both the add-form and edit mode.

**Rationale**: Built-in browser date pickers work on all target platforms with zero
dependencies. They return values in `"YYYY-MM-DD"` format natively, matching the storage
format exactly. No conversion needed.

**Behaviour**: The field is optional — leaving it blank results in `null` stored. The
stored value is the raw `input.value` string (empty string treated as `null`).

**Alternatives considered**:

- *Text input with manual format validation* — worse UX on mobile; requires format
  validation logic.
- *Third-party date-picker library* — introduces a dependency; violates YAGNI.

---

## Decision 6: Priority Input Control

**Decision**: Native `<select>` with four options: `""` (no priority), `"High"`,
`"Medium"`, `"Low"`. Empty string stored as `null`.

**Rationale**: A select is the simplest, most accessible control for a fixed set of
three options. No custom UI needed.

---

## Decision 7: Priority Colour Scheme

**Decision**: High = red (`#dc2626`), Medium = orange (`#d97706`), Low = blue (`#2563eb`).
Labels rendered as small `<span class="priority-high|medium|low">` badges.

**Rationale**: Red/orange/blue is a widely understood urgency scale that doesn't conflict
with the existing overdue red (which applies to the whole row, not a badge). The three
colours are perceptually distinct and pass WCAG contrast on white/light backgrounds.

---

## Decision 8: Overdue Highlighting Scope

**Decision**: Add class `overdue` to the `<li>` element. CSS applies a red left border
and a very light red background tint — not a full red fill, which would clash with the
priority label colours and reduce readability.

**Rationale**: A left border + tint is a standard "alert row" pattern. It communicates
urgency without obscuring the task name or making the priority label hard to read.

---

## All NEEDS CLARIFICATION resolved

No unresolved clarifications. All decisions above are final.
