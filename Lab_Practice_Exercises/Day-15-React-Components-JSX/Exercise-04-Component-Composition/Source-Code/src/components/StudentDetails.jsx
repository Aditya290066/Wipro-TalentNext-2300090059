function StudentDetails({ student }) {
  if (!student) {
    return (
      <section className="card">
        <h2>Student Details</h2>
        <p className="muted">Choose a student card to view their complete profile.</p>
      </section>
    );
  }

  const grade =
    student.marks >= 90 ? 'A+' : student.marks >= 80 ? 'A' : student.marks >= 70 ? 'B' : 'C';

  return (
    <section className="card details-panel">
      <h2>Student Details</h2>
      <p className="muted">Selected student profile rendered via component composition.</p>
      <dl className="details-list">
        <div className="detail-row">
          <dt>Student ID</dt>
          <dd>{student.id}</dd>
        </div>
        <div className="detail-row">
          <dt>Full Name</dt>
          <dd>{student.name}</dd>
        </div>
        <div className="detail-row">
          <dt>Department</dt>
          <dd>{student.department}</dd>
        </div>
        <div className="detail-row">
          <dt>Semester</dt>
          <dd>{student.semester}</dd>
        </div>
        <div className="detail-row">
          <dt>Email</dt>
          <dd>{student.email}</dd>
        </div>
        <div className="detail-row">
          <dt>Marks</dt>
          <dd>
            {student.marks} / 100 (Grade {grade})
          </dd>
        </div>
      </dl>
    </section>
  );
}

export default StudentDetails;
