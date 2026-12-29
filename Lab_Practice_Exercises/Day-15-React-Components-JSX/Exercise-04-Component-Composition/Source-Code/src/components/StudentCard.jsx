function StudentCard({ student, isSelected, onSelect }) {
  return (
    <button
      type="button"
      className={`student-card ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(student.id)}
    >
      <div className="student-card-top">
        <span className="badge-id">{student.id}</span>
        <span className="badge-dept">{student.department}</span>
      </div>
      <h3>{student.name}</h3>
      <div className="card-footer">
        <span className="meta">{student.semester}</span>
        <strong className="marks">{student.marks} / 100</strong>
      </div>
    </button>
  );
}

export default StudentCard;
