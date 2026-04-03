# Data Model: Todo List App

**Branch**: `001-todo-list-app` | **Date**: 2026-04-02

---

## Entity: Task

The single entity in this application. Stored as plain JavaScript objects in an array
that is serialised to `localStorage`.

### Fields

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| `id` | string (UUID v4) | Unique identifier | Set on creation via `crypto.randomUUID()`; immutable |
| `name` | string | The task description text | Non-empty after trim; set on creation; mutable via edit |
| `completed` | boolean | Whether the task is done | Defaults to `false` on creation; toggled by complete/incomplete action |
| `createdAt` | string (ISO 8601) | Creation timestamp | Set once via `new Date().toISOString()`; used for display ordering |

### Example object

```json
{
  "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "name": "Buy groceries",
  "completed": false,
  "createdAt": "2026-04-02T10:30:00.000Z"
}
```

---

## Validation Rules

Derived from FR-001, FR-002, FR-009, FR-010.

| Rule | Applies to | Behaviour on violation |
|------|-----------|----------------------|
| Name must not be empty (`"".trim() === ""`) | Add (FR-002), Edit save (FR-010) | Reject operation; display inline message "Task name cannot be empty" |
| Name must not be whitespace-only | Add (FR-002), Edit save (FR-010) | Same as above |
| Name length has no enforced maximum | Add, Edit | Long names are visually truncated via CSS; full text shown on focus/hover |

---

## State Transitions

```
[Not yet created]
      │ createTask(name)           validateName passes
      ▼
  completed: false  ◄────────────────────────────────┐
      │                                               │
      │ toggleTask(id)                                │ toggleTask(id)
      ▼                                               │
  completed: true  ─────────────────────────────────►┘
      │
      │ deleteTask(id)   (either state)
      ▼
  [Removed from array]

  name field (either state):
      │ editTask(id, newName)   validateName passes
      ▼
  name updated; completed unchanged
```

---

## Persistence Schema

**Storage key**: `"todo-app:tasks"`

**Stored value**: JSON string of a Task array, e.g.:

```json
[
  {
    "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
    "name": "Buy groceries",
    "completed": false,
    "createdAt": "2026-04-02T10:30:00.000Z"
  },
  {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "name": "Read spec-kit docs",
    "completed": true,
    "createdAt": "2026-04-02T09:00:00.000Z"
  }
]
```

**Display order**: by `createdAt` ascending (oldest first). This is a stable, deterministic
order that does not change when tasks are toggled or edited.

**Corruption handling**: if `JSON.parse` throws or the result is not an array, `loadTasks()`
returns `[]` and the user starts with an empty list.
