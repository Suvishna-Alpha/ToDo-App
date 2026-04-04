/* js/app.js
 * DOM wiring for the Todo List app.
 * Depends on window.TaskStore (js/tasks.js must be loaded first).
 *
 * Implements all four user stories: US1 (add), US2 (toggle complete),
 * US3 (delete), US4 (inline edit).
 */
(function () {
  'use strict';

  /** In-memory task array. Source of truth for the current session. */
  let tasks = TaskStore.loadTasks();

  /** ID of the task currently in edit mode (null = none). */
  let editingId = null;

  // ─── Rendering ──────────────────────────────────────────────────────────────

  /**
   * Rebuilds #task-list from the current `tasks` array.
   * Tasks are sorted by createdAt ascending (oldest first).
   */
  function renderTaskList() {
    const list = document.getElementById('task-list');
    const today = new Date().toISOString().slice(0, 10);
    const sorted = [...tasks].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    list.innerHTML = '';
    sorted.forEach(task => list.appendChild(createTaskItem(task, today)));
  }

  /**
   * Creates a <li> element for a single task.
   * Renders in edit mode when editingId === task.id, otherwise view mode.
   * @param {{ id: string, name: string, completed: boolean, createdAt: string, dueDate?: string|null, priority?: string|null }} task
   * @param {string} today - Current date as "YYYY-MM-DD" for overdue check
   * @returns {HTMLLIElement}
   */
  function createTaskItem(task, today) {
    const li = document.createElement('li');
    li.dataset.id = task.id;
    if (task.completed) li.classList.add('completed');
    if (TaskStore.isOverdue(task, today)) li.classList.add('overdue');

    if (editingId === task.id) {
      renderEditMode(li, task);
    } else {
      renderViewMode(li, task);
    }

    return li;
  }

  // ─── View mode ──────────────────────────────────────────────────────────────

  function renderViewMode(li, task) {
    // Toggle complete button
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'toggle-btn';
    toggleBtn.textContent = task.completed ? '✓' : '○';
    toggleBtn.setAttribute('aria-label', task.completed ? 'Mark incomplete' : 'Mark complete');
    toggleBtn.addEventListener('click', function () {
      tasks = TaskStore.toggleTask(tasks, task.id);
      TaskStore.saveTasks(tasks);
      // Update just this row's class and button without full re-render
      li.classList.toggle('completed');
      const updated = tasks.find(t => t.id === task.id);
      toggleBtn.textContent = updated.completed ? '✓' : '○';
      toggleBtn.setAttribute('aria-label', updated.completed ? 'Mark incomplete' : 'Mark complete');
    });

    // Task name
    const nameSpan = document.createElement('span');
    nameSpan.className = 'task-name';
    nameSpan.textContent = task.name;

    // Priority badge (US3)
    if (task.priority) {
      const badge = document.createElement('span');
      badge.className = `priority-${task.priority.toLowerCase()}`;
      badge.textContent = task.priority;
      li.appendChild(toggleBtn);
      li.appendChild(nameSpan);
      li.appendChild(badge);
    } else {
      li.appendChild(toggleBtn);
      li.appendChild(nameSpan);
    }

    // Due date label (US1)
    if (task.dueDate) {
      const dateSpan = document.createElement('span');
      dateSpan.className = 'due-date';
      dateSpan.textContent = `Due: ${task.dueDate}`;
      li.appendChild(dateSpan);
    }

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.className = 'edit-btn';
    editBtn.textContent = 'Edit';
    editBtn.setAttribute('aria-label', 'Edit task');
    editBtn.addEventListener('click', function () {
      editingId = task.id;
      renderTaskList();
    });

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.setAttribute('aria-label', 'Delete task');
    deleteBtn.addEventListener('click', function () {
      tasks = TaskStore.deleteTask(tasks, task.id);
      TaskStore.saveTasks(tasks);
      li.remove();
    });

    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
  }

  // ─── Edit mode ──────────────────────────────────────────────────────────────

  function renderEditMode(li, task) {
    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.className = 'edit-input';
    nameInput.value = task.name;
    nameInput.setAttribute('aria-label', 'Edit task name');

    const dueDateInput = document.createElement('input');
    dueDateInput.type = 'date';
    dueDateInput.className = 'edit-due-date';
    dueDateInput.value = task.dueDate || '';
    dueDateInput.setAttribute('aria-label', 'Due date');

    const prioritySelect = document.createElement('select');
    prioritySelect.className = 'edit-priority';
    prioritySelect.setAttribute('aria-label', 'Priority');
    [['', 'No priority'], ['High', 'High'], ['Medium', 'Medium'], ['Low', 'Low']].forEach(([val, label]) => {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = label;
      if ((task.priority || '') === val) opt.selected = true;
      prioritySelect.appendChild(opt);
    });

    const saveBtn = document.createElement('button');
    saveBtn.className = 'save-btn';
    saveBtn.textContent = 'Save';
    saveBtn.setAttribute('aria-label', 'Save task');

    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'cancel-btn';
    cancelBtn.textContent = 'Cancel';
    cancelBtn.setAttribute('aria-label', 'Cancel edit');

    const errorSpan = document.createElement('span');
    errorSpan.className = 'edit-error';
    errorSpan.setAttribute('aria-live', 'polite');

    function saveEdit() {
      const newName = nameInput.value;
      if (!TaskStore.validateName(newName)) {
        errorSpan.textContent = 'Task name cannot be empty.';
        return;
      }
      tasks = TaskStore.updateTask(tasks, task.id, {
        name: newName.trim(),
        dueDate: dueDateInput.value || null,
        priority: prioritySelect.value || null,
      });
      TaskStore.saveTasks(tasks);
      editingId = null;
      renderTaskList();
    }

    function cancelEdit() {
      editingId = null;
      renderTaskList();
    }

    nameInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); saveEdit(); }
      if (e.key === 'Escape') cancelEdit();
    });
    saveBtn.addEventListener('click', saveEdit);
    cancelBtn.addEventListener('click', cancelEdit);

    li.appendChild(nameInput);
    li.appendChild(dueDateInput);
    li.appendChild(prioritySelect);
    li.appendChild(saveBtn);
    li.appendChild(cancelBtn);
    li.appendChild(errorSpan);

    // Focus the name input after the element is inserted into the DOM
    setTimeout(() => nameInput.focus(), 0);
  }

  // ─── Add-task form ──────────────────────────────────────────────────────────

  document.getElementById('add-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const input = document.getElementById('task-input');
    const dueDateInput = document.getElementById('task-due-date');
    const prioritySelect = document.getElementById('task-priority');
    const errorSpan = document.getElementById('add-error');
    const name = input.value;

    if (!TaskStore.validateName(name)) {
      errorSpan.textContent = 'Task name cannot be empty.';
      errorSpan.classList.add('visible');
      return;
    }

    const dueDate = dueDateInput.value || null;
    const priority = prioritySelect.value || null;
    const newTask = TaskStore.createTask(name, dueDate, priority);
    tasks = [...tasks, newTask];
    TaskStore.saveTasks(tasks);

    input.value = '';
    dueDateInput.value = '';
    prioritySelect.value = '';
    errorSpan.classList.remove('visible');
    errorSpan.textContent = '';

    renderTaskList();
    // Return focus to input so the user can immediately add another task
    input.focus();
  });

  // ─── Boot ───────────────────────────────────────────────────────────────────

  renderTaskList();
})();
