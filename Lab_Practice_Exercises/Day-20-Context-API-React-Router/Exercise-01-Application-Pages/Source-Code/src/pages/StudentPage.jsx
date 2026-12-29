const STUDENTS = [
  { roll: 'CS2024001', name: 'Aarav Sharma', dept: 'Computer Science', year: '3rd Year', marks: 91 },
  { roll: 'IT2024006', name: 'Diya Patel', dept: 'Information Technology', year: '3rd Year', marks: 95 },
  { roll: 'EC2024011', name: 'Rohan Verma', dept: 'Electronics', year: '2nd Year', marks: 83 },
  { roll: 'CS2024019', name: 'Ananya Rao', dept: 'Computer Science', year: '2nd Year', marks: 89 },
];

export default function StudentPage() {
  return (
    <section className="page-card">
      <h1>Students Directory</h1>
      <p className="lead">Enrolled students currently tracked by the academic portal.</p>
      <table className="data-table">
        <thead>
          <tr><th>Roll No</th><th>Name</th><th>Department</th><th>Year</th><th>Marks</th></tr>
        </thead>
        <tbody>
          {STUDENTS.map((s) => (
            <tr key={s.roll}>
              <td><code>{s.roll}</code></td>
              <td>{s.name}</td>
              <td>{s.dept}</td>
              <td>{s.year}</td>
              <td>{s.marks}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
