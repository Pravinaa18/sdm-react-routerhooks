import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard.jsx';

function Home({ tasks }) {
  const completedCount = tasks.filter((task) => task.completed).length;
  const remainingCount = tasks.length - completedCount;

  // Calculation for a simple progress bar in the overview.
  const progress = tasks.length === 0
    ? 0
    : Math.round((completedCount / tasks.length) * 100);

  return (
    <div className="container page">
      <section className="hero card">
        <span className="eyebrow">Dashboard Overview</span>
        <h1>Welcome to your React Dashboard 👋</h1>
        <p className="hero-text">
          A small, beginner-friendly multi-page app that shows how React hooks,
          client-side routing, and browser storage work together. Use the
          navigation above or the quick links below to explore.
        </p>
        <div className="hero-actions">
          <Link to="/tasks" className="btn btn-primary">Manage Tasks →</Link>
          <Link to="/about" className="btn btn-secondary">Learn About This App</Link>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>At a glance</h2>
          <p>Live numbers from your task list, saved in the browser.</p>
        </div>
        <div className="stats-grid">
          <StatCard
            icon="📋"
            label="Total Tasks"
            value={tasks.length}
            accent="blue"
            hint="All tasks in your list"
          />
          <StatCard
            icon="✅"
            label="Completed"
            value={completedCount}
            accent="green"
            hint="Tasks you have checked off"
          />
          <StatCard
            icon="⏳"
            label="Remaining"
            value={remainingCount}
            accent="amber"
            hint="Still waiting to be done"
          />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Progress</h2>
          <p>{completedCount} of {tasks.length} tasks completed ({progress}%)</p>
        </div>
        <div className="card progress-card">
          <div
            className="progress-track"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin="0"
            aria-valuemax="100"
            aria-label="Task completion progress"
          >
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <p className="progress-caption">
            {tasks.length === 0
              ? 'No tasks yet — head to the Tasks page to add your first one.'
              : progress === 100
                ? 'Nice work! All tasks are complete.'
                : 'Check off tasks on the Tasks page to fill this bar.'}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Explore the app</h2>
          <p>Every route renders a different page without reloading the browser.</p>
        </div>
        <div className="cards-grid">
          <Link to="/" className="card nav-card">
            <span className="nav-card-icon" aria-hidden="true">🏠</span>
            <h3>Home</h3>
            <p>Your dashboard overview, live stats, and quick links to every page.</p>
            <span className="nav-card-cta">Current page →</span>
          </Link>
          <Link to="/about" className="card nav-card">
            <span className="nav-card-icon" aria-hidden="true">ℹ️</span>
            <h3>About</h3>
            <p>What this project does, how it is structured, and the tools behind it.</p>
            <span className="nav-card-cta">Visit page →</span>
          </Link>
          <Link to="/tasks" className="card nav-card">
            <span className="nav-card-icon" aria-hidden="true">✅</span>
            <h3>Tasks</h3>
            <p>Add, complete, filter, and delete tasks. Everything is saved automatically.</p>
            <span className="nav-card-cta">Visit page →</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
