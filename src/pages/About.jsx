import { Link } from 'react-router-dom';

const technologies = [
  {
    name: 'React 18',
    icon: '⚛️',
    description: 'Builds the user interface with components and hooks (useState, useEffect).',
  },
  {
    name: 'Vite',
    icon: '⚡',
    description: 'Fast development server and production bundler with instant hot reload.',
  },
  {
    name: 'React Router DOM',
    icon: '🧭',
    description: 'Handles client-side navigation, routes, active links, and the 404 page.',
  },
  {
    name: 'Plain CSS',
    icon: '🎨',
    description: 'Responsive dashboard styling with CSS variables, Grid, and Flexbox.',
  },
  {
    name: 'localStorage',
    icon: '💾',
    description: 'Browser storage that keeps your tasks even after refreshing the page.',
  },
  {
    name: 'JavaScript (JSX)',
    icon: '📦',
    description: 'Modern ES modules and JSX — no TypeScript or extra UI libraries needed.',
  },
];

const projectFacts = [
  { label: 'Project name', value: 'React Multi-Page Dashboard' },
  { label: 'Pages', value: 'Home, About, Tasks, 404 Not Found' },
  { label: 'Routes', value: '/, /about, /tasks, *' },
  { label: 'State', value: 'React useState + useEffect' },
  { label: 'Persistence', value: 'window.localStorage' },
  { label: 'Styling', value: 'Responsive plain CSS' },
];

function About() {
  return (
    <div className="container page">
      <section className="page-intro">
        <span className="eyebrow">About the project</span>
        <h1>Learn React by building something useful</h1>
        <p className="lead">
          React Multi-Page Dashboard is a starter project designed for beginners.
          It combines the essentials of a real React application — multiple pages,
          reusable components, state management, side effects, and persistent data —
          without any unnecessary libraries or complex setup.
        </p>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>What this app does</h2>
        </div>
        <div className="card prose-card">
          <p>
            The <strong>Home</strong> page welcomes you and gives a live overview of
            your tasks, including total, completed, and remaining counts plus a
            progress bar. The <strong>About</strong> page (this one) explains the
            application and its tech stack. The <strong>Tasks</strong> page lets you
            add new tasks, mark them as done, filter them, and delete them.
          </p>
          <p>
            Every task is automatically written to <code>localStorage</code> using{' '}
            <code>useEffect</code>, and loaded back when the app starts — so your
            list survives a page refresh. Navigation between pages is handled by{' '}
            <code>BrowserRouter</code>, <code>Routes</code>, <code>Route</code>, and{' '}
            <code>NavLink</code>, which highlights the page you are currently on.
            Visiting an unknown URL shows a friendly 404 page.
          </p>
          <Link to="/tasks" className="btn btn-primary">Try the Tasks page →</Link>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Project information</h2>
        </div>
        <div className="card facts-card">
          {projectFacts.map(({ label, value }) => (
            <div className="fact-row" key={label}>
              <span className="fact-label">{label}</span>
              <span className="fact-value">{value}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Technologies used</h2>
        </div>
        <div className="cards-grid tech-grid">
          {technologies.map(({ name, icon, description }) => (
            <div className="card tech-card" key={name}>
              <span className="tech-icon" aria-hidden="true">{icon}</span>
              <h3>{name}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Project structure</h2>
        </div>
        <div className="card code-card">
          <pre><code>{`src/
├── main.jsx          # Entry point + BrowserRouter
├── App.jsx           # Routes, shared task state, effects
├── index.css         # Global styles and responsive design
├── components/
│   ├── Layout.jsx         # Shared page shell
│   ├── Navbar.jsx         # Responsive navigation
│   ├── WelcomeBanner.jsx  # Welcome message
│   ├── Footer.jsx
│   ├── StatCard.jsx
│   └── TaskItem.jsx
└── pages/
    ├── Home.jsx
    ├── About.jsx
    ├── Tasks.jsx
    └── NotFound.jsx`}</code></pre>
        </div>
      </section>
    </div>
  );
}

export default About;
