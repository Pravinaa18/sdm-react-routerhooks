import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import WelcomeBanner from './WelcomeBanner.jsx';
import Footer from './Footer.jsx';

// Layout wraps every page so the navbar, welcome banner, and footer
// stay visible while <Outlet /> swaps in the matching route's page.
function Layout({ taskCount, showWelcome, onDismissWelcome }) {
  return (
    <div className="app-shell">
      <Navbar taskCount={taskCount} />
      {showWelcome && <WelcomeBanner onDismiss={onDismissWelcome} />}
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
