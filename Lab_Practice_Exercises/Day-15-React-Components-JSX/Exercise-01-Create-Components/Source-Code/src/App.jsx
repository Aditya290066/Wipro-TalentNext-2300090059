import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import StudentList from './components/StudentList.jsx';
import StudentDetails from './components/StudentDetails.jsx';
import './App.css';

function App() {
  return (
    <div className="page">
      <Header />

      <main className="container">
        <section className="card note-card">
          <h2>Components Created in This Project</h2>
          <p>
            The Student Management System UI is split into four independent functional components:{' '}
            <code>Header</code>, <code>StudentList</code>, <code>StudentDetails</code>, and{' '}
            <code>Footer</code>.
          </p>
        </section>

        <div className="two-col">
          <StudentList />
          <StudentDetails />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
