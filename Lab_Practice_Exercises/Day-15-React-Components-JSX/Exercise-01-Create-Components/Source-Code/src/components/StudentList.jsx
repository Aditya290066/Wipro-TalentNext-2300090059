const sampleStudents = [
  { id: 'ST101', name: 'Aarav Sharma', department: 'Computer Science' },
  { id: 'ST102', name: 'Diya Patel', department: 'Information Technology' },
  { id: 'ST103', name: 'Rohan Verma', department: 'Electronics' },
];

function StudentList() {
  return (
    <section className="card">
      <h2>Student List Component</h2>
      <p className="muted">
        Displays registered students in a simple list structure created inside{' '}
        <code>src/components/StudentList.jsx</code>.
      </p>
      <ul className="student-list">
        {sampleStudents.map((student) => (
          <li key={student.id} className="student-list-item">
            <strong>{student.name}</strong>
            <span className="meta">
              {student.id} · {student.department}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default StudentList;
