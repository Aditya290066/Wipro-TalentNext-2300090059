import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const handleIncrement = () => {
    setCount((prev) => prev + step);
  };

  const handleDecrement = () => {
    setCount((prev) => Math.max(0, prev - step));
  };

  const handleReset = () => {
    setCount(0);
    setStep(1);
  };

  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <h1>Student Management System</h1>
          <p className="subtitle">Day 16 · Exercise 02 — Student Attendance Counter (useState)</p>
        </div>
      </header>

      <main className="container">
        <section className="card counter-card">
          <h2>Present Students Counter</h2>
          <p className="muted">
            Count stays non-negative (minimum 0). Current step size: <strong>{step}</strong>.
          </p>

          <div className="count-display" aria-live="polite">
            {count}
          </div>

          {count === 0 && (
            <p className="info-banner">Counter is at 0. Decrement will not go below zero.</p>
          )}

          <div className="step-control">
            <label htmlFor="stepSelect">Step size:</label>
            <select
              id="stepSelect"
              value={step}
              onChange={(e) => setStep(Number(e.target.value))}
            >
              <option value={1}>+ / - 1</option>
              <option value={2}>+ / - 2</option>
              <option value={5}>+ / - 5</option>
            </select>
          </div>

          <div className="btn-group">
            <button type="button" className="btn btn-primary" onClick={handleIncrement}>
              Increment (+{step})
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleDecrement}
              disabled={count === 0}
            >
              Decrement (-{step})
            </button>
            <button type="button" className="btn btn-outline" onClick={handleReset}>
              Reset
            </button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">Wipro TalentNext Phase 2 · React useState Counter Lab</div>
      </footer>
    </div>
  );
}

export default App;
