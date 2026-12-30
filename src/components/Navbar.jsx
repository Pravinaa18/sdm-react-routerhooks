import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/tasks', label: 'Tasks' },
];

function Navbar({ taskCount }) {
  // useState controls the mobile dropdown menu.
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink
          to="/"
          className="brand"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark" aria-hidden="true">◆</span>
          <span>Dashboard<span className="brand-accent">.React</span></span>
        </NavLink>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-bar" />
          <span className="menu-bar" />
          <span className="menu-bar" />
        </button>

        <nav className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          {navItems.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              // NavLink automatically passes isActive based on the current URL.
              className={({ isActive }) =>
                `nav-link ${isActive ? 'nav-link-active' : ''}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {label}
              {to === '/tasks' && (
                <span className="nav-badge" aria-label={`${taskCount} tasks`}>
                  {taskCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
