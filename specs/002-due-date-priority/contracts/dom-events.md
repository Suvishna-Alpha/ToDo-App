# Contract: DOM Interaction (updated)

Changes from feature 001: add-form gains two new optional fields; view mode renders due
date, priority label, and overdue highlight; edit mode gains date input and priority
select.

---

## New element IDs in index.html

| ID | Element | Purpose |
|----|---------|---------|
| `#task-due-date` | `<input type="date">` | Optional due date for new task (inside `#add-form`) |
| `#task-priority` | `<select>` | Optional priority for new task (inside `#add-form`) |

Existing IDs (`#add-form`, `#task-input`, `#add-error`, `#task-list`) are unchanged.

---

## Updated: Add-task handler

On `#add-form` submit, in addition to existing behaviour:

1. Read `#task-due-date.value` — empty string → `null`; non-empty → pass as `dueDate`
2. Read `#task-priority.value` — empty string → `null`; non-empty → pass as `priority`
3. Call `TaskStore.createTask(name, dueDate, priority)` instead of `createTask(name)`
4. Reset both new inputs after successful submit

---

## Updated: View mode per task row

In addition to existing toggle/name/edit/delete elements, each row now renders:

| Element | When shown | Content |
|---------|-----------|---------|
| `<span class="due-date">` | Task has `dueDate` set | Formatted due date string |
| `<span class="priority-high|medium|low">` | Task has `priority` set | Priority level text |
| `.overdue` class on `<li>` | `TaskStore.isOverdue(task, today)` returns `true` | Triggers red highlight CSS |

---

## Updated: Edit mode per task row

In addition to existing name input/save/cancel/error elements, edit mode now renders:

| Element | Pre-filled with | On save |
|---------|----------------|---------|
| `<input type="date" class="edit-due-date">` | `task.dueDate \|\| ''` | Empty string → `null`; value → stored as `dueDate` |
| `<select class="edit-priority">` | `task.priority \|\| ''` | Empty string → `null`; value → stored as `priority` |

Save handler calls `TaskStore.updateTask(tasks, id, { name, dueDate, priority })` instead
of `editTask`.

---

## Render contract (updated)

After every mutation the DOM MUST reflect the current task array:

- `.overdue` applied to `<li>` iff `isOverdue(task, today)` — evaluated at render time
- Priority badge shown iff `task.priority` is non-null
- Due date shown iff `task.dueDate` is non-null
- Existing invariants (sort order, `.completed` class, edit-mode exclusivity) unchanged
