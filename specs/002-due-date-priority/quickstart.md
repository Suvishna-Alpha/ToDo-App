# Quickstart: Due Dates and Priority Levels

**Branch**: `002-due-date-priority`

No build step. Open `index.html` directly in a browser.

---

## Run the app

Open `index.html` in any modern browser. The existing task list is preserved.

---

## Run the tests

Open `tests/index.html` in any modern browser. All previous tests plus new ones for
`createTask` (extended), `updateTask`, and `isOverdue` should be green.

> **TDD reminder**: Write new tests first, confirm RED, then implement.

---

## Validate each user story independently

### US1 — Set a Due Date

1. Open `index.html`. In the add-task form, type a task name, pick a date from the date
   picker, and submit → task appears in the list with the date shown.
2. Submit a task with no date → task appears with no date shown.
3. Click Edit on a task → date input appears pre-filled with existing date (or empty).
   Change the date and save → updated date shown.
4. Edit a task and clear the date → no date shown after save.
5. Refresh the page → all due dates are still present.

### US2 — Overdue Highlighting

1. Edit a task and set its due date to **yesterday** (or earlier) → after saving, the
   task row has a red left border / tint.
2. Edit a task and set its due date to **today** → no red highlight.
3. Edit a task and set its due date to **tomorrow** → no red highlight.
4. Edit an overdue task and set the date to a future date → red highlight disappears.
5. Refresh the page → overdue tasks are still highlighted.

### US3 — Priority Label

1. Create a task with High priority → a red "High" badge appears on the task.
2. Create a task with Medium priority → an orange "Medium" badge appears.
3. Create a task with Low priority → a blue "Low" badge appears.
4. Create a task with no priority → no badge shown.
5. Click Edit on a task, change priority → badge updates after save.
6. Edit a task and clear priority → no badge after save.
7. Refresh → priority badges are still correct.

---

## Verify combined display

Create a task that is overdue AND has High priority → both the red row highlight AND the
red "High" badge are visible simultaneously without visual conflict.

---

## localStorage

```js
// Inspect in DevTools console:
JSON.parse(localStorage.getItem("todo-app:tasks"))
// Each task now includes dueDate and priority fields
```
