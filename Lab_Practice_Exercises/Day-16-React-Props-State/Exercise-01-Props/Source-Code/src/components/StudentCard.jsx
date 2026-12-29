function StudentCard({ studentId, studentName, department, marks }) {
  const status = marks >= 40 ? 'Pass' : 'Fail';

  return (
    <article className="student-card">
      <div className="card-top">
        <span className="badge-id">{studentId}</span>
        <span className="badge-dept">{department}</span>
      </div>
      <h3>{studentName}</h3>
      <div className="marks-row">
        <span>Marks</span>
        <strong>{marks} / 100</strong>
      </div>
      <div className="status-row">
        <span>Result</span>
        <span className={`status-pill ${status === 'Pass' ? 'pass' : 'fail'}`}>{status}</span>
      </div>
    </article>
  );
}

export default StudentCard;
