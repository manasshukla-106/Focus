import { useState } from 'react';

const pad = (value) => String(value).padStart(2, '0');

const TimeInput = ({
  label,
  hours,
  minutes,
  seconds,
  onChange,
  error,
}) => {
  const [localHours, setLocalHours] = useState(String(hours).padStart(2, '0'));
  const [localMinutes, setLocalMinutes] = useState(
    String(minutes).padStart(2, '0')
  );
  const [localSeconds, setLocalSeconds] = useState(
    String(seconds).padStart(2, '0')
  );

  const handleHoursChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 2) value = value.slice(0, 2);
    setLocalHours(value);
    onChange({ hours: Number(value) || 0, minutes: Number(localMinutes) || 0, seconds: Number(localSeconds) || 0 });
  };

  const handleMinutesChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 2) value = value.slice(0, 2);
    setLocalMinutes(value);
    onChange({ hours: Number(localHours) || 0, minutes: Number(value) || 0, seconds: Number(localSeconds) || 0 });
  };

  const handleSecondsChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 2) value = value.slice(0, 2);
    setLocalSeconds(value);
    onChange({ hours: Number(localHours) || 0, minutes: Number(localMinutes) || 0, seconds: Number(value) || 0 });
  };

  const clearAll = () => {
    setLocalHours('00');
    setLocalMinutes('00');
    setLocalSeconds('00');
    onChange({ hours: 0, minutes: 0, seconds: 0 });
  };

  const totalSeconds =
    Number(localHours) * 3600 + Number(localMinutes) * 60 + Number(localSeconds);

  return (
    <div className="time-input-card">
      <div className="time-input-header">
        <span className="time-input-label">{label}</span>
        <button
          type="button"
          className="clear-btn"
          onClick={clearAll}
          title="Clear all values"
        >
          ✕
        </button>
      </div>
      <div className="time-inputs">
        <input
          type="text"
          maxLength="2"
          value={localHours}
          onChange={handleHoursChange}
          placeholder="00"
          aria-label="Hours"
        />
        <span className="separator">:</span>
        <input
          type="text"
          maxLength="2"
          value={localMinutes}
          onChange={handleMinutesChange}
          placeholder="00"
          aria-label="Minutes"
        />
        <span className="separator">:</span>
        <input
          type="text"
          maxLength="2"
          value={localSeconds}
          onChange={handleSecondsChange}
          placeholder="00"
          aria-label="Seconds"
        />
      </div>
      {error && <div className="validation-error">{error}</div>}
      <div className="total-hint">
        {`Total: ${pad(Math.floor(totalSeconds / 3600))}:${pad(
          Math.floor((totalSeconds % 3600) / 60)
        )}:${pad(totalSeconds % 60)}`}
      </div>
    </div>
  );
};

export default TimeInput;
