function StudentCard({ student, showEmail }) {
  return (
    <div className="student-card">
      <div className="student-card-header">
        <div>
          <h2>{student.name}</h2>
          <p className="subtitle">{student.rollNumber} · {student.department}</p>
        </div>
        <span className="marks-pill">{student.marks}%</span>
      </div>
      <dl className="details-grid">
        <div>
          <dt>Department</dt>
          <dd>{student.department}</dd>
        </div>
        <div>
          <dt>Semester</dt>
          <dd>Semester {student.semester}</dd>
        </div>
        {showEmail && (
          <div>
            <dt>Email</dt>
            <dd>{student.email}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}

export default StudentCard;
