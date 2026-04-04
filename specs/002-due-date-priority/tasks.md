---

description: "Task list for Due Dates and Priority Levels feature"
---

# Tasks: Due Dates and Priority Levels

**Input**: Design documents from `specs/002-due-date-priority/`
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/ ✅

**Tests**: Included — constitution Principle III requires TDD. New QUnit tests written
and confirmed RED before each implementation step.

**Organization**: All changes modify existing files from feature 001. No new source files.
Tasks are grouped by user story to enable independent validation.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1–US3)
- Exact file paths included in every task

## Files modified by this feature

```
index.html               # Add due-date input + priority select to #add-form
css/style.css            # Add .due-date, .overdue, .priority-* styles
js/tasks.js              # Extend createTask; add updateTask, isOverdue
js/app.js                # Extend renderViewMode, renderEditMode, add-form handler
tests/tasks.test.js      # Add tests for createTask (extended), updateTask, isOverdue
```

---

## Phase 1: Setup

**Purpose**: Write all failing tests before any implementation begins (TDD — RED state).

- [x] T001 Write 10 failing QUnit tests in `tests/tasks.test.js` covering: `createTask` with dueDate and priority params (returns correct shape with both fields), `updateTask` (updates target fields, leaves others untouched, handles unknown id), `isOverdue` (returns false when no dueDate, false when dueDate equals today, false when dueDate is future, true when dueDate is past) — open `tests/index.html` and confirm all 10 new tests RED while all 16 existing tests remain GREEN

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Implement the three new/changed `TaskStore` functions. All user stories depend
on these. No user story work begins until all new tests are GREEN.

**⚠️ CRITICAL**: After each task, open `tests/index.html` to verify test status as noted.

- [x] T002 Extend `TaskStore.createTask` in `js/tasks.js` to accept `(name, dueDate = null, priority = null)` and include `dueDate` and `priority` in the returned task object; existing callers with one argument continue to work — confirm `createTask` tests go GREEN (others remain RED)
- [x] T003 Add `TaskStore.updateTask(tasks, id, changes)` to `js/tasks.js`: returns a new array with the matched task shallowly merged with `changes`; returns `tasks` unchanged if `id` not found — confirm `updateTask` tests go GREEN
- [x] T004 Add `TaskStore.isOverdue(task, todayStr)` to `js/tasks.js`: returns `true` only if `task.dueDate` is a non-null string and `task.dueDate < todayStr` (ISO string comparison); returns `false` for null/undefined dueDate and for dates equal to or after todayStr — confirm all 10 new tests GREEN; confirm all 26 tests (16 existing + 10 new) GREEN in `tests/index.html`

**Checkpoint**: All TaskStore functions implemented and tested. User story work can begin.

---

## Phase 3: User Story 1 — Set a Due Date (Priority: P1)

**Goal**: User can optionally provide a due date when creating or editing a task. The date
is displayed on the task row. All due date data persists across page refreshes.

**Independent Test**: Add a task with a due date → date visible on row. Edit to change date
→ updated. Edit to clear date → no date shown. Refresh → date data persists. (No overdue
styling required — that is US2.)

### Implementation for User Story 1

- [x] T005 [US1] Add `<input type="date" id="task-due-date" aria-label="Due date (optional)">` to `#add-form` in `index.html`, placed after `#task-input` and before the submit button
- [x] T006 [US1] Update `#add-form` submit handler in `js/app.js`: read `document.getElementById('task-due-date').value`, treat empty string as `null`, pass as second argument to `TaskStore.createTask(name, dueDate, null)`; reset `#task-due-date` to `''` after successful submit
- [x] T007 [US1] Update `renderViewMode` in `js/app.js`: when `task.dueDate` is truthy, create and append `<span class="due-date">` containing the dueDate string (e.g. `"Due: 2026-04-30"`) inside the task `<li>`, positioned after the `.task-name` span
- [x] T008 [US1] Update `renderEditMode` in `js/app.js`: add `<input type="date" class="edit-due-date" aria-label="Due date">` pre-filled with `task.dueDate || ''`; update `saveEdit` to call `TaskStore.updateTask(tasks, task.id, { name: nameInput.value.trim(), dueDate: dueDateInput.value || null })` instead of `TaskStore.editTask`
- [x] T009 [P] [US1] Add `.due-date` styles to `css/style.css`: `font-size: 0.8rem; color: #6b7280;` displayed as an inline block; add `.edit-due-date` input styles (consistent with existing `.edit-input` height and border)

**Checkpoint**: US1 independently functional — due dates set, displayed, edited, cleared, and persisted.

---

## Phase 4: User Story 2 — Overdue Task Highlighting (Priority: P2)

**Goal**: Tasks whose due date is strictly before today are highlighted in red automatically
on page load. No user action required.

**Independent Test**: Set a task's due date to yesterday → red highlight on row. Today's
date → no highlight. Future date → no highlight. No date → no highlight. Edit overdue task
to a future date → highlight removed. Refresh → state preserved.

### Implementation for User Story 2

- [x] T010 [US2] Update `createTaskItem` in `js/app.js`: compute `const today = new Date().toISOString().slice(0, 10)` once at the top of `renderTaskList` and pass it into `createTaskItem`; add `li.classList.add('overdue')` when `TaskStore.isOverdue(task, today)` returns `true`
- [x] T011 [P] [US2] Add `.overdue` CSS rule to `css/style.css`: `li.overdue { border-left: 3px solid #dc2626; background-color: #fef2f2; padding-left: calc(0.5rem - 3px); }` so the row has a visible red indicator without shifting layout

