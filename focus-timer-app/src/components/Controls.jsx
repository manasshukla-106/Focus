const Controls = ({ isRunning, onStart, onPause, onReset, isFinished, hasTime }) => {
  // Label for the primary button
  const label = isRunning ? 'Pause' : isFinished ? 'Restart' : 'Start';

  // Primary button handler - toggles between Start/Pause/Restart
  const handlePrimary = () => {
    if (isRunning) onPause();
    else onStart();
  };

  return (
    <div className="controls">
      <button
        type="button"
        className={`btn btn-primary ${!hasTime ? 'btn-disabled' : ''}`}
        onClick={handlePrimary}
        disabled={!hasTime}
      >
        {label}
      </button>
      <button type="button" className="btn btn-secondary reset-btn" onClick={onReset}>
        Reset
      </button>
    </div>
  );
};

export default Controls;
