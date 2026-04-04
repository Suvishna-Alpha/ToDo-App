# Implementation Plan: Due Dates and Priority Levels

**Branch**: `002-due-date-priority` | **Date**: 2026-04-03 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `specs/002-due-date-priority/spec.md`

## Summary

Extends the existing vanilla HTML/CSS/JS todo app (feature 001) with two optional
per-task fields: a due date (date-only, triggers red highlighting when overdue) and a
priority level (High / Medium / Low, shown as a coloured label). No new files; changes
are confined to `js/tasks.js`, `js/app.js`, `css/style.css`, and `index.html`. Three
new pure functions are added to `TaskStore` and covered by new QUnit tests.

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript ES2020 — same stack as feature 001
**Primary Dependencies**: None — zero external runtime dependencies
**Storage**: Browser `localStorage` — same key (`"todo-app:tasks"`); schema extended with two new optional fields per task
**Testing**: QUnit 2.x (CDN) — new tests appended to `tests/tasks.test.js`
**Target Platform**: Modern browsers; responsive ≥ 320px wide
**Project Type**: Frontend-only SPA — extension of existing app, no backend
**Performance Goals**: Overdue check is a synchronous string comparison; no perceptible overhead
**Constraints**: No new dependencies; no new files at root; backward-compatible with existing task data (missing fields treated as null)
**Scale/Scope**: Same single-user, single-device scope as feature 001

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

| Principle | Status | Evidence |
|-----------|--------|----------|
| I. Spec-First Development | ✅ Pass | `spec.md` complete — 3 user stories, 11 FRs, 6 SCs, assumptions documented |
| II. User Story Driven | ✅ Pass | US1–US3 independently testable; P1→P3 priority order defined |
| III. Test Discipline | ✅ Pass | New QUnit tests for `createTask` (extended), `updateTask`, `isOverdue`; written before implementation |
| IV. Simplicity (YAGNI) | ✅ Pass | `updateTask` and `isOverdue` are the only additions to `TaskStore`; no abstraction layers added |
| V. Incremental Delivery | ✅ Pass | US1 (due date display) → US2 (overdue highlight) → US3 (priority); each independently deployable |

**Post-Phase-1 re-check**: ✅ All gates still pass. `updateTask` is justified by both due-date and priority editing using the same pattern. No new complexity introduced.

## Project Structure

### Documentation (this feature)

```text
specs/002-due-date-priority/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
│   ├── task-module.md   # Updated TaskStore API (3 new/changed functions)
│   ├── storage.md       # Updated localStorage schema
│   └── dom-events.md    # Updated DOM interaction contract
└── tasks.md             # Phase 2 output (/speckit-tasks — NOT created here)
```

### Source Code (repository root)

All changes are modifications to existing files from feature 001. No new source files.

```text
index.html               # Add #task-due-date (date input) and #task-priority (select) to #add-form
css/style.css            # Add: .priority-high/medium/low labels, .overdue row highlight, .due-date span
js/tasks.js              # Extend createTask(name, dueDate, priority); add updateTask; add isOverdue
js/app.js                # Extend renderViewMode (due date + priority label + overdue class);
                         # extend renderEditMode (date input + priority select);
                         # extend add-form handler (read new fields)
tests/tasks.test.js      # Add tests for createTask with new params, updateTask, isOverdue
```

**Structure Decision**: No new files at root. Changes are additive to existing files; existing
feature 001 behaviour is preserved unchanged for tasks that have no dueDate or priority.

## Complexity Tracking

> No violations — no entries required.
