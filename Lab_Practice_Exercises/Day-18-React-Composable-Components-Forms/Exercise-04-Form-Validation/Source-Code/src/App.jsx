import { useState } from 'react';
import './App.css';

const INITIAL_FORM = {
  name: '',
  rollNumber: '',
  email: '',
  department: '',
  gender: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ROLL_REGEX = /^[A-Za-z0-9]{5,15}$/;

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Student name is required.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Student name must be at least 2 characters.';
  }

  if (!values.rollNumber.trim()) {
    errors.rollNumber = 'Roll number is required.';
  } else if (!ROLL_REGEX.test(values.rollNumber.trim())) {
    errors.rollNumber = 'Roll number must be 5–15 alphanumeric characters (no spaces/symbols).';
  }

  if (!values.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (e.g., name@domain.edu).';
  }

  if (!values.department) {
    errors.department = 'Please select a department.';
  }

  if (!values.gender) {
    errors.gender = 'Please select a gender.';
  }

  return errors;
}

function App() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    setSuccessMsg('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSuccessMsg('');
      return;
    }

    setSuccessMsg(
      `Validation passed! ${formData.name.trim()} (${formData.rollNumber.trim().toUpperCase()}) is valid.`
    );
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSuccessMsg('');
  };

  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <h1>Student Management System</h1>
          <p className="subtitle">Day 18 · Exercise 04 — Client-Side Form Validation</p>
        </div>
      </header>

      <main className="container">
        <section className="card">
          <h2>Validated Student Registration Form</h2>
          <p className="muted">
            Checks required fields, valid email format, and roll number format (5–15 alphanumeric
            characters). Native browser popups are disabled via <code>noValidate</code> so custom
            inline React errors show clearly.
          </p>

          <form className="form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="name">Student Name *</label>
              <input
                id="name"
                name="name"
                type="text"
                className={errors.name ? 'input-error' : ''}
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="rollNumber">Roll Number *</label>
              <input
                id="rollNumber"
                name="rollNumber"
                type="text"
                className={errors.rollNumber ? 'input-error' : ''}
                placeholder="e.g., CS2024001 (5–15 letters/digits)"
                value={formData.rollNumber}
                onChange={handleChange}
              />
              {errors.rollNumber && <span className="error-text">{errors.rollNumber}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                id="email"
                name="email"
                type="email"
                className={errors.email ? 'input-error' : ''}
                placeholder="student@example.edu"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="department">Department *</label>
              <select
                id="department"
                name="department"
                className={errors.department ? 'input-error' : ''}
                value={formData.department}
                onChange={handleChange}
              >
                <option value="">-- Select Department --</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Electronics">Electronics</option>
                <option value="Mechanical">Mechanical</option>
              </select>
              {errors.department && <span className="error-text">{errors.department}</span>}
            </div>

            <fieldset className={`form-group radio-fieldset ${errors.gender ? 'input-error' : ''}`}>
              <legend>Gender *</legend>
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
              {errors.gender && <span className="error-text">{errors.gender}</span>}
            </fieldset>

            <div className="btn-row">
              <button type="submit" className="btn btn-primary">
                Validate &amp; Submit
              </button>
              <button type="button" className="btn btn-outline" onClick={handleReset}>
                Reset
              </button>
            </div>
          </form>

          {successMsg && <div className="success-banner">{successMsg}</div>}
        </section>
      </main>

      <footer className="footer">
        <div className="container">Wipro TalentNext Phase 2 · React Form Validation Lab</div>
      </footer>
    </div>
  );
}

export default App;
