const COURSES = [
  { code: 'CS301', name: 'React & Modern JavaScript', credits: 4, faculty: 'Dr. Menon' },
  { code: 'CS402', name: 'Spring Boot REST Services', credits: 4, faculty: 'Prof. Kulkarni' },
  { code: 'IT205', name: 'Relational Databases & SQL', credits: 3, faculty: 'Dr. Iyer' },
  { code: 'CS310', name: 'Node.js Fundamentals', credits: 3, faculty: 'Prof. Das' },
];

export default function CoursesPage() {
  return (
    <section className="page-card">
      <h1>Academic Courses</h1>
      <p className="lead">Core courses offered in the current TalentNext Phase 2 semester.</p>
      <div className="card-grid">
        {COURSES.map((c) => (
          <article key={c.code} className="course-box">
            <span className="course-code">{c.code}</span>
            <h3>{c.name}</h3>
            <p className="muted">{c.faculty} · {c.credits} credits</p>
          </article>
        ))}
      </div>
    </section>
  );
}
