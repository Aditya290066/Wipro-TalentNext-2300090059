import Header from './components/Header.jsx';
import AddStudentForm from './components/AddStudentForm.jsx';
import StudentList from './components/StudentList.jsx';
import './App.css';

export default function App() {
  return (
    <div className="page">
      <Header />
      <p className="lead">
        Notice that <code>App.jsx</code> passes zero props to <code>Header</code>, <code>AddStudentForm</code>, or <code>StudentList</code>.
        All three stay synchronized through <code>StudentProvider</code> and <code>useContext</code>.
      </p>
      <main className="layout">
        <AddStudentForm />
        <StudentList />
      </main>
    </div>
  );
}
