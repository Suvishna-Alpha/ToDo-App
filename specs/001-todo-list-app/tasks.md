---

description: "Task list for Todo List App feature implementation"
---

# Tasks: Todo List App

**Input**: Design documents from `specs/001-todo-list-app/`
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/ ✅

**Tests**: Included — constitution Principle III requires TDD (tests written and confirmed
failing before each implementation step).

**Organization**: Tasks are grouped by user story to enable independent implementation and
testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1–US4)
- Exact file paths included in every task

## Path Conventions

```
index.html          # App shell
css/style.css       # All styles
js/tasks.js         # Pure logic (TaskStore global)
js/app.js           # DOM wiring
tests/index.html    # QUnit test runner
tests/tasks.test.js # Unit tests for tasks.js
```

---

## Phase 1: Setup

**Purpose**: Create the project skeleton — directory structure, app shell, and test runner.
No logic yet.

- [x] T001 Create project directory structure: `css/`, `js/`, `tests/` folders at repository root
- [x] T002 [P] Create `index.html` app shell with `<head>` linking to `css/style.css`, two `<script>` tags (js/tasks.js then js/app.js), and the four required elements: `<form id="add-form">` with `<input id="task-input">`, `<span id="add-error">`, and `<ul id="task-list">`
- [x] T003 [P] Create `tests/index.html` QUnit test runner: load QUnit CSS and JS from CDN, load `tasks.test.js`, include QUnit `<div id="qunit">` and `<div id="qunit-fixture">` markup

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Write all unit tests (RED) and create the `TaskStore` skeleton. No story work
can begin until T004 is confirmed failing and T005 exists.

**⚠️ CRITICAL**: Open `tests/index.html` after T004 and confirm every test is RED before
proceeding to any user story phase.

- [x] T004 Write all failing QUnit tests in `tests/tasks.test.js` covering: `validateName` (empty, whitespace, valid), `createTask` (correct shape, completed=false), `toggleTask` (flips target, leaves others), `deleteTask` (removes target, leaves others), `editTask` (updates name, preserves completed, leaves others), `loadTasks` (missing key → [], corrupt JSON → [], valid data → array), `saveTasks` + `loadTasks` round-trip — confirm ALL tests are RED in `tests/index.html`
- [x] T005 Create `js/tasks.js` with `window.TaskStore = {}` and empty stub functions for all 7 methods: `validateName`, `createTask`, `toggleTask`, `deleteTask`, `editTask`, `loadTasks`, `saveTasks` (stubs return `undefined` or `[]` — tests remain RED)

**Checkpoint**: Foundation ready — `tests/index.html` shows all tests RED, stubs exist. User story implementation can now begin.

---

## Phase 3: User Story 1 — Add a Task (Priority: P1) 🎯 MVP

**Goal**: User can type a task name, submit, see it in the list, and find it still there after a page refresh. Blank/whitespace names are rejected with an error message.

**Independent Test**: Open `index.html`, type "Buy milk", press Enter → task appears in list. Refresh page → task still there. Submit empty input → `#add-error` message appears, no task added.

### Implementation for User Story 1

- [x] T006 [US1] Implement `TaskStore.validateName`, `TaskStore.createTask`, `TaskStore.loadTasks`, `TaskStore.saveTasks` in `js/tasks.js` — open `tests/index.html` and confirm their 8 tests go GREEN (others remain RED)
- [x] T007 [US1] Implement `renderTaskList(tasks)` in `js/app.js`: generates `<li data-id="...">` elements sorted by `createdAt` ascending, each containing a name `<span>` and placeholder buttons; appends to `#task-list`; call once on page load with `TaskStore.loadTasks()`
- [x] T008 [US1] Implement `#add-form` submit handler in `js/app.js`: prevent default, read `#task-input` value, call `TaskStore.validateName`; on fail show `#add-error` message; on pass call `TaskStore.createTask`, prepend new `<li>` to `#task-list`, call `TaskStore.saveTasks`, clear `#task-input`, hide `#add-error`
- [x] T009 [P] [US1] Style add-task form and task list baseline in `css/style.css`: page max-width centred, `#add-form` flex row, `#task-input` flex-grow, button min-height 44px (touch target), `#task-list` unstyled list, `#add-error` hidden by default (shown via `.visible` class), responsive media query at 600px widens form

**Checkpoint**: User Story 1 independently functional — add tasks, see list, refresh to confirm persistence, blank rejection works.

---

## Phase 4: User Story 2 — Mark a Task Complete (Priority: P2)

**Goal**: User can toggle any task's completion state. Visual distinction is clear. State persists across reload.

**Independent Test**: With one task in the list, click its toggle control → task shows completed styling (strikethrough/dimmed). Click again → reverts to incomplete. Refresh → toggled state persists.

### Implementation for User Story 2

- [x] T010 [US2] Implement `TaskStore.toggleTask` in `js/tasks.js` — confirm its 2 tests go GREEN in `tests/index.html`
- [x] T011 [US2] Add toggle-complete control (checkbox or button) to each task row in `js/app.js` `renderTaskList`: on click read `data-id` from parent `<li>`, call `TaskStore.toggleTask`, `TaskStore.saveTasks`, toggle `.completed` class on `<li>`
- [x] T012 [P] [US2] Add `.completed` style rule to `css/style.css`: apply `text-decoration: line-through` and `opacity: 0.5` to the name `<span>` inside `li.completed`; ensure `<li>` is initialised with `.completed` class when rendered from a completed task

