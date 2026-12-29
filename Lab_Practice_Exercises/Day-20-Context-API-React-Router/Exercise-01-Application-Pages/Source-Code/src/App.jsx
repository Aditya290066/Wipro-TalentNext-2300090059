import { useState } from 'react';
import HomePage from './pages/HomePage.jsx';
import StudentPage from './pages/StudentPage.jsx';
import CoursesPage from './pages/CoursesPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import './App.css';

const NAV_ITEMS = [
  { key: 'home', label: 'Home' },
  { key: 'students', label: 'Students' },
  { key: 'courses', label: 'Courses' },
  { key: 'about', label: 'About' },
];

export default function App() {
  const [activePage, setActivePage] = useState('home');

  const renderPage = () => {
    switch (activePage) {
      case 'students':
        return <StudentPage />;
      case 'courses':
        return <CoursesPage />;
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage onNavigate={setActivePage} />;
    }
  };

  return (
    <div className="shell">
      <header className="navbar">
        <div className="brand">Student Portal <span>Day 20 · Ex 01</span></div>
        <nav className="nav-links" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              type="button"
              className={activePage === item.key ? 'nav-btn active' : 'nav-btn'}
              onClick={() => setActivePage(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>
      <main className="content">{renderPage()}</main>
      <footer className="footer">
        Active state view: <code>{activePage}</code> (URL remains unchanged without React Router)
      </footer>
    </div>
  );
}
