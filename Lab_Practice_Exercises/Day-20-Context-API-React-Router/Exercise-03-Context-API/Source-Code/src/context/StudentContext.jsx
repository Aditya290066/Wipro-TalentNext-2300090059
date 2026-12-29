import { createContext, useContext, useState } from 'react';

const StudentContext = createContext(null);

const INITIAL_STUDENTS = [
  { id: 1, name: 'Aarav Sharma', department: 'Computer Science', marks: 91 },
  { id: 2, name: 'Diya Patel', department: 'Information Technology', marks: 95 },
  { id: 3, name: 'Rohan Verma', department: 'Electronics', marks: 83 },
];

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(INITIAL_STUDENTS);

  const addStudent = (student) => {
    setStudents((prev) => [
      { ...student, id: Date.now() },
      ...prev,
    ]);
  };

  const removeStudent = (id) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
  };

  return (
    <StudentContext.Provider value={{ students, addStudent, removeStudent }}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudents must be used inside a StudentProvider');
  }
  return context;
}

export { StudentContext };
