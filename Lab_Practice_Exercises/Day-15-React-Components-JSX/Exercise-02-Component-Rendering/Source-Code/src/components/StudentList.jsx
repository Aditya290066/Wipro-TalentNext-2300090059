function StudentList({ students, selectedId, onSelect }) {
  return (
    <section className="card">
      <h2>Registered Students ({students.length})</h2>
      <p className="muted">Click any student row to view details on the right.</p>
      <ul className="student-list">
        {students.map((student) => {
          const isSelected = student.id === selectedId;
          return (
            <li key={student.id}>
              <button
                type="button"
                className={`student-btn ${isSelected ? 'selected' : ''}`}
                onClick={() => onSelect(student.id)}
              >
                <span className="student-name">{student.name}</span>
                <span className="meta">
                  {student.id} · {student.department}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default StudentList;
