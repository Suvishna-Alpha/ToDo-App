<!--
SYNC IMPACT REPORT
==================
Version change: [unversioned template] → 1.0.0
Added sections:
  - Core Principles (I–V)
  - Development Standards
  - Quality Gates
  - Governance
Modified principles: N/A (initial ratification)
Removed sections: N/A
Templates reviewed:
  - .specify/templates/plan-template.md       ✅ aligned (Constitution Check section present)
  - .specify/templates/spec-template.md       ✅ aligned (user stories + acceptance criteria)
  - .specify/templates/tasks-template.md      ✅ aligned (phase structure + parallel markers)
Follow-up TODOs: none — all placeholders resolved
-->

# Todo App Constitution

## Core Principles

### I. Spec-First Development

Every feature MUST begin with a written specification before any implementation work starts.
Specifications MUST include user stories with acceptance scenarios, functional requirements,
and measurable success criteria. Implementation work that lacks a corresponding approved spec
is not permitted to be merged.

**Rationale**: Prevents scope creep and ensures shared understanding between human and AI
collaborators before code is written.

### II. User Story Driven

Features MUST be decomposed into independently testable user stories, each prioritised (P1,
P2, P3…). Each user story MUST deliver standalone value — it MUST be implementable, testable,
and demonstrable without depending on incomplete sibling stories.

**Rationale**: Enables MVP-first delivery and incremental validation, reducing the cost of
feedback.

### III. Test Discipline

Tests MUST be written and confirmed to fail before implementation begins (Red-Green-Refactor).
Skipping the failing-test step is not permitted. Testing scope:

- Unit tests for pure logic
- Integration tests for cross-component contracts
- Acceptance tests mapped to user story scenarios

Tests are OPTIONAL per feature only when the spec explicitly records the omission and its
rationale.

**Rationale**: A test suite that was never seen to fail provides no confidence guarantee.

### IV. Simplicity (YAGNI)

Implementation MUST match the stated requirement — no more, no less. Abstractions, helpers,
and utilities are justified only when used in two or more concrete locations within the same
feature. Speculative generality MUST be rejected in code review.

Complexity introduced beyond what the spec requires MUST be documented in the plan's
Complexity Tracking table with an explicit justification.

**Rationale**: Premature abstraction increases cognitive load and maintenance surface without
delivering user value.

### V. Incremental Delivery

Features MUST be delivered as ordered, independently deployable increments following priority
order (P1 → P2 → P3…). Each increment MUST be validated before the next begins. The codebase
MUST remain in a deployable state at every commit.

**Rationale**: Continuous integration of small increments surfaces integration issues early
and keeps demo/feedback cycles short.

## Development Standards

The todo-app is a web application. The following standards apply:

- **Project type**: Web application (frontend + backend where applicable)
- **Branch naming**: Sequential numbering (`###-feature-name`) as configured in spec-kit
- **AI integration**: Claude (claude-sonnet-4-6) via spec-kit v0.5.1
- **Spec tooling**: spec-kit skills (`/speckit-specify`, `/speckit-plan`, `/speckit-tasks`,
  `/speckit-implement`) MUST be used for all feature work
- **Documentation location**: `specs/###-feature-name/` per feature
- **Commit hygiene**: Commits MUST reference the feature branch and task ID (e.g.,
  `feat(001-add-todo): T014 implement todo creation service`)

## Quality Gates

All pull requests MUST pass the following gates before merge:

1. **Constitution Check** — plan.md Constitution Check section completed and passing
2. **Spec approval** — spec.md accepted (user stories and acceptance scenarios reviewed)
3. **Tests first** — evidence that failing tests existed prior to implementation
4. **Complexity justified** — any deviation from Simplicity principle documented in plan.md
5. **Incremental validation** — each user story checkpoint confirmed before proceeding

PRs that violate any gate MUST be returned to the author; exceptions require explicit written
justification recorded in the PR description and ratified by the project lead.

## Governance

This constitution supersedes all informal conventions, README guidance, and ad-hoc decisions.
Where a conflict exists, this document is authoritative.

**Amendment procedure**:

1. Propose the amendment as a PR modifying this file.
2. State the version bump type (MAJOR / MINOR / PATCH) and rationale in the PR description.
3. Update `LAST_AMENDED_DATE` and increment `CONSTITUTION_VERSION`.
4. Propagate changes to affected templates (plan, spec, tasks) in the same PR.
5. Merge requires review and approval.

**Versioning policy**:

- MAJOR — backward-incompatible governance change, principle removal, or redefinition
- MINOR — new principle or section, materially expanded guidance
- PATCH — clarification, wording fix, typo, non-semantic refinement

**Compliance review**: Constitution Check in plan.md is the primary compliance gate and MUST
be re-checked after Phase 1 design as well as at PR review time.

**Version**: 1.0.0 | **Ratified**: 2026-04-02 | **Last Amended**: 2026-04-02
