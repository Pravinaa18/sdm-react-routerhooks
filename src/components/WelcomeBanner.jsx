function WelcomeBanner({ onDismiss }) {
  return (
    <div className="welcome-banner" role="status">
      <div className="container welcome-banner-inner">
        <span className="welcome-icon" aria-hidden="true">👋</span>
        <p>
          <strong>Welcome to React Multi-Page Dashboard!</strong>{' '}
          Explore the pages, add a task, and watch it persist after a refresh.
        </p>
        <button
          type="button"
          className="welcome-dismiss"
          onClick={onDismiss}
          aria-label="Dismiss welcome message"
        >
          ×
        </button>
      </div>
    </div>
  );
}

export default WelcomeBanner;
