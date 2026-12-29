import StudentCard from './StudentCard.jsx';
import StudentDetails from './StudentDetails.jsx';

function StudentList({ students, selectedId, onSelect }) {
  const selectedStudent = students.find((s) => s.id === selectedId);

  return (
    <div className="composition-layout">
      <section className="card">
        <h2>Student Records ({students.length})</h2>
        <p className="muted">
          <code>StudentList</code> composes reusable <code>StudentCard</code> items and{' '}
          <code>StudentDetails</code>.
        </p>
        <div className="cards-grid">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              isSelected={student.id === selectedId}
              onSelect={onSelect}
            />
          ))}
        </div>
      </section>

      <StudentDetails student={selectedStudent} />
    </div>
  );
}

export default StudentList;
