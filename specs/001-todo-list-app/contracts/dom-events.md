# Contract: DOM Interaction (app.js)

`app.js` owns all DOM wiring. This document defines the stable interface between the
HTML structure and the JavaScript event handlers. It is the contract that
implementation MUST honour.

---

## Data Attributes

Every task row in the rendered list carries a `data-id` attribute set to the task's UUID.
This is the mechanism by which event handlers identify which task to operate on.

```html
<li data-id="f47ac10b-58cc-4372-a567-0e02b2c3d479">...</li>
```

---

## User Actions → Handlers

| User action | Trigger element | Handler responsibility |
|-------------|----------------|----------------------|
| Submit new task | `#add-form` submit event | Read `#task-input`, call `validateName`; on pass call `createTask`, prepend to list, `saveTasks`, clear input; on fail show `#add-error` message |
| Toggle complete | Checkbox or toggle button inside task `<li>` | Read `data-id` from `<li>`, call `toggleTask`, `saveTasks`, re-render row |
| Delete task | Delete button inside task `<li>` | Read `data-id` from `<li>`, call `deleteTask`, `saveTasks`, remove `<li>` from DOM |
| Activate edit | Edit button inside task `<li>` | Replace name `<span>` with pre-filled `<input>`; show Save + Cancel buttons; hide Edit button |
| Save edit (Enter / Save button) | Keydown Enter on edit input OR Save button click | Read value, call `validateName`; on pass call `editTask`, `saveTasks`, restore `<span>` with new name; on fail show inline error |
| Cancel edit (Escape / Cancel button) | Keydown Escape on edit input OR Cancel button click | Restore original `<span>` with unchanged name; hide edit input and error |

---

## Element IDs (stable interface)

| ID | Element | Purpose |
|----|---------|---------|
| `#add-form` | `<form>` | Wraps task input + submit button |
| `#task-input` | `<input type="text">` | New task name entry |
| `#add-error` | `<span>` | Validation error for add action (hidden by default) |
| `#task-list` | `<ul>` | Container for all task `<li>` rows |

---

## Render Contract

After every mutation (add, toggle, delete, edit) the task list in the DOM MUST reflect
the current in-memory task array exactly:

- Tasks ordered by `createdAt` ascending.
- Completed tasks carry CSS class `completed` on their `<li>`.
- Edit mode is active for at most one task at a time.