**Checkpoint**: US1 and US2 both independently functional.

---

## Phase 5: User Story 3 — Set and Display Priority Level (Priority: P3)

**Goal**: User can optionally assign High, Medium, or Low priority when creating or editing
a task. A coloured badge appears on tasks with a priority set. No badge on unset tasks.

**Independent Test**: Create task with High → red badge. Medium → orange badge. Low →
blue badge. No priority → no badge. Edit to change → badge updates. Edit to remove → badge
gone. Refresh → priority persists.

### Implementation for User Story 3

- [x] T012 [US3] Add `<select id="task-priority" aria-label="Priority (optional)">` to `#add-form` in `index.html`, placed after `#task-due-date`; options: `<option value="">No priority</option>`, `<option value="High">High</option>`, `<option value="Medium">Medium</option>`, `<option value="Low">Low</option>`
- [x] T013 [US3] Update `#add-form` submit handler in `js/app.js`: read `document.getElementById('task-priority').value`, treat empty string as `null`, pass as third argument to `TaskStore.createTask(name, dueDate, priority)`; reset `#task-priority` to `''` after successful submit
- [x] T014 [US3] Update `renderViewMode` in `js/app.js`: when `task.priority` is truthy, create and append `<span class="priority-${task.priority.toLowerCase()}">` with text `task.priority` inside the task `<li>`, positioned after `.due-date` (or after `.task-name` if no due date)
- [x] T015 [US3] Update `renderEditMode` in `js/app.js`: add `<select class="edit-priority" aria-label="Priority">` with the same four options, pre-selected to `task.priority || ''`; extend the `saveEdit` function's `TaskStore.updateTask` call (added in T008) to also include `priority: prioritySelect.value || null` in the changes object
- [x] T016 [P] [US3] Add priority badge styles to `css/style.css`: `.priority-high { background: #fee2e2; color: #b91c1c; }`, `.priority-medium { background: #ffedd5; color: #c2410c; }`, `.priority-low { background: #dbeafe; color: #1d4ed8; }` — all as small inline pill badges with `font-size: 0.75rem; padding: 0.125rem 0.4rem; border-radius: 3px; font-weight: 600;`

**Checkpoint**: All three user stories independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

- [x] T017 [P] Verify combined display at 320px: open `index.html` in browser DevTools at 320px viewport; ensure a task with an overdue highlight, a priority badge, and a due date label all display correctly without overflow; fix `css/style.css` if needed
- [x] T018 Run quickstart.md validation (`specs/002-due-date-priority/quickstart.md`): complete each user story's manual test steps in `index.html`; open `tests/index.html` and confirm all 26 tests are GREEN

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Phase 1 (tests written RED); T002→T003→T004 sequential; BLOCKS all user story phases
- **US1 (Phase 3)**: Depends on Foundational; T005 and T009 can run in parallel; T006, T007, T008 sequential (all touch `js/app.js`)
- **US2 (Phase 4)**: Depends on Foundational + US1 (uses `isOverdue` + due dates in DOM); T010 and T011 can run in parallel
- **US3 (Phase 5)**: Depends on Foundational + US1 (T015 extends the `updateTask` call added in T008); T012–T015 sequential; T016 parallel with T012–T015
- **Polish (Phase 6)**: Depends on all user stories complete; T017 and T018 are sequential (T017 first)

### Within Each User Story (js/app.js sequencing)

All `js/app.js` changes within a story are sequential because they modify the same functions:

- US1: T005 (index.html) → T006 (add handler) → T007 (view mode) → T008 (edit mode) ‖ T009 (CSS parallel with any of these)
- US2: T010 (createTaskItem) ‖ T011 (CSS)
- US3: T012 (index.html) → T013 (add handler) → T014 (view mode) → T015 (edit mode) ‖ T016 (CSS)

### Cross-story js/app.js dependency

T015 (US3 edit mode) extends the `saveEdit` function modified in T008 (US1 edit mode). T008 MUST be complete before T015.

---

## Parallel Opportunities

- T009 (US1 CSS) — parallel with T005–T008
- T011 (US2 CSS) — parallel with T010
- T016 (US3 CSS) — parallel with T012–T015
- T017 and T018 — sequential in polish phase

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Write tests (RED)
2. Complete Phase 2: Foundational functions (GREEN)
3. Complete Phase 3: US1 (T005–T009)
4. **STOP and VALIDATE**: add/edit/clear due dates; confirm persistence
5. Demo if ready

### Incremental Delivery

1. Phase 1 + 2 → new TaskStore functions tested and GREEN
2. US1 → due date field visible and persisted → **demo**
3. US2 → overdue rows turn red → **demo**
4. US3 → priority badges appear → **demo**
5. Polish → responsive + sign-off

---

## Notes

- All changes modify existing files; no new source files
- Existing feature 001 tests (T001–T016 in the old tasks.md) must remain GREEN throughout
- [P] tasks = different files or no blocking dependency within their phase
- T008 introduces `updateTask`; T015 extends the same save handler — must be sequential
- `today` string computed once per `renderTaskList` call (not per task) for consistency
