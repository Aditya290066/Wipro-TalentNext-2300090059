import { useState } from 'react';
import './App.css';

function App() {
  const [studentName, setStudentName] = useState('');
  const [course, setCourse] = useState('React JS');
  const [note, setNote] = useState('');
  const [entries, setEntries] = useState([
    { id: 1, studentName: 'Aarav Sharma', course: 'React JS', note: 'Completed Day 16 lab' },
  ]);
  const [statusMessage, setStatusMessage] = useState('');

  // onChange handler
  const handleInputChange = (setter, label) => (event) => {
    setter(event.target.value);
    setStatusMessage(`Typing in ${label} (onChange event fired)`);
  };

  // onSubmit handler
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!studentName.trim()) {
      setStatusMessage('Please enter a student name before submitting.');
      return;
    }

    const newEntry = {
      id: Date.now(),
      studentName: studentName.trim(),
      course,
      note: note.trim() || 'Quick enrollment recorded',
    };

    setEntries((prev) => [newEntry, ...prev]);
    setStudentName('');
    setNote('');
    setStatusMessage(`Submitted enrollment for ${newEntry.studentName} (onSubmit event fired)`);
  };

  // onClick handler
  const handleDelete = (id, name) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
    setStatusMessage(`Removed note for ${name} (onClick event fired)`);
  };

  const handleClearAll = () => {
    setEntries([]);
    setStatusMessage('Cleared all quick notes (onClick event fired)');
  };

  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <h1>Student Management System</h1>
          <p className="subtitle">
            Day 17 · Exercise 01 — Event Handling (onClick, onChange, onSubmit)
          </p>
        </div>
      </header>

      <main className="container">
        {statusMessage && <div className="event-banner">{statusMessage}</div>}

        <div className="two-col">
          <section className="card">
            <h2>Quick Enrollment / Student Note</h2>
            <form className="form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="studentName">Student Name</label>
                <input
                  id="studentName"
                  type="text"
                  placeholder="Enter student name"
                  value={studentName}
                  onChange={handleInputChange(setStudentName, 'Student Name')}
                />
              </div>

              <div className="form-group">
                <label htmlFor="course">Course</label>
                <select
                  id="course"
                  value={course}
                  onChange={handleInputChange(setCourse, 'Course')}
                >
                  <option value="React JS">React JS</option>
                  <option value="Spring Boot">Spring Boot</option>
                  <option value="TypeScript">TypeScript</option>
                  <option value="Angular">Angular</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="note">Quick Note</label>
                <textarea
                  id="note"
                  rows="3"
                  placeholder="Optional enrollment remark..."
                  value={note}
                  onChange={handleInputChange(setNote, 'Quick Note')}
                />
              </div>

              <div className="btn-row">
                <button type="submit" className="btn btn-primary">
                  Add Entry (onSubmit)
                </button>
                <button type="button" className="btn btn-outline" onClick={handleClearAll}>
                  Clear All (onClick)
                </button>
              </div>
            </form>
          </section>

          <section className="card">
            <h2>Saved Entries ({entries.length})</h2>
            {entries.length === 0 ? (
              <p className="empty-state">No entries yet. Use the form to add one.</p>
            ) : (
              <ul className="entries-list">
                {entries.map((entry) => (
                  <li key={entry.id} className="entry-item">
                    <div>
                      <strong>{entry.studentName}</strong>
                      <span className="badge">{entry.course}</span>
                      <p className="note-text">{entry.note}</p>
                    </div>
                    <button
                      type="button"
                      className="btn-remove"
                      onClick={() => handleDelete(entry.id, entry.studentName)}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>

      <footer className="footer">
        <div className="container">Wipro TalentNext Phase 2 · React Event Handling Lab</div>
      </footer>
    </div>
  );
}

export default App;
