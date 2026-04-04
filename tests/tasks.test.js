/* tests/tasks.test.js
 * QUnit unit tests for js/tasks.js (TaskStore)
 * TDD: open tests/index.html — ALL tests must be RED before js/tasks.js is implemented.
 */

QUnit.module('validateName', function () {
  QUnit.test('returns false for empty string', function (assert) {
    assert.false(TaskStore.validateName(''));
  });

  QUnit.test('returns false for whitespace-only string', function (assert) {
    assert.false(TaskStore.validateName('   '));
  });

  QUnit.test('returns true for a valid name', function (assert) {
    assert.true(TaskStore.validateName('Buy milk'));
  });
});

QUnit.module('createTask', function () {
  QUnit.test('returns object with correct shape and defaults', function (assert) {
    const task = TaskStore.createTask('Test task');
    assert.strictEqual(task.name, 'Test task', 'name matches');
    assert.false(task.completed, 'completed defaults to false');
    assert.ok(task.id, 'id is set');
    assert.ok(task.createdAt, 'createdAt is set');
  });

  QUnit.test('trims whitespace from name', function (assert) {
    const task = TaskStore.createTask('  padded  ');
    assert.strictEqual(task.name, 'padded');
  });
});

QUnit.module('toggleTask', function () {
  QUnit.test('flips completed on the target task', function (assert) {
    const tasks = [{ id: '1', name: 'A', completed: false, createdAt: '' }];
    const result = TaskStore.toggleTask(tasks, '1');
    assert.true(result[0].completed);
  });

  QUnit.test('leaves other tasks untouched', function (assert) {
    const tasks = [
      { id: '1', name: 'A', completed: false, createdAt: '' },
      { id: '2', name: 'B', completed: false, createdAt: '' },
    ];
    const result = TaskStore.toggleTask(tasks, '1');
    assert.false(result[1].completed, 'task 2 is unchanged');
  });
});

QUnit.module('deleteTask', function () {
  QUnit.test('removes the target task', function (assert) {
    const tasks = [{ id: '1', name: 'A', completed: false, createdAt: '' }];
    const result = TaskStore.deleteTask(tasks, '1');
    assert.strictEqual(result.length, 0);
  });

  QUnit.test('leaves other tasks untouched', function (assert) {
    const tasks = [
      { id: '1', name: 'A', completed: false, createdAt: '' },
      { id: '2', name: 'B', completed: false, createdAt: '' },
    ];
    const result = TaskStore.deleteTask(tasks, '1');
    assert.strictEqual(result.length, 1);
    assert.strictEqual(result[0].id, '2');
  });
});

QUnit.module('editTask', function () {
  QUnit.test('updates the name of the target task', function (assert) {
    const tasks = [{ id: '1', name: 'Old', completed: false, createdAt: '' }];
    const result = TaskStore.editTask(tasks, '1', 'New');
    assert.strictEqual(result[0].name, 'New');
  });

  QUnit.test('preserves completed status of the target task', function (assert) {
    const tasks = [{ id: '1', name: 'Old', completed: true, createdAt: '' }];
    const result = TaskStore.editTask(tasks, '1', 'New');
    assert.true(result[0].completed);
  });

  QUnit.test('leaves other tasks untouched', function (assert) {
    const tasks = [
      { id: '1', name: 'A', completed: false, createdAt: '' },
      { id: '2', name: 'B', completed: false, createdAt: '' },
    ];
    const result = TaskStore.editTask(tasks, '1', 'New A');
    assert.strictEqual(result[1].name, 'B', 'task 2 name unchanged');
  });
});

QUnit.module('loadTasks', {
  beforeEach: function () {
    localStorage.removeItem('todo-app:tasks');
  },
}, function () {
  QUnit.test('returns [] when key is absent', function (assert) {
    assert.deepEqual(TaskStore.loadTasks(), []);
  });

  QUnit.test('returns [] for corrupt JSON', function (assert) {
    localStorage.setItem('todo-app:tasks', 'not-valid-json{{{');
    assert.deepEqual(TaskStore.loadTasks(), []);
  });

  QUnit.test('returns the task array for valid stored data', function (assert) {
    const tasks = [{ id: '1', name: 'A', completed: false, createdAt: '' }];
    localStorage.setItem('todo-app:tasks', JSON.stringify(tasks));
    assert.deepEqual(TaskStore.loadTasks(), tasks);
  });
});

