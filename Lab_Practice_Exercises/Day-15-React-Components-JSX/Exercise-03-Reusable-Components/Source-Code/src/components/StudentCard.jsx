function StudentCard({ student }) {
  return (
    <article className="student-card">
      <div className="student-card-top">
        <span className="badge-id">{student.id}</span>
        <span className="badge-dept">{student.department}</span>
      </div>
      <h3>{student.name}</h3>
      <p className="meta">{student.semester}</p>
      <p className="meta">{student.email}</p>
      <div className="marks-bar">
        <span>Marks</span>
        <strong>{student.marks} / 100</strong>
      </div>
    </article>
  );
}

export default StudentCard;
