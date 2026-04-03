# Implementation Plan: Todo List App

**Branch**: `001-todo-list-app` | **Date**: 2026-04-02 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `specs/001-todo-list-app/spec.md`

## Summary

A single-page web application built with plain HTML, CSS, and JavaScript — no frameworks,
no build step, no npm. The user can add tasks, mark them complete or incomplete, delete
them, and edit their names. All state persists in browser `localStorage`. The UI is fully
responsive from 320px wide. Delivered as four independently testable user stories (P1→P4),
TDD with QUnit loaded via CDN.

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript ES2020 (no transpilation)
**Primary Dependencies**: None — zero external runtime dependencies
**Storage**: Browser `localStorage` — JSON serialisation of task array
**Testing**: QUnit 2.x (loaded via CDN in a test runner HTML page)
**Target Platform**: Modern browsers (Chrome, Firefox, Safari, Edge); responsive ≥ 320px wide
**Project Type**: Frontend-only single-page web application (no backend, no build tooling)
**Performance Goals**: All interactions feel instant (< 100 ms perceived); page opens instantly (no build artefact)
**Constraints**: No backend; no accounts; offline-capable; no npm or build step; works at 320px+ viewport
**Scale/Scope**: Single user, single device; practical usability up to ~200 tasks

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

| Principle | Status | Evidence |
|-----------|--------|----------|
| I. Spec-First Development | ✅ Pass | `spec.md` complete — 4 user stories, 11 FRs, 6 SCs, all assumptions documented |
| II. User Story Driven | ✅ Pass | US1–US4 each independently testable; P1→P4 priority order defined |
| III. Test Discipline | ✅ Pass | QUnit tests for pure task logic; written before implementation per story |
| IV. Simplicity (YAGNI) | ✅ Pass | Plain JS modules; no framework, no abstractions beyond what ≥2 requirements need |
| V. Incremental Delivery | ✅ Pass | Each user story delivered and validated before the next begins |

**Post-Phase-1 re-check**: ✅ All gates still pass — `tasks.js` / `app.js` split is justified by both being consumed across all four user stories, not as speculative abstraction.

## Project Structure

### Documentation (this feature)

```text
specs/001-todo-list-app/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
│   ├── task-module.md   # tasks.js public function signatures
│   ├── storage.md       # localStorage schema contract
│   └── dom-events.md    # UI interaction contract (events + data attributes)
└── tasks.md             # Phase 2 output (/speckit-tasks — NOT created here)
```

### Source Code (repository root)

```text
index.html               # App shell — markup + links to css/ and js/
css/
└── style.css            # All styles; responsive via media query at 600px
js/
├── tasks.js             # Pure task logic: validate, add, toggle, delete, edit, persist
└── app.js               # DOM rendering + event listeners (imports tasks.js)
tests/
├── index.html           # QUnit test runner (CDN-loaded, opens in browser)
└── tasks.test.js        # Unit tests for all tasks.js pure functions
```

**Structure Decision**: No `src/` wrapper — files live at repository root for zero-config
simplicity. `js/tasks.js` holds all pure functions so they are testable without a DOM.
`js/app.js` handles only DOM wiring. `tests/` is self-contained and browser-openable.

## Complexity Tracking

> No violations — no entries required.
