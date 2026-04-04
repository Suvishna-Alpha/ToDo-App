/* js/tasks.js
 * Pure task logic — no DOM dependencies.
 * Exposed as window.TaskStore so app.js and tests/tasks.test.js can both access it
 * via plain <script> tags (no ES module CORS restriction on file://).
 */
window.TaskStore = {
  /**
   * Returns true if name is a non-empty, non-whitespace string.
   * @param {string} name
   * @returns {boolean}
   */
  validateName(name) {
    return typeof name === 'string' && name.trim().length > 0;
  },

  /**
   * Creates a new Task object. Caller must validate name first.
   * @param {string} name
   * @param {string|null} [dueDate] - Optional due date in "YYYY-MM-DD" format
   * @param {"High"|"Medium"|"Low"|null} [priority] - Optional priority level
   * @returns {{ id: string, name: string, completed: boolean, createdAt: string, dueDate: string|null, priority: string|null }}
   */
  createTask(name, dueDate = null, priority = null) {
    return {
      id: crypto.randomUUID(),
      name: name.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      dueDate: dueDate || null,
      priority: priority || null,
    };
  },

  /**
   * Returns a new array with the target task's completed field flipped.
   * @param {Array} tasks
   * @param {string} id
   * @returns {Array}
   */
  toggleTask(tasks, id) {
    return tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  },

  /**
   * Returns a new array with the target task removed.
   * @param {Array} tasks
   * @param {string} id
   * @returns {Array}
   */
  deleteTask(tasks, id) {
    return tasks.filter(t => t.id !== id);
  },

  /**
   * Returns a new array with the target task's name updated.
   * Caller must validate newName first.
   * @param {Array} tasks
   * @param {string} id
   * @param {string} newName
   * @returns {Array}
   */
  editTask(tasks, id, newName) {
    return tasks.map(t => t.id === id ? { ...t, name: newName.trim() } : t);
  },

  /**
   * Returns a new array with the target task shallowly merged with changes.
   * Use instead of editTask when updating name, dueDate, or priority together.
   * @param {Array} tasks
   * @param {string} id
   * @param {{ name?: string, dueDate?: string|null, priority?: string|null }} changes
   * @returns {Array}
   */
  updateTask(tasks, id, changes) {
    return tasks.map(t => t.id === id ? { ...t, ...changes } : t);
  },

  /**
   * Returns true if the task's due date is strictly before todayStr.
   * Pure function — accepts today as a parameter for testability.
   * @param {{ dueDate?: string|null }} task
   * @param {string} todayStr - Current date as "YYYY-MM-DD"
   * @returns {boolean}
   */
  isOverdue(task, todayStr) {
    return typeof task.dueDate === 'string' && task.dueDate < todayStr;
  },

  /**
   * Reads and deserialises the task array from localStorage.
   * Returns [] if the key is absent or the stored value is not valid JSON.
   * @returns {Array}
   */
  loadTasks() {
    try {
      const raw = localStorage.getItem('todo-app:tasks');
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  /**
   * Serialises and writes the task array to localStorage.
   * @param {Array} tasks
   */
  saveTasks(tasks) {
    localStorage.setItem('todo-app:tasks', JSON.stringify(tasks));
  },
};
