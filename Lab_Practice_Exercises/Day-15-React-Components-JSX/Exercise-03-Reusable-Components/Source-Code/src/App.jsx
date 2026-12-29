import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import StudentCard from './components/StudentCard.jsx';
import './App.css';

const STUDENTS = [
  {
    id: 'ST101',
    name: 'Aarav Sharma',
    department: 'CSE',
    semester: '6th Semester',
    email: 'aarav.sharma@student.edu',
    marks: 88,
  },
  {
    id: 'ST102',
    name: 'Diya Patel',
    department: 'IT',
    semester: '6th Semester',
    email: 'diya.patel@student.edu',
    marks: 92,
  },
  {
    id: 'ST103',
    name: 'Rohan Verma',
    department: 'ECE',
    semester: '4th Semester',
    email: 'rohan.verma@student.edu',
    marks: 79,
  },
];

function App() {
  return (
    <div className="page">
      <Header />

      <main className="container">
        <section className="card">
          <h2>Reusable Component Pattern</h2>
          <p className="muted">
            One single <code>StudentCard</code> component is reused to render every student record
            below with consistent styling and markup.
          </p>

          <div className="cards-grid">
            {STUDENTS.map((student) => (
              <StudentCard key={student.id} student={student} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
