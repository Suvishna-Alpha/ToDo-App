# Contract: tasks.js Public API (updated)

**File**: `js/tasks.js`
**Exposed as**: global `TaskStore` object

Changes from feature 001: `createTask` signature extended; `updateTask` and `isOverdue`
added. All existing functions (`validateName`, `toggleTask`, `deleteTask`, `editTask`,
`loadTasks`, `saveTasks`) are unchanged.

---

## Changed: `TaskStore.createTask(name, dueDate, priority)`

| | |
|---|---|
| **Input** | `name` — non-empty string (pre-validated); `dueDate` — `"YYYY-MM-DD"` string or `null` (default `null`); `priority` — `"High"` \| `"Medium"` \| `"Low"` \| `null` (default `null`) |
| **Returns** | Task object `{ id, name: name.trim(), completed: false, createdAt, dueDate, priority }` |
| **Side-effects** | None |
| **Backward compat** | Callers passing only `name` continue to work; new fields default to `null` |

---

## New: `TaskStore.updateTask(tasks, id, changes)`

Applies a partial update to the task with the given id. Replaces `editTask` as the
canonical edit function when name, dueDate, or priority are being saved together.

| | |
|---|---|
| **Input** | `tasks` — Task array; `id` — string UUID; `changes` — plain object with any subset of `{ name, dueDate, priority }` (validated by caller before calling) |
| **Returns** | New Task array with the matched task shallowly merged with `changes` |
| **Side-effects** | None |
| **If id not found** | Returns `tasks` unchanged |
| **Immutability** | Does not mutate input array or task objects |

---

## New: `TaskStore.isOverdue(task, todayStr)`

Pure predicate — no side-effects, no DOM, no `Date` calls.

| | |
|---|---|
| **Input** | `task` — Task object; `todayStr` — current date as `"YYYY-MM-DD"` string |
| **Returns** | `true` if `task.dueDate` is a non-null string and `task.dueDate < todayStr`; `false` otherwise |
| **Side-effects** | None |
| **Tasks due today** | Returns `false` (`task.dueDate === todayStr` is not overdue) |
| **Tasks with no dueDate** | Returns `false` |

---

## Unchanged from feature 001

`validateName`, `toggleTask`, `deleteTask`, `editTask`, `loadTasks`, `saveTasks` —
signatures and behaviour are identical. Existing tests continue to pass without
modification.
