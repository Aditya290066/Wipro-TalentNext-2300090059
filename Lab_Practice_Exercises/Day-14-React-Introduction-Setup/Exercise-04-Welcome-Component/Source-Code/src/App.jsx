import Welcome from './components/Welcome.jsx';
import './App.css';

function App() {
  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <h1>Student Management System</h1>
          <p className="subtitle">Day 14 · Exercise 04 — Welcome Component</p>
        </div>
      </header>

      <main className="container">
        <Welcome />
      </main>

      <footer className="footer">
        <div className="container">Wipro TalentNext Phase 2 · React JS Lab</div>
      </footer>
    </div>
  );
}

export default App;
