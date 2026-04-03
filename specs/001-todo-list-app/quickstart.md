# Quickstart: Todo List App

**Branch**: `001-todo-list-app`

No build step. No npm. Open a file in your browser and go.

---

## Run the app

1. Open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge).
2. That's it — the app runs directly from the file system.

---

## Run the tests

1. Open `tests/index.html` in any modern browser.
2. QUnit loads from CDN and runs all tests in `tests/tasks.test.js`.
3. A green bar means all tests pass. Red means at least one failed — click the test name
   for details.

> **TDD reminder (constitution Principle III)**: Before implementing any function in
> `js/tasks.js`, write its test in `tests/tasks.test.js`, open the test runner, and
> confirm the test is **red** (failing). Only then implement the function.

---

## File map

| File | What it does |
|------|-------------|
| `index.html` | App shell — HTML structure + links to CSS and JS |
| `css/style.css` | All styles; responsive at 600px breakpoint |
| `js/tasks.js` | Pure task logic exposed as `window.TaskStore` |
| `js/app.js` | DOM rendering + event listeners |
| `tests/index.html` | QUnit test runner (open in browser) |
| `tests/tasks.test.js` | Unit tests for all `TaskStore` functions |

---

## Validate a user story independently

Each story can be validated in isolation without the others being complete:

| Story | How to validate independently |
|-------|------------------------------|
| US1 — Add a Task | Open app, type a name, press Enter. Task appears. Try submitting blank — error appears. |
| US2 — Mark Complete | With a task present, click its toggle. Visual state changes. Toggle again — reverts. |
| US3 — Delete | With a task present, click Delete. Task disappears. Refresh — still gone. |
| US4 — Edit | With a task present, click Edit. Name field is pre-filled. Change it, save. Refresh — new name persists. Press Escape — original name restored. |

---

## localStorage

Tasks are saved to `localStorage["todo-app:tasks"]` automatically after every action.
To inspect or clear:

```js
// In browser DevTools console:
JSON.parse(localStorage.getItem("todo-app:tasks"))  // view tasks
localStorage.removeItem("todo-app:tasks")           // clear all tasks
```
