export default function HomePage({ onNavigate }) {
  return (
    <section className="page-card">
      <span className="tag">Welcome</span>
      <h1>Student Management Portal</h1>
      <p className="lead">
        Manage student records, browse academic courses, and learn about the training portal.
        In this exercise, navigation switches pages using React component state before introducing React Router in Exercise 02.
      </p>
      <div className="stats-row">
        <div className="stat-box"><strong>120</strong><span>Active Students</span></div>
        <div className="stat-box"><strong>14</strong><span>Core Courses</span></div>
        <div className="stat-box"><strong>4</strong><span>Departments</span></div>
      </div>
      <div className="btn-row">
        <button type="button" className="btn btn-primary" onClick={() => onNavigate('students')}>View Students</button>
        <button type="button" className="btn" onClick={() => onNavigate('courses')}>Browse Courses</button>
      </div>
    </section>
  );
}
