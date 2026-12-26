const Stats = ({ sessionsToday, totalSecondsToday }) => {
  const pad = (value) => String(value).padStart(2, '0');
  const h = Math.floor(totalSecondsToday / 3600);
  const m = Math.floor((totalSecondsToday % 3600) / 60);
  const s = totalSecondsToday % 60;

  const displayTime = h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;

  return (
    <div className="stats-card">
      <div className="stats-row">
        <div className="stat-item">
          <div className="stat-value">{sessionsToday}</div>
          <div className="stat-label">Sessions Today</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{displayTime}</div>
          <div className="stat-label">Focus Time Today</div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
