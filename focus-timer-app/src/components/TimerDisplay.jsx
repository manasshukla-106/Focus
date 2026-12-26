const pad = (value) => String(value).padStart(2, '0');

const TimerDisplay = ({ seconds, mode }) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  return (
    <div className="timer-display">
      <div className={`timer-mode ${mode}`}>{mode.toUpperCase()}</div>
      <div className="timer-value">
        {pad(h)}:{pad(m)}:{pad(s)}
      </div>
    </div>
  );
};

export default TimerDisplay;
