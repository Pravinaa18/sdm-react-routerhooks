import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Tasks from './pages/Tasks.jsx';
import NotFound from './pages/NotFound.jsx';

const STORAGE_KEY = 'react-dashboard-tasks';

function App() {
  // --- useState: store the tasks and UI state ---
  const [tasks, setTasks] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  // --- useEffect #1: show a welcome message when the application loads ---
  useEffect(() => {
    setShowWelcome(true);
    const timer = setTimeout(() => setShowWelcome(false), 6000);
    // Clean up the timer if the component unmounts before 6 seconds.
    return () => clearTimeout(timer);
  }, []);

  // --- useEffect #2: load previously saved tasks on startup ---
  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEY);
      if (savedTasks) {
        const parsed = JSON.parse(savedTasks);
        if (Array.isArray(parsed)) {
          setTasks(parsed);
        }
      }
    } catch (error) {
      console.error('Could not load saved tasks:', error);
    }
    // Tell the save effect that loading has finished.
    setIsLoaded(true);
  }, []);

  // --- useEffect #3: save tasks to localStorage whenever they change ---
  // The isLoaded guard prevents overwriting saved data with [] on first render.
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Could not save tasks:', error);
    }
  }, [tasks, isLoaded]);

  // --- Task handler functions (passed down to pages) ---
  const addTask = (text) => {
    const trimmedText = text.trim();
    if (!trimmedText) return;

    const newTask = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      text: trimmedText,
      completed: false,
    };
    setTasks((currentTasks) => [newTask, ...currentTasks]);
  };

  const toggleTask = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks((currentTasks) => currentTasks.filter((task) => !task.completed));
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout
            taskCount={tasks.length}
            showWelcome={showWelcome}
            onDismissWelcome={() => setShowWelcome(false)}
          />
        }
      >
        {/* index renders when the URL is exactly "/" */}
        <Route index element={<Home tasks={tasks} />} />
        <Route path="about" element={<About />} />
        <Route
          path="tasks"
          element={
            <Tasks
              tasks={tasks}
              onAddTask={addTask}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
              onClearCompleted={clearCompleted}
            />
          }
        />
        {/* "*" matches every unknown URL -> 404 page */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
