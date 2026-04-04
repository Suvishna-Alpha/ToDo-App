# Data Model: Due Dates and Priority Levels

**Branch**: `002-due-date-priority` | **Date**: 2026-04-03

---

## Entity: Task (extended)

Extends the Task entity from feature 001. The two new fields are optional on all existing
and new tasks.

### Fields (complete, including feature 001 fields)

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| `id` | string (UUID v4) | Unique identifier | Immutable; set on creation |
| `name` | string | Task description | Non-empty after trim; mutable |
| `completed` | boolean | Completion status | Defaults to `false`; toggled |
| `createdAt` | string (ISO 8601 datetime) | Creation timestamp | Immutable; used for display order |
| `dueDate` | string \| null | Optional due date | `"YYYY-MM-DD"` format, or `null` if unset; mutable |
| `priority` | `"High"` \| `"Medium"` \| `"Low"` \| null | Optional urgency level | One of three fixed values, or `null` if unset; mutable |

### Example objects

Task with both new fields set:
```json
{
  "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "name": "Submit tax return",
  "completed": false,
  "createdAt": "2026-04-03T09:00:00.000Z",
  "dueDate": "2026-04-30",
  "priority": "High"
}
```

Task with neither field (backward-compatible with feature 001 tasks):
```json
{
  "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "name": "Buy groceries",
  "completed": false,
  "createdAt": "2026-04-03T10:00:00.000Z",
  "dueDate": null,
  "priority": null
}
```

---

## Validation Rules

| Rule | Applies to | Behaviour on violation |
|------|-----------|----------------------|
| `dueDate` must be `"YYYY-MM-DD"` or null | Save on create/edit | Empty string from input coerced to `null`; invalid formats not possible via native date input |
| `priority` must be `"High"`, `"Medium"`, `"Low"`, or null | Save on create/edit | Empty string from select coerced to `null` |
| `name` validation unchanged | Create / edit save | Same as feature 001 |

---

## Overdue Logic

A task is considered overdue when ALL of the following are true:

1. `task.dueDate` is a non-null string
2. `task.dueDate < todayStr` (ISO date string lexicographic comparison)

Where `todayStr` is the current local date in `"YYYY-MM-DD"` format, computed once at
render time via `new Date().toISOString().slice(0, 10)`.

Tasks due exactly today (`task.dueDate === todayStr`) are **not** overdue.

---

## Persistence Schema

**Storage key**: `"todo-app:tasks"` (unchanged)

**Schema change**: Additive only. New tasks include `dueDate` and `priority`. Existing
tasks without these fields are read back as objects without those properties; all code
treats `undefined` and `null` identically as "unset".

**Backward compatibility**: `loadTasks` requires no change — existing data loads without
error; missing fields are treated as unset by all rendering and logic code.
