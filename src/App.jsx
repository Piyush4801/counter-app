import { useState } from 'react';
import './App.css';

const STEP_PRESETS = [1, 5, 10];
const MAX_HISTORY = 5;

function parseValidStep(rawValue) {
  const trimmed = rawValue.trim();
  if (!/^\d+$/.test(trimmed)) {
    return null;
  }
  const parsed = Number.parseInt(trimmed, 10);
  return Number.isSafeInteger(parsed) && parsed >= 1 ? parsed : null;
}

function App() {
  const [counter, setCounter] = useState({
    count: 0,
    history: [],
  });
  const [stepInput, setStepInput] = useState('1');

  const validStep = parseValidStep(stepInput);
  const isStepValid = validStep !== null;
  const isAtZero = counter.count === 0;

  const handleIncrement = () => {
    if (!isStepValid) return;

    setCounter((prev) => {
      const nextCount = prev.count + validStep;
      return {
        count: nextCount,
        history: [nextCount, ...prev.history].slice(0, MAX_HISTORY),
      };
    });
  };

  const handleDecrement = () => {
    if (!isStepValid || isAtZero) return;

    setCounter((prev) => {
      if (prev.count === 0) return prev;
      const nextCount = Math.max(0, prev.count - validStep);
      return {
        count: nextCount,
        history: [nextCount, ...prev.history].slice(0, MAX_HISTORY),
      };
    });
  };

  const handleReset = () => {
    if (isAtZero) return;

    setCounter((prev) => {
      if (prev.count === 0) return prev;
      return {
        count: 0,
        history: [0, ...prev.history].slice(0, MAX_HISTORY),
      };
    });
  };

  const handleClearHistory = () => {
    setCounter((prev) => ({
      ...prev,
      history: [],
    }));
  };

  const handleStepChange = (event) => {
    setStepInput(event.target.value);
  };

  const handleStepBlur = () => {
    if (!isStepValid) {
      setStepInput('1');
    }
  };

  return (
    <main className="app-shell">
      <section className="counter-card" aria-label="Counter Application">
        <header className="card-header">
          <h1 className="title">Counter App</h1>
          <p className="subtitle">Adjust the step size and track your last 5 values</p>
        </header>

        <div className="display-panel">
          <span className="display-label">Current Count</span>
          <div className="count-value" aria-live="polite">
            {counter.count}
          </div>
          <span className={`status-pill ${isAtZero ? 'status-zero' : 'status-active'}`}>
            {isAtZero ? 'Minimum reached (0)' : `Step: ${isStepValid ? validStep : '—'}`}
          </span>
        </div>

        <div className="controls-row" role="group" aria-label="Counter controls">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleDecrement}
            disabled={isAtZero || !isStepValid}
            aria-label="Decrease count"
          >
            −
          </button>

          <button
            type="button"
            className="btn btn-reset"
            onClick={handleReset}
            disabled={isAtZero}
          >
            Reset
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={handleIncrement}
            disabled={!isStepValid}
            aria-label="Increase count"
          >
            +
          </button>
        </div>

        <div className="step-section">
          <div className="step-header">
            <label htmlFor="step-input" className="section-label">
              Step Size
            </label>
            <div className="preset-group" role="group" aria-label="Step presets">
              {STEP_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={`preset-chip ${stepInput === String(preset) ? 'active' : ''}`}
                  onClick={() => setStepInput(String(preset))}
                >
                  +{preset}
                </button>
              ))}
            </div>
          </div>

          <input
            id="step-input"
            type="number"
            min="1"
            step="1"
            inputMode="numeric"
            value={stepInput}
            onChange={handleStepChange}
            onBlur={handleStepBlur}
            className={`step-input ${!isStepValid ? 'input-error' : ''}`}
            placeholder="Enter step (e.g. 1, 5, 10)"
            aria-invalid={!isStepValid}
          />

          {!isStepValid && (
            <p className="error-text" role="alert">
              Please enter a whole number of 1 or greater.
            </p>
          )}
        </div>

        <div className="history-section">
          <div className="history-header">
            <h2 className="section-label">History (Last {MAX_HISTORY})</h2>
            {counter.history.length > 0 && (
              <button
                type="button"
                className="clear-btn"
                onClick={handleClearHistory}
              >
                Clear
              </button>
            )}
          </div>

          {counter.history.length === 0 ? (
            <p className="history-empty">
              No changes yet. Click <strong>+</strong> to start counting.
            </p>
          ) : (
            <ol className="history-list">
              {counter.history.map((value, index) => (
                <li key={`${index}-${value}`} className="history-item">
                  <span className="history-meta">
                    {index === 0 ? 'Latest' : `#${counter.history.length - index}`}
                  </span>
                  <span className="history-value">{value}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
