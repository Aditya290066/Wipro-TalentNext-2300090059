function StudentRegistrationForm({ title = 'Student Registration Form', onSubmit }) {
  const handleFormSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const student = {
      name: formData.get('name').trim(),
      rollNumber: formData.get('rollNumber').trim(),
      email: formData.get('email').trim(),
      department: formData.get('department'),
      gender: formData.get('gender'),
    };
    if (onSubmit) {
      onSubmit(student);
    }
    event.target.reset();
  };

  return (
    <section className="card form-card">
      <h2>{title}</h2>
      <p className="muted">
        Reusable <code>StudentRegistrationForm</code> component ready to be composed into any
        page.
      </p>

      <form className="form" onSubmit={handleFormSubmit}>
        <div className="form-group">
          <label htmlFor="name">Student Name</label>
          <input id="name" name="name" type="text" placeholder="Enter full name" required />
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber">Roll Number</label>
          <input id="rollNumber" name="rollNumber" type="text" placeholder="e.g., CS2024001" required />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input id="email" name="email" type="email" placeholder="student@example.edu" required />
        </div>

        <div className="form-group">
          <label htmlFor="department">Department</label>
          <select id="department" name="department" defaultValue="Computer Science" required>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Electronics">Electronics</option>
            <option value="Mechanical">Mechanical</option>
          </select>
        </div>

        <fieldset className="form-group radio-fieldset">
          <legend>Gender</legend>
          <div className="radio-group">
            <label className="radio-label">
              <input type="radio" name="gender" value="Male" defaultChecked /> Male
            </label>
            <label className="radio-label">
              <input type="radio" name="gender" value="Female" /> Female
            </label>
            <label className="radio-label">
              <input type="radio" name="gender" value="Other" /> Other
            </label>
          </div>
        </fieldset>

        <div className="btn-row">
          <button type="submit" className="btn btn-primary">
            Register Student
          </button>
          <button type="reset" className="btn btn-outline">
            Reset
          </button>
        </div>
      </form>
    </section>
  );
}

export default StudentRegistrationForm;
