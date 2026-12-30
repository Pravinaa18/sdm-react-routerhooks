import { useState } from 'react';
import TaskItem from '../components/TaskItem.jsx';

const filters = ['All', 'Active', 'Completed'];

function Tasks({ tasks, onAddTask, onToggleTask, onDeleteTask, onClearCompleted }) {
  // useState manages the form input and the active filter tab.
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('All');

  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'Active') return !task.completed;
    if (filter === 'Completed') return task.completed;
    return true;
  });

  const handleSubmit = (event) => {
    event.preventDefault(); // Stop the browser from reloading the page.
    onAddTask(inputValue);
    setInputValue('');
  };

  return (
    <div className="container page">
      <section className="page-intro">
        <span className="eyebrow">Task manager</span>
        <h1>Your Tasks ✅</h1>
        <p className="lead">
          Add a task below, check it off when finished, or remove it. Your list is
          saved automatically in this browser.
        </p>
      </section>

      <section className="tasks-layout">
        <div className="card add-task-card">
          <h2>Add a new task</h2>
          <form className="task-form" onSubmit={handleSubmit}>
            <label htmlFor="task-input" className="sr-only">New task</label>
            <input
              id="task-input"
              type="text"
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              placeholder="e.g. Learn React Router"
              maxLength={120}
              autoComplete="off"
            />
            <button type="submit" className="btn btn-primary">
              Add Task
            </button>
          </form>
          <p className="form-hint">Press Enter or click “Add Task” to save.</p>
        </div>

        <div className="card task-list-card">
          <div className="task-list-header">
            <div>
              <h2>Task List</h2>
              <p className="task-summary">
                <strong>{tasks.length}</strong> total ·{' '}
                <strong>{activeCount}</strong> active ·{' '}
                <strong>{completedCount}</strong> completed
              </p>
            </div>
            {completedCount > 0 && (
              <button
                type="button"
                className="btn btn-text"
                onClick={onClearCompleted}
              >
                Clear completed
              </button>
            )}
          </div>

          <div className="filter-tabs" role="group" aria-label="Filter tasks">
            {filters.map((name) => (
              <button
                key={name}
                type="button"
                className={`filter-tab ${filter === name ? 'filter-tab-active' : ''}`}
                onClick={() => setFilter(name)}
              >
                {name}
                <span className="filter-count">
                  {name === 'All' ? tasks.length : name === 'Active' ? activeCount : completedCount}
                </span>
              </button>
            ))}
          </div>

          {visibleTasks.length > 0 ? (
            <ul className="task-list">
              {visibleTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={onToggleTask}
                  onDelete={onDeleteTask}
                />
              ))}
            </ul>
          ) : (
            <div className="empty-state">
              <span className="empty-icon" aria-hidden="true">📝</span>
              <h3>{tasks.length === 0 ? 'No tasks yet' : `No ${filter.toLowerCase()} tasks`}</h3>
              <p>
                {tasks.length === 0
                  ? 'Add your first task above to get started.'
                  : 'Try switching to another filter or add a new task.'}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Tasks;
