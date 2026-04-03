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
   * @returns {{ id: string, name: string, completed: boolean, createdAt: string }}
   */
  createTask(name) {
    return {
      id: crypto.randomUUID(),
      name: name.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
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
