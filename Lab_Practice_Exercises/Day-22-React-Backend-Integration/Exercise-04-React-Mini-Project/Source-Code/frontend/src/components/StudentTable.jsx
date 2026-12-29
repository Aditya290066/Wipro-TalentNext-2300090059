export default function StudentTable({ students, loading, onEdit, onDelete, deletingId }) {
  if (loading) {
    return (
      <div className="state-box" role="status">
        <span className="spinner" aria-hidden="true" />
        <span>Loading students from backend API...</span>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="state-box">
        No student records returned by the backend for the current view.
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Email</th>
            <th>Marks</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.studentId}>
              <td><code>#{student.studentId}</code></td>
              <td><strong>{student.studentName}</strong></td>
              <td>{student.department}</td>
              <td>{student.email}</td>
              <td><span className="marks-pill">{Number(student.marks).toFixed(1)}%</span></td>
              <td className="action-cell">
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onEdit(student)}
                  disabled={deletingId === student.studentId}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-danger"
                  onClick={() => onDelete(student)}
                  disabled={deletingId === student.studentId}
                >
                  {deletingId === student.studentId ? 'Deleting...' : 'Delete'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
