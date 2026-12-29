import { useRef, useState } from 'react';
import './App.css';

function App() {
  const inputRef = useRef(null);
  const noticeBoxRef = useRef(null);
  const renderCountRef = useRef(0);

  const [readValue, setReadValue] = useState('');
  const [highlighted, setHighlighted] = useState(false);

  renderCountRef.current += 1;

  // (a) Focus the input field
  const handleFocusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  // (b) Read input value directly from DOM without controlled state on every keystroke
  const handleReadValue = () => {
    if (inputRef.current) {
      setReadValue(inputRef.current.value || '(empty)');
    }
  };

  // (c) Directly access and highlight a DOM element
  const handleToggleHighlight = () => {
    if (noticeBoxRef.current) {
      const next = !highlighted;
      noticeBoxRef.current.style.backgroundColor = next ? '#fef9c3' : '#f9fafb';
      noticeBoxRef.current.style.borderColor = next ? '#eab308' : '#dce2ea';
      noticeBoxRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setHighlighted(next);
    }
  };

  const handleClearInput = () => {
    if (inputRef.current) {
      inputRef.current.value = '';
      inputRef.current.focus();
    }
    setReadValue('');
  };

  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <h1>Student Management System</h1>
          <p className="subtitle">Day 17 · Exercise 02 — DOM Access with useRef</p>
        </div>
      </header>

      <main className="container">
        <section className="card">
          <div className="render-badge">Component renders so far: {renderCountRef.current}</div>
          <h2>Three Practical Uses of <code>useRef</code></h2>
          <p className="muted">
            Typing into the input below does <strong>not</strong> re-render the component because
            it uses an uncontrolled <code>useRef</code> instead of <code>useState</code>.
          </p>

          <div className="form-group">
            <label htmlFor="rollInput">Student Roll Number (Uncontrolled Input)</label>
            <input
              id="rollInput"
              ref={inputRef}
              type="text"
              placeholder="e.g., CS2024001 (typing causes 0 re-renders)"
            />
          </div>

          <div className="btn-row">
            <button type="button" className="btn btn-primary" onClick={handleFocusInput}>
              (a) Focus Input
            </button>
            <button type="button" className="btn btn-secondary" onClick={handleReadValue}>
              (b) Read Input Value
            </button>
            <button type="button" className="btn btn-outline" onClick={handleClearInput}>
              Clear &amp; Focus
            </button>
          </div>

          <div className="readout">
            <span>Last read value from <code>inputRef.current.value</code>:</span>
            <strong>{readValue || 'Click "Read Input Value" to inspect'}</strong>
          </div>
        </section>

        <section className="card">
          <h2>(c) Direct DOM Element Highlight</h2>
          <p className="muted">
            Clicking the button accesses the notice box DOM node via <code>noticeBoxRef</code> and
            updates its style directly.
          </p>
          <div ref={noticeBoxRef} className="notice-box">
            <strong>Academic Notice:</strong> Final React practical submissions are due by Friday
            5:00 PM. Verify all builds before submission.
          </div>
          <button type="button" className="btn btn-primary" onClick={handleToggleHighlight}>
            {highlighted ? 'Remove Highlight' : 'Highlight Notice Box'}
          </button>
        </section>
      </main>

      <footer className="footer">
        <div className="container">Wipro TalentNext Phase 2 · React useRef Lab</div>
      </footer>
    </div>
  );
}

export default App;
