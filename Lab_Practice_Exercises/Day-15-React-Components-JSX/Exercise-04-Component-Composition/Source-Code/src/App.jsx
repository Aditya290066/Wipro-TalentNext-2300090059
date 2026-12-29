import { useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import StudentList from './components/StudentList.jsx';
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
  {
    id: 'ST104',
    name: 'Ananya Nair',
    department: 'CSE',
    semester: '6th Semester',
    email: 'ananya.nair@student.edu',
    marks: 85,
  },
  {
    id: 'ST105',
    name: 'Kabir Mehta',
    department: 'Mechanical',
    semester: '4th Semester',
    email: 'kabir.mehta@student.edu',
    marks: 74,
  },
];

function App() {
  const [selectedId, setSelectedId] = useState(STUDENTS[0].id);

  return (
    <div className="page">
      <Header />

      <main className="container">
        <StudentList
          students={STUDENTS}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
