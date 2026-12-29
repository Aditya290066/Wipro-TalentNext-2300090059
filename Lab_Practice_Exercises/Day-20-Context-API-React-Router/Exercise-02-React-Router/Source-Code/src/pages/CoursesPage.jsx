const COURSES = [
  { code: 'CS301', name: 'React & Modern JavaScript', credits: 4 },
  { code: 'CS402', name: 'Spring Boot REST Services', credits: 4 },
  { code: 'IT205', name: 'Relational Databases & SQL', credits: 3 },
];

export default function CoursesPage() {
  return (
    <section className="page-card">
      <span className="tag">Route: /courses</span>
      <h1>Courses</h1>
      <div className="card-grid">
        {COURSES.map((c) => (
          <article key={c.code} className="course-box">
            <span className="course-code">{c.code}</span>
            <h3>{c.name}</h3>
            <p className="muted">{c.credits} credits</p>
          </article>
        ))}
      </div>
    </section>
  );
}
