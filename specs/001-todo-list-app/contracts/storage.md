# Contract: localStorage Schema

**Storage key**: `"todo-app:tasks"`
**Written by**: `TaskStore.saveTasks(tasks)` in `js/tasks.js`
**Read by**: `TaskStore.loadTasks()` in `js/tasks.js`

---

## Format

JSON string representing an array of Task objects.

```
localStorage["todo-app:tasks"] = JSON.stringify(Task[])
```

## Task object schema

```
{
  id:        string   — UUID v4, e.g. "f47ac10b-58cc-4372-a567-0e02b2c3d479"
  name:      string   — trimmed, non-empty task description
  completed: boolean  — false = incomplete, true = complete
  createdAt: string   — ISO 8601 datetime, e.g. "2026-04-02T10:30:00.000Z"
}
```

## Invariants

- The stored value is always a valid JSON array (never a single object or null).
- `id` values are unique across all tasks in the array.
- `name` values are always trimmed and non-empty strings.
- `completed` is always a boolean (never null or undefined).
- `createdAt` is always a valid ISO 8601 string.

## Error handling

If the stored value is absent, malformed, or not an array, `loadTasks()` returns `[]`
and the corrupted value is left in storage untouched (it will be overwritten on the next
`saveTasks` call).
