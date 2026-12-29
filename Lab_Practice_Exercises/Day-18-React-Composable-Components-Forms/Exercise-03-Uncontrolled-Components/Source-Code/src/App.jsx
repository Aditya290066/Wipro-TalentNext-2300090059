import { useRef, useState } from 'react';
import './App.css';

function App() {
  const nameRef = useRef(null);
  const rollRef = useRef(null);
  const emailRef = useRef(null);
  const departmentRef = useRef(null);
  const genderRef = useRef(null);
  const renderCountRef = useRef(0);

  const [submittedStudent, setSubmittedStudent] = useState(null);
  renderCountRef.current += 1;

  const handleSubmit = (event) => {
    event.preventDefault();

    const data = {
      name: nameRef.current.value.trim(),
      rollNumber: rollRef.current.value.trim(),
      email: emailRef.current.value.trim(),
      department: departmentRef.current.value,
      gender: genderRef.current.value,
    };

    setSubmittedStudent(data);
  };

  const handleReset = () => {
    nameRef.current.value = '';
    rollRef.current.value = '';
    emailRef.current.value = '';
    departmentRef.current.value = 'Computer Science';
    genderRef.current.value = 'Male';
    nameRef.current.focus();
  };

  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <h1>Student Management System</h1>
          <p className="subtitle">
            Day 18 · Exercise 03 — Uncontrolled Components (useRef on Submit)
          </p>
        </div>
      </header>

      <main className="container">
        <div className="two-col">
          <section className="card">
            <div className="render-badge">Render count: {renderCountRef.current}</div>
            <h2>Uncontrolled Registration Form</h2>
            <p className="muted">
              Values live inside the DOM and are read only once via <code>useRef</code> when you
              click Submit. Typing causes zero re-renders.
            </p>

            <form className="form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Student Name</label>
                <input id="name" ref={nameRef} type="text" placeholder="Enter full name" required />
              </div>

              <div className="form-group">
                <label htmlFor="rollNumber">Roll Number</label>
                <input
                  id="rollNumber"
                  ref={rollRef}
                  type="text"
                  placeholder="e.g., CS2024001"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  ref={emailRef}
                  type="email"
                  placeholder="student@example.edu"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="department">Department</label>
                <select id="department" ref={departmentRef} defaultValue="Computer Science">
                  <option value="Computer Science">Computer Science</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Mechanical">Mechanical</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="gender">Gender</label>
                <select id="gender" ref={genderRef} defaultValue="Male">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="btn-row">
                <button type="submit" className="btn btn-primary">
                  Read Refs &amp; Submit
                </button>
                <button type="button" className="btn btn-outline" onClick={handleReset}>
                  Clear Inputs
                </button>
              </div>
            </form>
          </section>

          <section className="card">
            <h2>Values Read on Submit</h2>
            {!submittedStudent ? (
              <p className="empty-state">
                Fill out the form and click &ldquo;Read Refs &amp; Submit&rdquo;. Values are not
                stored in React state while typing.
              </p>
            ) : (
              <dl className="details-list">
                <div className="detail-row">
                  <dt>Name</dt>
                  <dd>{submittedStudent.name}</dd>
                </div>
                <div className="detail-row">
                  <dt>Roll Number</dt>
                  <dd>{submittedStudent.rollNumber}</dd>
                </div>
                <div className="detail-row">
                  <dt>Email</dt>
                  <dd>{submittedStudent.email}</dd>
                </div>
                <div className="detail-row">
                  <dt>Department</dt>
                  <dd>{submittedStudent.department}</dd>
                </div>
                <div className="detail-row">
                  <dt>Gender</dt>
                  <dd>{submittedStudent.gender}</dd>
                </div>
              </dl>
            )}
          </section>
        </div>
      </main>

      <footer className="footer">
        <div className="container">Wipro TalentNext Phase 2 · Uncontrolled Forms Lab</div>
      </footer>
    </div>
  );
}

export default App;
