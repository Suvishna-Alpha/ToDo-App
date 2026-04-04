# Feature Specification: Due Dates and Priority Levels

**Feature Branch**: `002-due-date-priority`
**Created**: 2026-04-03
**Status**: Draft
**Input**: User description: "Add two new features to the existing to-do app: 1) Due date for each task — user can set an optional due date when creating or editing a task, and tasks overdue should be highlighted in red. 2) Priority levels — each task can be set as High, Medium or Low priority, shown with a colored label on the task."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Set a Due Date on a Task (Priority: P1)

A user wants to track when a task must be done. When creating a new task, they optionally provide a due date alongside the task name. When editing an existing task, they can add, change, or remove the due date. The due date is displayed on the task row so the user always knows when it is due.

**Why this priority**: Due dates are the foundational data required for overdue highlighting (US2). Without them, US2 cannot exist. They also deliver direct standalone value — a user can see deadlines even before highlighting is implemented.

**Independent Test**: Create a task with a due date — the date appears on the task row. Edit the task and change the due date — the updated date appears. Edit again and remove the due date — no date is shown. Refresh the page — due date data persists.

**Acceptance Scenarios**:

1. **Given** the add-task form is open, **When** the user provides a task name and a due date and submits, **Then** the new task appears in the list with the due date displayed.
2. **Given** the add-task form is open, **When** the user provides a task name but no due date and submits, **Then** the task is created with no due date shown.
3. **Given** a task with no due date exists, **When** the user edits it and adds a due date, **Then** the task displays the new due date after saving.
4. **Given** a task with a due date exists, **When** the user edits it and changes the due date, **Then** the task displays the updated date after saving.
5. **Given** a task with a due date exists, **When** the user edits it and clears the due date, **Then** the task displays no due date after saving.
6. **Given** tasks with due dates have been saved, **When** the user refreshes the page, **Then** all due dates are still present and correct.

---

### User Story 2 - Overdue Task Highlighting (Priority: P2)

A user opens the app and immediately sees which tasks are past their deadline without having to read every date. Any task whose due date is before today's date is visually highlighted in red, drawing attention to it.

**Why this priority**: Depends on US1 (due dates must exist to be evaluated). Delivers the primary urgency signal for the due-date feature — a plain date label is useful, but automatic red highlighting makes overdue work unmissable.

**Independent Test**: With at least one task whose due date is yesterday (or earlier) and one task due tomorrow, open the app — only the overdue task has red highlighting. The future-dated task has no highlighting. A task due today is not highlighted.

**Acceptance Scenarios**:

1. **Given** a task's due date is before today's date, **When** the app is opened or the page is refreshed, **Then** that task is visually highlighted in red.
2. **Given** a task's due date is today's date, **When** the app is opened, **Then** that task is NOT highlighted in red (not yet overdue).
3. **Given** a task's due date is in the future, **When** the app is opened, **Then** that task is NOT highlighted in red.
4. **Given** a task has no due date, **When** the app is opened, **Then** that task is NOT highlighted in red.
5. **Given** an overdue task exists, **When** the user edits it and changes the due date to a future date, **Then** the red highlighting is removed after saving.

---

### User Story 3 - Set and Display Priority Level (Priority: P3)

A user wants to signal how urgent or important each task is. When creating or editing a task, they choose a priority level: High, Medium, or Low. Each task displays its priority as a small coloured label, making it easy to scan the list and focus on what matters most. A task with no priority set shows no label.

**Why this priority**: Priority is independent of due dates — no shared data or UI dependency. It delivers standalone value as a visual organisation tool.

**Independent Test**: Create a task with High priority — a red "High" label appears on the task. Edit it and change to Low — the label changes to a different colour. Edit again and remove priority — no label shown. Create a task with no priority — no label shown. Refresh — priority data persists.

**Acceptance Scenarios**:

1. **Given** the add-task form is open, **When** the user selects High priority and submits, **Then** the task displays a visually prominent "High" priority label.
2. **Given** the add-task form is open, **When** the user selects Medium priority and submits, **Then** the task displays a "Medium" priority label in a distinct colour.
3. **Given** the add-task form is open, **When** the user selects Low priority and submits, **Then** the task displays a "Low" priority label in a distinct colour.
4. **Given** the add-task form is open, **When** the user submits without selecting a priority, **Then** the task displays no priority label.
5. **Given** a task with a priority exists, **When** the user edits it and changes the priority, **Then** the task displays the updated priority label after saving.
6. **Given** a task with a priority exists, **When** the user edits it and removes the priority, **Then** no priority label is shown after saving.
7. **Given** tasks with priorities have been saved, **When** the user refreshes the page, **Then** all priority labels are still present and correct.

---

### Edge Cases

- What happens when a task has both a due date in the past AND a High priority — do both indicators display simultaneously?
- What if the user sets a due date to today — is it highlighted or not? (Not highlighted — only past dates are overdue.)
- What if the user's device clock is incorrect — overdue detection is based on the device's current date.
- What happens to existing tasks (created before this feature) that have no due date or priority? (They display neither, and are not highlighted.)

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Users MUST be able to optionally provide a due date when creating a new task.
- **FR-002**: Users MUST be able to add, change, or remove the due date of an existing task via edit mode.
- **FR-003**: The app MUST display the due date on any task that has one.
- **FR-004**: The app MUST visually highlight in red any task whose due date is strictly before today's date.
- **FR-005**: Tasks due today, due in the future, or with no due date MUST NOT be highlighted in red.
- **FR-006**: Users MUST be able to optionally select a priority level (High, Medium, or Low) when creating a new task.
- **FR-007**: Users MUST be able to change or remove the priority level of an existing task via edit mode.
- **FR-008**: The app MUST display a coloured priority label on any task that has a priority set: High in red/strong, Medium in orange/moderate, Low in blue/subtle.
- **FR-009**: Tasks with no priority set MUST display no priority label.
- **FR-010**: All due date and priority data MUST persist across page refreshes.
- **FR-011**: The overdue and priority indicators MUST be visible and usable on screens as small as 320px wide without requiring horizontal scrolling.

### Key Entities

- **Task** (extended from feature 001): Now additionally carries a `dueDate` (an optional calendar date, or absent) and a `priority` (one of High, Medium, Low, or absent). Both fields are optional; existing tasks without them behave as if unset.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A user can add a due date and priority to a new task in the same action as creating it, without extra steps.
- **SC-002**: A user can set, change, or remove both the due date and priority of an existing task in a single edit action.
- **SC-003**: Overdue tasks are visually distinguishable from non-overdue tasks at a glance — without the user needing to read the date — within 2 seconds of opening the app.
- **SC-004**: The three priority levels are immediately recognisable by colour alone (no need to read the label text) for 90% of first-time users.
- **SC-005**: Due date and priority data survive a page refresh with no loss.
- **SC-006**: All due-date and priority indicators remain visible and fully usable at 320px viewport width.

## Assumptions

- This feature extends the existing todo app (feature 001-todo-list-app); the existing task data model and UI are the baseline.
- "Overdue" means the task's due date is strictly before today's calendar date. Tasks due today are not overdue.
- Overdue status is evaluated against the user's local device date at page load; there is no server-side clock.
- Due dates are date-only (no time component). Users select a date, not a date-and-time.
- Priority defaults to unset when a task is created without choosing one; there is no forced default level.
- No sorting or filtering of tasks by due date or priority is in scope for this feature.
- Existing tasks created before this feature was deployed will have no due date and no priority, and will behave as if both are unset.
- Both due date and priority are optional for every task — neither is mandatory.
