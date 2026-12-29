import { useState } from 'react';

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
    errors.rollNumber = 'Roll number must be 5–15 alphanumeric characters.';
  }
  if (!values.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (!values.department) {
    errors.department = 'Please select a department.';
  }
  if (!values.gender) {
    errors.gender = 'Please select a gender.';
  }
  return errors;
}

function StudentRegistrationForm({ onRegister }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    onRegister({
      id: Date.now(),
      name: formData.name.trim(),
      rollNumber: formData.rollNumber.trim().toUpperCase(),
      email: formData.email.trim().toLowerCase(),
      department: formData.department,
      gender: formData.gender,
      submittedAt: new Date().toLocaleTimeString(),
    });
    setFormData(INITIAL_FORM);
    setErrors({});
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
  };

  return (
    <section className="card">
      <h2>Register Student</h2>
      <p className="muted">Complete all fields to add a student record to the table.</p>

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
            placeholder="e.g., CS2024001"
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
            Submit Registration
          </button>
          <button type="button" className="btn btn-outline" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>
    </section>
  );
}

export default StudentRegistrationForm;
