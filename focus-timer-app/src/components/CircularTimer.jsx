import { useMemo } from 'react';

const pad = (value) => String(value).padStart(2, '0');

const CircularTimer = ({ seconds, totalSeconds, mode }) => {
  const size = 280;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;

  const progress = useMemo(() => {
    if (!totalSeconds || totalSeconds <= 0) return 0;
    const elapsed = totalSeconds - seconds;
    return Math.max(0, Math.min(1, elapsed / totalSeconds));
  }, [seconds, totalSeconds]);

  const strokeDashoffset = circumference * (1 - progress);

  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  return (
    <div className="circular-timer-wrapper">
      <svg width={size} height={size} className="timer-svg">
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke={mode === 'focus' ? '#22d3ee' : '#f472b6'}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{
            transition: progress === 0 || progress === 1 ? 'none' : 'stroke-dashoffset 0.2s linear',
          }}
        />
      </svg>
      <div className="timer-inner-content">
        <span className={`timer-mode-badge ${mode}`}>{mode.toUpperCase()}</span>
        <div className="timer-digital">
          {pad(h)}:{pad(m)}:{pad(s)}
        </div>
      </div>
    </div>
  );
};

export default CircularTimer;
