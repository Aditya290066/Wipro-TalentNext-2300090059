export default function CourseList({ courses, levelFilter }) {
  const filtered =
    levelFilter === 'All'
      ? courses
      : courses.filter((c) => c.level === levelFilter);

  return (
    <div className="list-body">
      <div className="list-heading">
        <h2>Course List</h2>
        <span className="count-badge">{filtered.length} shown</span>
      </div>
      {filtered.length === 0 ? (
        <p className="muted">No courses match the selected level.</p>
      ) : (
        <ul className="course-grid">
          {filtered.map((course) => (
            <li key={course.code} className="course-card">
              <div className="course-top">
                <span className="course-code">{course.code}</span>
                <span className="level-pill">{course.level}</span>
              </div>
              <h3>{course.title}</h3>
              <p className="muted">{course.credits} credits · {course.department}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
