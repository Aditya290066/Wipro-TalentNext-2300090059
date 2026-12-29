import { useStudents } from '../context/StudentContext.jsx';

export default function StudentList() {
  const { students, removeStudent } = useStudents();

  return (
    <section className="panel">
      <div className="list-head">
        <h2>Student Directory</h2>
        <span className="muted">{students.length} records in context</span>
      </div>
      {students.length === 0 ? (
        <p className="muted">No students remaining. Add one using the form.</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr><th>Name</th><th>Department</th><th>Marks</th><th>Action</th></tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.department}</td>
                <td>{student.marks}%</td>
                <td>
                  <button
                    type="button"
                    className="btn-danger"
                    onClick={() => removeStudent(student.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
