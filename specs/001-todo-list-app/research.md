# Research: Todo List App

**Branch**: `001-todo-list-app` | **Date**: 2026-04-02
**Phase**: 0 — Outline & Research

---

## Decision 1: No Framework (User Directive)

**Decision**: Plain HTML5, CSS3, JavaScript ES2020. No React, Vue, Svelte, or any UI
framework. No npm. No build step.

**Rationale**: Explicitly requested. The feature scope — four CRUD operations on a list
— is simple enough that a framework adds zero user-visible benefit while introducing
tooling complexity and dependency surface.

**Alternatives considered**: React, Vue 3, Svelte — all rejected per user directive.

---

## Decision 2: File Organisation

**Decision**: Flat structure at repository root: `index.html`, `css/style.css`,
`js/tasks.js`, `js/app.js`, `tests/index.html`, `tests/tasks.test.js`.

**Rationale**: Zero-config. Opening `index.html` in a browser runs the app. Opening
`tests/index.html` runs the test suite. No server required.

The split between `tasks.js` (pure logic) and `app.js` (DOM wiring) is the single
architecture seam justified by all four user stories sharing both layers. `tasks.js`
exposes its API via a global `TaskStore` object (loaded before `app.js` via plain
`<script>` tags) so it is testable without a DOM and without ES module CORS restrictions.

**Alternatives considered**:

- *Single `app.js`* — simpler but makes business logic untestable without a DOM.
- *ES Modules* — cleaner imports but blocked on `file://` in Chrome/Firefox due to CORS
  policy. Rejected to keep "open index.html directly" working.

---

## Decision 3: Testing Approach

**Decision**: QUnit 2.x loaded from CDN in `tests/index.html`. Unit tests in
`tests/tasks.test.js` cover all pure functions in `tasks.js`.

**Rationale**: QUnit requires no installation — one `<script>` tag. It is browser-native,
produces a visual pass/fail report, and is the simplest option consistent with the
no-build-step constraint. `tasks.js` is pure logic with no DOM dependency, so a browser
DOM runner (e.g. Playwright) is not needed for the unit tier.

**Test plan** (TDD — tests written and confirmed failing before each function is implemented):

| Function | Scenarios tested |
|----------|-----------------|
| `validateName(name)` | empty string, whitespace-only, valid name |
| `createTask(name)` | returns object with id, name, completed=false, createdAt |
| `toggleTask(tasks, id)` | flips completed; leaves others untouched |
| `deleteTask(tasks, id)` | removes task; leaves others untouched |
| `editTask(tasks, id, name)` | updates name; rejects blank; leaves completed and others untouched |
| `loadTasks()` | returns [] on missing key, returns [] on corrupt JSON, returns array on valid data |
| `saveTasks(tasks)` | serialises and stores; readable by loadTasks |

**Alternatives considered**:

- *Jest + Node* — requires npm; violates the no-build-step constraint.
- *Playwright* — E2E browser automation; disproportionate for this scope.

---

## Decision 4: localStorage Strategy

**Decision**: Storage key `"todo-app:tasks"`. Format: JSON array of Task objects.
`loadTasks()` wraps `JSON.parse` in `try/catch` and returns `[]` on any error.
`saveTasks(tasks)` calls `JSON.stringify` + `localStorage.setItem`.

`app.js` calls `saveTasks` after every mutation. On page load it calls `loadTasks()` once
and renders the result.

**Alternatives considered**: IndexedDB (async, disproportionate), sessionStorage (does not
survive tab close, violates FR-008), cookies (size-limited, no benefit).

---

## Decision 5: Unique Task IDs

**Decision**: `crypto.randomUUID()` — built-in to all modern browsers, no dependency.

**Rationale**: Stable IDs allow DOM elements (`data-id` attributes) to be correlated with
task objects regardless of list position, which changes on delete.

---

## Decision 6: Edit Mode UX

**Decision**: An Edit button per task replaces the name `<span>` with a pre-filled
`<input>`. Confirm via Enter or a Save button; cancel via Escape or a Cancel button.

**Rationale**: Inline replacement is the standard list-editing pattern. A real `<input>`
gives built-in keyboard handling, selection, and mobile keyboard support — unlike
`contenteditable` which has inconsistent cross-browser behaviour.

---

## Decision 7: Responsive Layout

**Decision**: Single-column flex layout. One CSS media query at 600px widens the input
for comfortable desktop use. No CSS framework. Touch targets ≥ 44px (WCAG 2.5.5).

---

## All NEEDS CLARIFICATION resolved

No unresolved clarifications remain.
