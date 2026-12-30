# React Multi-Page Dashboard

A beginner-friendly React application built with **React 18**, **Vite**, and **React Router DOM**. It demonstrates multi-page navigation, reusable components, state management with hooks, and saving data in the browser with `localStorage` — without any extra UI libraries.

---

## Features

- **Three main pages + a 404 page**
  - `/` — **Home**: welcome message, live dashboard overview (task stats and progress bar), and navigation links to all pages.
  - `/about` — **About**: explains the app, lists project information and technologies, and shows the folder structure.
  - `/tasks` — **Tasks**: add, complete, filter, and delete tasks with a live task count.
  - `*` — **404 Not Found**: friendly fallback for unknown URLs.
- **Responsive UI**: sticky navbar with a mobile menu, card-based dashboard layout, clean typography, and consistent colors/spacing.
- **Persistent tasks**: tasks are saved to `localStorage` automatically and restored when the app starts.
- **Welcome message**: displayed on load using `useEffect`, auto-dismisses after 6 seconds (or click to close).

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm (included with Node.js)

### Installation

```bash
# 1. Go into the project folder
cd react-multi-page-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). Open it in your browser.

### Other commands

```bash
npm run build     # Create an optimized production build in dist/
npm run preview   # Preview the production build locally
```

### Deploying note

Because this app uses `BrowserRouter` (clean URLs like `/about`), your hosting
provider must serve `index.html` for all unknown paths (an SPA fallback).
Vite's dev server and `npm run preview` already do this. On static hosts such as
Netlify or Vercel, add a rewrite rule to `/index.html`; on Nginx, use
`try_files $uri $uri/ /index.html;`.

---

## Project Structure

```text
react-multi-page-dashboard/
├── index.html                 # HTML shell Vite loads
├── package.json               # Dependencies and scripts
├── vite.config.js             # Vite + React plugin configuration
├── README.md
└── src/
    ├── main.jsx               # Entry point; mounts <BrowserRouter>
    ├── App.jsx                # Routes, shared task state, useEffect hooks
    ├── index.css              # All global styles and responsive rules
    ├── components/
    │   ├── Layout.jsx         # Shared shell: Navbar, welcome banner, <Outlet />, Footer
    │   ├── Navbar.jsx         # Responsive navigation with active-link styling
    │   ├── WelcomeBanner.jsx  # Dismissible welcome message
    │   ├── Footer.jsx
    │   ├── StatCard.jsx       # Reusable dashboard stat card
    │   └── TaskItem.jsx       # Single task row (checkbox + delete button)
    └── pages/
        ├── Home.jsx           # Dashboard overview
        ├── About.jsx          # Project info and tech stack
        ├── Tasks.jsx          # Task management UI
        └── NotFound.jsx       # 404 page
```

---

## How React Hooks Are Used

### `useState` — managing changing data

`useState` gives a component a value that triggers a re-render when it changes.

| Location | State | Purpose |
| --- | --- | --- |
| `src/App.jsx` | `tasks` | The single source of truth for the task list, shared with Home and Tasks |
| `src/App.jsx` | `isLoaded` | Prevents saving an empty list before saved tasks finish loading |
| `src/App.jsx` | `showWelcome` | Controls the welcome banner |
| `src/components/Navbar.jsx` | `menuOpen` | Opens/closes the mobile navigation menu |
| `src/pages/Tasks.jsx` | `inputValue` | Controlled text input for new tasks |
| `src/pages/Tasks.jsx` | `filter` | Active filter tab (`All`, `Active`, `Completed`) |

Example (from `src/pages/Tasks.jsx`):

```jsx
const [inputValue, setInputValue] = useState('');

<input
  value={inputValue}
  onChange={(event) => setInputValue(event.target.value)}
/>
```

Because `value` is tied to state, React always knows what is in the input — this is called a **controlled component**. On submit, `handleSubmit` calls `event.preventDefault()` (so the page does not reload), passes the text to `addTask`, and clears the input.

Tasks are stored as objects:

```js
{ id: '1710000000000-abc12', text: 'Learn React Router', completed: false }
```

### `useEffect` — running side effects

`useEffect` runs code *after* React renders. All three effects live in `src/App.jsx` so task state can be shared across pages:

1. **Welcome message on load**

   ```jsx
   useEffect(() => {
     setShowWelcome(true);
     const timer = setTimeout(() => setShowWelcome(false), 6000);
     return () => clearTimeout(timer); // cleanup
   }, []);
   ```

   The empty dependency array `[]` means "run once when the app mounts". Returning a cleanup function clears the timer if the component unmounts.

2. **Load saved tasks when the app starts**

   ```jsx
   useEffect(() => {
     try {
       const savedTasks = localStorage.getItem('react-dashboard-tasks');
       if (savedTasks) {
         const parsed = JSON.parse(savedTasks);
         if (Array.isArray(parsed)) setTasks(parsed);
       }
     } catch (error) {
       console.error('Could not load saved tasks:', error);
     }
     setIsLoaded(true);
   }, []);
   ```

3. **Save tasks whenever they change**

   ```jsx
   useEffect(() => {
     if (!isLoaded) return;
     localStorage.setItem('react-dashboard-tasks', JSON.stringify(tasks));
   }, [tasks, isLoaded]);
   ```

   **Why `isLoaded`?** React effects run in order on the very first render. Without this guard, the save effect would write the initial `[]` to `localStorage` before the load effect's state update took effect, erasing saved tasks. Waiting for `isLoaded` guarantees we save only after loading has finished.

---

## How React Router Is Implemented

1. **`BrowserRouter` in `src/main.jsx`** wraps the whole app and uses the browser's History API (clean URLs like `/about` instead of `/#/about`).

2. **`Routes` and `Route` in `src/App.jsx`** match the current URL to a page:

   ```jsx
   <Routes>
     <Route path="/" element={<Layout ... />}>
       <Route index element={<Home tasks={tasks} />} />
       <Route path="about" element={<About />} />
       <Route path="tasks" element={<Tasks ... />} />
       <Route path="*" element={<NotFound />} />
     </Route>
   </Routes>
   ```

   This is a **nested route**: `Layout` renders around every page, and `<Outlet />` inside `Layout` displays whichever child route matched. `index` matches `/` exactly, and `*` is the catch-all 404 route.

3. **`NavLink` in `src/components/Navbar.jsx`** creates links and automatically tells you whether a link is active:

   ```jsx
   <NavLink
     to="/tasks"
     className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
   >
     Tasks
   </NavLink>
   ```

   `end` on the Home link ensures `/` is only active for the exact root URL.

4. **`Link`** is used for in-page buttons and cards (e.g. "Manage Tasks →", "Back to Home →") to navigate without a full page reload.

5. **Lifting state up**: `tasks` and the handler functions (`addTask`, `toggleTask`, `deleteTask`, `clearCompleted`) live in `App.jsx` and are passed down as props. This lets the Home page show live stats, the Navbar show the task-count badge, and the Tasks page edit the same list.

---

## Customization Ideas

- Add an "edit task" feature using a second `useState` for the task being edited.
- Add due dates or priority levels to each task object.
- Replace `localStorage` with a backend API inside the `useEffect` hooks.
- Add a dark/light theme toggle with `useState` and CSS variables.
- Persist the active filter tab or the welcome-banner dismissal.

---

## License

Free to use for learning and personal projects.
