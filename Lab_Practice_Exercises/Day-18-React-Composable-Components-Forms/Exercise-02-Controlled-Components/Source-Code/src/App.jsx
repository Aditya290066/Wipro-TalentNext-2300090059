import { useState } from 'react';
import './App.css';

const INITIAL_FORM = {
  name: '',
  rollNumber: '',
  email: '',
  department: 'Computer Science',
  gender: 'Male',
};

function App() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submittedMessage, setSubmittedMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSubmittedMessage('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedMessage(`Controlled form submitted for ${formData.name || 'Student'}.`);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setSubmittedMessage('');
  };

  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <h1>Student Management System</h1>
          <p className="subtitle">
            Day 18 · Exercise 02 — Controlled Components (useState + Live Preview)
          </p>
        </div>
      </header>

      <main className="container">
        <div className="two-col">
          <section className="card">
            <h2>Controlled Registration Form</h2>
            <p className="muted">
              Every field's value is bound to React state (<code>formData</code>) and updated on
              each <code>onChange</code> event.
            </p>

            <form className="form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Student Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="rollNumber">Roll Number</label>
                <input
                  id="rollNumber"
                  name="rollNumber"
                  type="text"
                  placeholder="e.g., CS2024001"
                  value={formData.rollNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="student@example.edu"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="department">Department</label>
                <select
                  id="department"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                >
                  <option value="Computer Science">Computer Science</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Mechanical">Mechanical</option>
                </select>
              </div>

              <fieldset className="form-group radio-fieldset">
                <legend>Gender</legend>
                <div className="radio-group">
                  {['Male', 'Female', 'Other'].map((option) => (
                    <label className="radio-label" key={option}>
                      <input
                        type="radio"
                        name="gender"
                        value={option}
                        checked={formData.gender === option}
                        onChange={handleChange}
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="btn-row">
                <button type="submit" className="btn btn-primary">
                  Submit
                </button>
                <button type="button" className="btn btn-outline" onClick={handleReset}>
                  Reset State
                </button>
              </div>
            </form>

            {submittedMessage && <div className="success-banner">{submittedMessage}</div>}
          </section>

          <section className="card">
            <h2>Live React State Preview</h2>
            <p className="muted">
              This panel mirrors <code>formData</code> in real time as you type or select options.
            </p>
            <dl className="details-list">
              <div className="detail-row">
                <dt>Name</dt>
                <dd>{formData.name || '—'}</dd>
              </div>
              <div className="detail-row">
                <dt>Roll Number</dt>
                <dd>{formData.rollNumber || '—'}</dd>
              </div>
              <div className="detail-row">
                <dt>Email</dt>
                <dd>{formData.email || '—'}</dd>
              </div>
              <div className="detail-row">
                <dt>Department</dt>
                <dd>{formData.department}</dd>
              </div>
              <div className="detail-row">
                <dt>Gender</dt>
                <dd>{formData.gender}</dd>
              </div>
            </dl>
            <pre className="json-preview">{JSON.stringify(formData, null, 2)}</pre>
          </section>
        </div>
      </main>

      <footer className="footer">
        <div className="container">Wipro TalentNext Phase 2 · Controlled Forms Lab</div>
      </footer>
    </div>
  );
}

export default App;
