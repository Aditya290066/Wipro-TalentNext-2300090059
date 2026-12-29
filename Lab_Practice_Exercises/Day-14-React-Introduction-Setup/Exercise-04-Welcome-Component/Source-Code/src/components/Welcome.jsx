function Welcome() {
  const student = {
    name: 'Aarav Sharma',
    rollNumber: 'CS2024001',
    department: 'Computer Science and Engineering',
    email: 'aarav.sharma@student.edu',
    semester: '6th Semester',
  };

  return (
    <section className="card welcome-card">
      <div className="welcome-badge">Welcome Student</div>
      <h2>Hello, {student.name}!</h2>
      <p className="intro">
        Welcome to the Student Management System portal built with React JS. Below are your
        registered academic details.
      </p>

      <dl className="details-list">
        <div className="detail-row">
          <dt>Full Name</dt>
          <dd>{student.name}</dd>
        </div>
        <div className="detail-row">
          <dt>Roll Number</dt>
          <dd>{student.rollNumber}</dd>
        </div>
        <div className="detail-row">
          <dt>Department</dt>
          <dd>{student.department}</dd>
        </div>
        <div className="detail-row">
          <dt>Email Address</dt>
          <dd>{student.email}</dd>
        </div>
        <div className="detail-row">
          <dt>Semester</dt>
          <dd>{student.semester}</dd>
        </div>
      </dl>
    </section>
  );
}

export default Welcome;
