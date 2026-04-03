# Contract: tasks.js Public API

**File**: `js/tasks.js`
**Exposed as**: global `TaskStore` object (loaded via `<script>` before `app.js`)

All functions are pure (no DOM side-effects). They receive and return plain values.
`app.js` is the only caller.

---

## `TaskStore.validateName(name)`

Checks whether a name string is acceptable.

| | |
|---|---|
| **Input** | `name` — any value (string expected) |
| **Returns** | `true` if `name.trim()` is non-empty; `false` otherwise |
| **Side-effects** | None |

---

## `TaskStore.createTask(name)`

Creates a new Task object. Caller MUST validate name first.

| | |
|---|---|
| **Input** | `name` — non-empty string (pre-validated) |
| **Returns** | Task object `{ id, name: name.trim(), completed: false, createdAt }` |
| **Side-effects** | None |

---

## `TaskStore.toggleTask(tasks, id)`

Flips the `completed` field of the task with the given id.

| | |
|---|---|
| **Input** | `tasks` — Task array; `id` — string UUID |
| **Returns** | New Task array (does not mutate input) |
| **Side-effects** | None |
| **If id not found** | Returns `tasks` unchanged |

---

## `TaskStore.deleteTask(tasks, id)`

Removes the task with the given id from the array.

| | |
|---|---|
| **Input** | `tasks` — Task array; `id` — string UUID |
| **Returns** | New Task array without the matched task |
| **Side-effects** | None |
| **If id not found** | Returns `tasks` unchanged |

---

## `TaskStore.editTask(tasks, id, newName)`

Updates the `name` of the task with the given id. Caller MUST validate newName first.

| | |
|---|---|
| **Input** | `tasks` — Task array; `id` — string UUID; `newName` — non-empty string (pre-validated) |
| **Returns** | New Task array with the matched task's name set to `newName.trim()` |
| **Side-effects** | None |
| **completed unchanged** | Yes — `completed` and `createdAt` are preserved |
| **If id not found** | Returns `tasks` unchanged |

---

## `TaskStore.loadTasks()`

Reads and deserialises the task array from `localStorage`.

| | |
|---|---|
| **Input** | None |
| **Returns** | Task array; `[]` if key absent or JSON invalid |
| **Side-effects** | Reads `localStorage["todo-app:tasks"]` |

---

## `TaskStore.saveTasks(tasks)`

Serialises and writes the task array to `localStorage`.

| | |
|---|---|
| **Input** | `tasks` — Task array |
| **Returns** | `undefined` |
| **Side-effects** | Writes `localStorage["todo-app:tasks"]` |