**Checkpoint**: User Stories 1 and 2 both independently functional.

---

## Phase 5: User Story 3 — Delete a Task (Priority: P3)

**Goal**: User can permanently remove any task. Other tasks are unaffected. Deletion persists across reload.

**Independent Test**: With two tasks, click Delete on one → only that task disappears. Refresh → remaining task still present, deleted task gone.

### Implementation for User Story 3

- [x] T013 [US3] Implement `TaskStore.deleteTask` in `js/tasks.js` — confirm its 2 tests go GREEN in `tests/index.html`
- [x] T014 [US3] Add Delete button to each task row in `js/app.js` `renderTaskList`: on click read `data-id` from parent `<li>`, call `TaskStore.deleteTask`, `TaskStore.saveTasks`, remove the `<li>` from the DOM

**Checkpoint**: User Stories 1, 2, and 3 all independently functional.

---

## Phase 6: User Story 4 — Edit a Task (Priority: P4)

**Goal**: User can rename any task in place. Edit mode shows current name pre-filled. Blank saves are rejected. Cancel restores the original name. Completion status is unaffected.

**Independent Test**: With one task, click Edit → inline `<input>` appears pre-filled with current name. Change text, press Enter → task shows new name. Click Edit again, press Escape → original name restored. Refresh → saved name persists.

### Implementation for User Story 4

- [x] T015 [US4] Implement `TaskStore.editTask` in `js/tasks.js` — confirm its 3 tests go GREEN in `tests/index.html`; confirm ALL 21 tests now GREEN
- [x] T016 [US4] Add Edit button to each task row in `js/app.js` `renderTaskList`: on click hide name `<span>` and Edit/Delete buttons, show pre-filled `<input>` with current name value, show Save and Cancel buttons
- [x] T017 [US4] Implement Save edit handler in `js/app.js`: triggered by Enter keydown on edit `<input>` or Save button click; call `TaskStore.validateName`; on pass call `TaskStore.editTask`, `TaskStore.saveTasks`, restore name `<span>` with new name, hide edit controls, show Edit/Delete buttons; on fail show inline validation message
- [x] T018 [US4] Implement Cancel edit handler in `js/app.js`: triggered by Escape keydown on edit `<input>` or Cancel button click; restore original name `<span>` without changes, hide edit controls, show Edit/Delete buttons, clear any inline error

**Checkpoint**: All four user stories independently functional. All 21 QUnit tests GREEN.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, responsive validation, and final sign-off.

- [x] T019 [P] Accessibility pass: add `aria-label` to all icon-only or unlabelled buttons in `index.html` and `js/app.js`; add `aria-live="polite"` to `#add-error` span so screen readers announce validation errors
- [x] T020 [P] Validate responsive layout at 320px: open `index.html` in browser DevTools at 320px viewport width; fix any horizontal overflow or overlapping controls in `css/style.css`
- [x] T021 Run quickstart.md validation: open `index.html` and complete each story's independent test manually; open `tests/index.html` and confirm all 16 tests are GREEN; confirm tasks survive a page refresh

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately; T002 and T003 are parallel
- **Foundational (Phase 2)**: Depends on Phase 1 — BLOCKS all user story phases; T004 must be RED before T005
- **User Stories (Phases 3–6)**: All depend on Foundational completion; must proceed P1→P2→P3→P4 (each story builds DOM interaction on shared `app.js`)
- **Polish (Phase 7)**: Depends on all user stories complete; T019 and T020 are parallel

### User Story Dependencies

- **US1 (P1)**: No dependencies on other stories — implement first
- **US2 (P2)**: Requires US1 `renderTaskList` function to exist (adds controls to rows)
- **US3 (P3)**: Requires US1 `renderTaskList` function to exist (adds Delete button to rows)
- **US4 (P4)**: Requires US1 `renderTaskList` function to exist (adds Edit button to rows)

### Within Each User Story

- `tasks.js` function tests go GREEN **before** `app.js` DOM wiring
- Core DOM wiring complete before any styling for that story
- Story complete and checkpoint validated before moving to next priority

### Parallel Opportunities

- T002 and T003 (Setup) — different files
- T009, T012 — CSS-only, no JS dependency within their story
- T019 and T020 (Polish) — different concerns, different files

---

## Parallel Example: User Story 1

```
# After T006 is complete (tasks.js functions GREEN):
Task A: T007 — Implement renderTaskList in js/app.js
Task B: (wait — T008 depends on T007)

# After T007 is complete:
Task A: T008 — Add #add-form submit handler in js/app.js
Task B: T009 — Style form and list in css/style.css  ← parallel with T008
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational — confirm tests RED
3. Complete Phase 3: User Story 1 (T006–T009)
4. **STOP and VALIDATE**: type tasks, refresh page, test blank rejection
5. Demo / share if ready

### Incremental Delivery

1. Setup + Foundational → skeleton + failing tests
2. US1 → add tasks + persistence → **MVP demo**
3. US2 → toggle complete → **demo**
4. US3 → delete → **demo**
5. US4 → edit → **demo**
6. Polish → accessibility + responsive sign-off

---

## Notes

- [P] tasks = different files, no blocking dependencies
- [USn] label maps each task to its user story for traceability
- All `tasks.js` functions are pure — unit-testable without a DOM
- TDD order per story: write test → confirm RED → implement → confirm GREEN
- Commit after each checkpoint (story complete + tests GREEN)
- Do not merge until Phase 7 (T021 quickstart validation) passes
