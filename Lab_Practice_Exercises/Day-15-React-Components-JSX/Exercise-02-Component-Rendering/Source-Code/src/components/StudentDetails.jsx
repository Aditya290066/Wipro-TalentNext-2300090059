function StudentDetails({ student }) {
  if (!student) {
    return (
      <section className="card">
        <h2>Student Details</h2>
        <p className="muted">Select a student from the list to inspect their details.</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>Student Details</h2>
      <p className="muted">Showing complete record for the selected student.</p>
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
          <dd>{student.marks} / 100</dd>
        </div>
      </dl>
    </section>
  );
}

export default StudentDetails;
