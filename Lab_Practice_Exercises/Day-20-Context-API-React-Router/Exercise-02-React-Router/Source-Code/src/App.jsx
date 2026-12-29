import { NavLink, Route, Routes, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import StudentPage from './pages/StudentPage.jsx';
import CoursesPage from './pages/CoursesPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import './App.css';

const navClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

export default function App() {
  const location = useLocation();

  return (
    <div className="shell">
      <header className="navbar">
        <div className="brand">Student Portal <span>Day 20 · Ex 02</span></div>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end className={navClass}>Home</NavLink>
          <NavLink to="/students" className={navClass}>Students</NavLink>
          <NavLink to="/courses" className={navClass}>Courses</NavLink>
          <NavLink to="/about" className={navClass}>About</NavLink>
        </nav>
      </header>

      <main className="content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/students" element={<StudentPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="footer">
        Current URL path: <code>{location.pathname}</code>
      </footer>
    </div>
  );
}
