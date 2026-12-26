import { useState, useEffect, useRef, useCallback } from 'react';
import TimeInput from './components/TimeInput';
import CircularTimer from './components/CircularTimer';
import Controls from './components/Controls';
import Stats from './components/Stats';

const DEFAULT_FOCUS = { hours: 0, minutes: 25, seconds: 0 };
const DEFAULT_BREAK = { hours: 0, minutes: 5, seconds: 0 };

const getTodayKey = () => new Date().toISOString().split('T')[0];

const App = () => {
  const [mode, setMode] = useState('focus');
  const [timeLeft, setTimeLeft] = useState(
    DEFAULT_FOCUS.hours * 3600 + DEFAULT_FOCUS.minutes * 60 + DEFAULT_FOCUS.seconds
  );
  const [isRunning, setIsRunning] = useState(false);
  const [focusTime, setFocusTime] = useState({ ...DEFAULT_FOCUS });
  const [breakTime, setBreakTime] = useState({ ...DEFAULT_BREAK });
  const [sessionsToday, setSessionsToday] = useState(0);
  const [totalSecondsToday, setTotalSecondsToday] = useState(0);
  const [focusError, setFocusError] = useState('');
  const [breakError, setBreakError] = useState('');
  const [lastDate, setLastDate] = useState(getTodayKey());

  const intervalRef = useRef(null);
  const audioCtxRef = useRef(null);
  const isFocusModeRef = useRef(mode === 'focus');
  const sessionCompletedRef = useRef(false);

  const totalConfigured =
    mode === 'focus'
      ? focusTime.hours * 3600 + focusTime.minutes * 60 + focusTime.seconds
      : breakTime.hours * 3600 + breakTime.minutes * 60 + breakTime.seconds;

  // 3-second continuous beep sound using Web Audio API
  const playLongBeep = useCallback(() => {
    try {
      const ctx =
        audioCtxRef.current ||
        new (window.AudioContext || window.webkitAudioContext)();
      audioCtxRef.current = ctx;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now); // A4 note

      // Pulse the beep for 3 seconds
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.setValueAtTime(0, now + 0.5);
      gain.gain.setValueAtTime(0.15, now + 1.0);
      gain.gain.setValueAtTime(0, now + 1.5);
      gain.gain.setValueAtTime(0.15, now + 2.0);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 3.0);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 3.0);
    } catch {
      // Audio playback blocked or not supported
    }
  }, []);

  // Reset daily stats on date change
  useEffect(() => {
    const today = getTodayKey();
    if (lastDate !== today) {
      setSessionsToday(0);
      setTotalSecondsToday(0);
      setLastDate(today);
    }
  }, [lastDate]);

  // Countdown timer
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, timeLeft]);

  // Handle timer completion (stop, beep, stats)
  useEffect(() => {
    if (timeLeft === 0 && !sessionCompletedRef.current && totalConfigured > 0) {
      setIsRunning(false);
      sessionCompletedRef.current = true;
      playLongBeep();
      if (isFocusModeRef.current) {
        setSessionsToday((prev) => prev + 1);
        setTotalSecondsToday((prev) => prev + totalConfigured);
      }
    }
  }, [timeLeft, totalConfigured, playLongBeep, isFocusModeRef.current]);

  const validateTime = (time) => {
    const total = time.hours * 3600 + time.minutes * 60 + time.seconds;
    if (total === 0) return 'Timer cannot be set to 00:00:00';
    if (time.minutes >= 60 || time.seconds >= 60) return 'Minutes and seconds must be less than 60';
    return '';
  };

  const startTimer = () => {
    const currentTime = mode === 'focus' ? focusTime : breakTime;
    const error = validateTime(currentTime);
    if (mode === 'focus') setFocusError(error);
    else setBreakError(error);
    if (error) return;

    if (timeLeft === 0 || sessionCompletedRef.current) {
      setTimeLeft(totalConfigured);
    }

    isFocusModeRef.current = mode === 'focus';
    sessionCompletedRef.current = false;
    setIsRunning(true);
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    sessionCompletedRef.current = false;
    setTimeLeft(totalConfigured);
  };

  const switchMode = (newMode) => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    sessionCompletedRef.current = false;
    setMode(newMode);
    const target = newMode === 'focus' ? focusTime : breakTime;
    setTimeLeft(target.hours * 3600 + target.minutes * 60 + target.seconds);
    if (newMode === 'focus') setFocusError('');
    else setBreakError('');
  };

  const handleFocusTimeChange = (time) => {
    setFocusTime(time);
    setFocusError('');
    if (mode === 'focus' && !isRunning && timeLeft === totalConfigured) {
      setTimeLeft(time.hours * 3600 + time.minutes * 60 + time.seconds);
    }
  };

  const handleBreakTimeChange = (time) => {
    setBreakTime(time);
    setBreakError('');
    if (mode === 'break' && !isRunning && timeLeft === totalConfigured) {
      setTimeLeft(time.hours * 3600 + time.minutes * 60 + time.seconds);
    }
  };

  const hasValidTime = totalConfigured > 0;
  const isFinished = !isRunning && timeLeft === 0 && hasValidTime;

  return (
    <div className="app">
      <header className="app-header">
        <h1>FOCUS</h1>
        <p className="app-subtitle">Pomodoro Study Timer</p>
      </header>

      <div className="timer-container">
        <CircularTimer
          seconds={timeLeft}
          totalSeconds={totalConfigured}
          mode={mode}
        />

        <div className="mode-toggle">
          <button
            type="button"
            className={`mode-btn ${mode === 'focus' ? 'active' : ''}`}
            onClick={() => switchMode('focus')}
          >
            Focus
          </button>
          <button
            type="button"
            className={`mode-btn ${mode === 'break' ? 'active' : ''}`}
            onClick={() => switchMode('break')}
          >
            Break
          </button>
        </div>

        <TimeInput
          label="Focus Timer"
          hours={focusTime.hours}
          minutes={focusTime.minutes}
          seconds={focusTime.seconds}
          onChange={handleFocusTimeChange}
          error={focusError}
        />

        <TimeInput
          label="Break Timer"
          hours={breakTime.hours}
          minutes={breakTime.minutes}
          seconds={breakTime.seconds}
          onChange={handleBreakTimeChange}
          error={breakError}
        />

        <Stats
          sessionsToday={sessionsToday}
          totalSecondsToday={totalSecondsToday}
        />

        <Controls
          isRunning={isRunning}
          onStart={startTimer}
          onPause={pauseTimer}
          onReset={resetTimer}
          isFinished={isFinished}
          hasTime={hasValidTime}
        />
      </div>

      <footer className="app-footer">
        FOCUS &bull; Built for placement &amp; exam preparation
      </footer>
    </div>
  );
};

export default App;
