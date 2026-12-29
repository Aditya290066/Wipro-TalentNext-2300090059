export default function StudentList({ students, departmentFilter }) {
  const filtered =
    departmentFilter === 'All'
      ? students
      : students.filter((s) => s.department === departmentFilter);

  return (
    <div className="list-body">
      <div className="list-heading">
        <h2>Student List</h2>
        <span className="count-badge">{filtered.length} shown</span>
      </div>
      {filtered.length === 0 ? (
        <p className="muted">No students match the selected department.</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Name</th>
              <th>Department</th>
              <th>Marks</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((student) => (
              <tr key={student.id}>
                <td><code>{student.rollNumber}</code></td>
                <td>{student.name}</td>
                <td>{student.department}</td>
                <td>{student.marks}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
