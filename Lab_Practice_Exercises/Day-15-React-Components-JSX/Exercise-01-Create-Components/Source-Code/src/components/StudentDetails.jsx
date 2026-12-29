const featuredStudent = {
  id: 'ST101',
  name: 'Aarav Sharma',
  department: 'Computer Science',
  semester: '6th Semester',
  email: 'aarav.sharma@student.edu',
  cgpa: '8.7',
};

function StudentDetails() {
  return (
    <section className="card">
      <h2>Student Details Component</h2>
      <p className="muted">
        Displays a student profile created inside <code>src/components/StudentDetails.jsx</code>.
      </p>
      <dl className="details-list">
        <div className="detail-row">
          <dt>Student ID</dt>
          <dd>{featuredStudent.id}</dd>
        </div>
        <div className="detail-row">
          <dt>Name</dt>
          <dd>{featuredStudent.name}</dd>
        </div>
        <div className="detail-row">
          <dt>Department</dt>
          <dd>{featuredStudent.department}</dd>
        </div>
        <div className="detail-row">
          <dt>Semester</dt>
          <dd>{featuredStudent.semester}</dd>
        </div>
        <div className="detail-row">
          <dt>Email</dt>
          <dd>{featuredStudent.email}</dd>
        </div>
        <div className="detail-row">
          <dt>CGPA</dt>
          <dd>{featuredStudent.cgpa}</dd>
        </div>
      </dl>
    </section>
  );
}

export default StudentDetails;
