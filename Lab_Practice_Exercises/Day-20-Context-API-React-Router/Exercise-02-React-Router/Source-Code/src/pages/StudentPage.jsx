const STUDENTS = [
  { roll: 'CS2024001', name: 'Aarav Sharma', dept: 'Computer Science', marks: 91 },
  { roll: 'IT2024006', name: 'Diya Patel', dept: 'Information Technology', marks: 95 },
  { roll: 'EC2024011', name: 'Rohan Verma', dept: 'Electronics', marks: 83 },
];

export default function StudentPage() {
  return (
    <section className="page-card">
      <span className="tag">Route: /students</span>
      <h1>Students Directory</h1>
      <table className="data-table">
        <thead>
          <tr><th>Roll No</th><th>Name</th><th>Department</th><th>Marks</th></tr>
        </thead>
        <tbody>
          {STUDENTS.map((s) => (
            <tr key={s.roll}>
              <td><code>{s.roll}</code></td>
              <td>{s.name}</td>
              <td>{s.dept}</td>
              <td>{s.marks}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
