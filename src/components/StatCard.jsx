function StatCard({ icon, label, value, accent = 'blue', hint }) {
  return (
    <div className={`card stat-card stat-${accent}`}>
      <div className="stat-top">
        <span className="stat-icon" aria-hidden="true">{icon}</span>
        <span className="stat-label">{label}</span>
      </div>
      <p className="stat-value">{value}</p>
      {hint && <p className="stat-hint">{hint}</p>}
    </div>
  );
}

export default StatCard;
