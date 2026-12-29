function SubmittedStudents({ students, latestStudent, onRemove }) {
  return (
    <div className="submitted-panel">
      {latestStudent && (
        <section className="card success-card">
          <div className="success-badge">Registration Successful</div>
          <h2>Latest Submitted Student</h2>
          <dl className="details-list">
            <div className="detail-row">
              <dt>Student Name</dt>
              <dd>{latestStudent.name}</dd>
            </div>
            <div className="detail-row">
              <dt>Roll Number</dt>
              <dd>{latestStudent.rollNumber}</dd>
            </div>
            <div className="detail-row">
              <dt>Email</dt>
              <dd>{latestStudent.email}</dd>
            </div>
            <div className="detail-row">
              <dt>Department</dt>
              <dd>{latestStudent.department}</dd>
            </div>
            <div className="detail-row">
              <dt>Gender</dt>
              <dd>{latestStudent.gender}</dd>
            </div>
          </dl>
        </section>
      )}

      <section className="card">
        <h2>Registered Students Table ({students.length})</h2>
        {students.length === 0 ? (
          <p className="empty-state">
            No registrations submitted yet. Submit the form on the left to add one or more
            students.
          </p>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Gender</th>
                  <th>Email</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.rollNumber}</td>
                    <td>{student.name}</td>
                    <td>{student.department}</td>
                    <td>{student.gender}</td>
                    <td>{student.email}</td>
                    <td>
                      <button
                        type="button"
                        className="btn-remove"
                        onClick={() => onRemove(student.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default SubmittedStudents;