// ── Feature 002: Due Dates and Priority Levels ────────────────────────────────

QUnit.module('createTask (with dueDate and priority)', function () {
  QUnit.test('includes dueDate and priority when provided', function (assert) {
    const task = TaskStore.createTask('Buy milk', '2026-04-30', 'High');
    assert.strictEqual(task.dueDate, '2026-04-30', 'dueDate stored');
    assert.strictEqual(task.priority, 'High', 'priority stored');
  });

  QUnit.test('defaults dueDate and priority to null when omitted', function (assert) {
    const task = TaskStore.createTask('Buy milk');
    assert.strictEqual(task.dueDate, null, 'dueDate defaults to null');
    assert.strictEqual(task.priority, null, 'priority defaults to null');
  });

  QUnit.test('stores null when dueDate and priority are explicitly null', function (assert) {
    const task = TaskStore.createTask('Buy milk', null, null);
    assert.strictEqual(task.dueDate, null);
    assert.strictEqual(task.priority, null);
  });
});

QUnit.module('updateTask', function () {
  QUnit.test('updates specified fields on the target task', function (assert) {
    const tasks = [{ id: '1', name: 'Old', dueDate: null, priority: null, completed: false, createdAt: '' }];
    const result = TaskStore.updateTask(tasks, '1', { name: 'New', dueDate: '2026-05-01', priority: 'Low' });
    assert.strictEqual(result[0].name, 'New');
    assert.strictEqual(result[0].dueDate, '2026-05-01');
    assert.strictEqual(result[0].priority, 'Low');
  });

  QUnit.test('preserves fields not included in changes', function (assert) {
    const tasks = [{ id: '1', name: 'A', dueDate: '2026-04-10', priority: 'High', completed: true, createdAt: 'x' }];
    const result = TaskStore.updateTask(tasks, '1', { name: 'B' });
    assert.true(result[0].completed, 'completed preserved');
    assert.strictEqual(result[0].dueDate, '2026-04-10', 'dueDate preserved');
  });

  QUnit.test('leaves other tasks untouched', function (assert) {
    const tasks = [
      { id: '1', name: 'A', dueDate: null, priority: null, completed: false, createdAt: '' },
      { id: '2', name: 'B', dueDate: null, priority: null, completed: false, createdAt: '' },
    ];
    const result = TaskStore.updateTask(tasks, '1', { name: 'New A' });
    assert.strictEqual(result[1].name, 'B', 'task 2 unchanged');
  });
});

QUnit.module('isOverdue', function () {
  QUnit.test('returns false when task has no dueDate', function (assert) {
    assert.false(TaskStore.isOverdue({ dueDate: null }, '2026-04-03'));
    assert.false(TaskStore.isOverdue({ dueDate: undefined }, '2026-04-03'));
    assert.false(TaskStore.isOverdue({}, '2026-04-03'));
  });

  QUnit.test('returns false when dueDate equals today', function (assert) {
    assert.false(TaskStore.isOverdue({ dueDate: '2026-04-03' }, '2026-04-03'));
  });

  QUnit.test('returns false when dueDate is in the future', function (assert) {
    assert.false(TaskStore.isOverdue({ dueDate: '2026-04-04' }, '2026-04-03'));
  });

  QUnit.test('returns true when dueDate is before today', function (assert) {
    assert.true(TaskStore.isOverdue({ dueDate: '2026-04-02' }, '2026-04-03'));
  });
});

// ─────────────────────────────────────────────────────────────────────────────

QUnit.module('saveTasks + loadTasks round-trip', {
  beforeEach: function () {
    localStorage.removeItem('todo-app:tasks');
  },
}, function () {
  QUnit.test('saved tasks survive a load round-trip', function (assert) {
    const tasks = [
      { id: '1', name: 'Buy milk', completed: false, createdAt: '2026-04-02T10:00:00.000Z' },
    ];
    TaskStore.saveTasks(tasks);
    assert.deepEqual(TaskStore.loadTasks(), tasks);
  });
});
