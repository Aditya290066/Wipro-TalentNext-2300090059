import { useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import StudentList from './components/StudentList.jsx';
import StudentDetails from './components/StudentDetails.jsx';
import './App.css';

const STUDENTS = [
  {
    id: 'ST101',
    name: 'Aarav Sharma',
    department: 'Computer Science',
    semester: '6th Semester',
    email: 'aarav.sharma@student.edu',
    marks: 88,
  },
  {
    id: 'ST102',
    name: 'Diya Patel',
    department: 'Information Technology',
    semester: '6th Semester',
    email: 'diya.patel@student.edu',
    marks: 92,
  },
  {
    id: 'ST103',
    name: 'Rohan Verma',
    department: 'Electronics',
    semester: '4th Semester',
    email: 'rohan.verma@student.edu',
    marks: 79,
  },
  {
    id: 'ST104',
    name: 'Ananya Nair',
    department: 'Computer Science',
    semester: '6th Semester',
    email: 'ananya.nair@student.edu',
    marks: 85,
  },
];

function App() {
  const [selectedId, setSelectedId] = useState(STUDENTS[0].id);
  const selectedStudent = STUDENTS.find((s) => s.id === selectedId);

  return (
    <div className="page">
      <Header />

      <main className="container">
        <div className="two-col">
          <StudentList
            students={STUDENTS}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
          <StudentDetails student={selectedStudent} />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
