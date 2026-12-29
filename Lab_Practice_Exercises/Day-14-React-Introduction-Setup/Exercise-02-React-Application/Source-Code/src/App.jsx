import './App.css';

function App() {
  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <h1>Student Management System</h1>
          <p className="subtitle">Day 14 · Exercise 02 — First React Application (Vite + React 18)</p>
        </div>
      </header>

      <main className="container">
        <section className="card">
          <h2>React Application Running Successfully</h2>
          <p>
            This application was created using <strong>Vite</strong> and <strong>React 18</strong>.
            It serves as the starter project for our Wipro TalentNext Phase 2 React lab exercises.
          </p>

          <div className="info-grid">
            <div className="info-item">
              <span className="label">Library</span>
              <span className="value">React 18.3.1</span>
            </div>
            <div className="info-item">
              <span className="label">Build Tool</span>
              <span className="value">Vite 6.3.5</span>
            </div>
            <div className="info-item">
              <span className="label">Entry HTML</span>
              <span className="value">index.html</span>
            </div>
            <div className="info-item">
              <span className="label">Root Component</span>
              <span className="value">src/App.jsx</span>
            </div>
          </div>
        </section>

        <section className="card">
          <h2>Why Vite Instead of Create React App (CRA)?</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Aspect</th>
                <th>Create React App (CRA)</th>
                <th>Vite</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Status</td>
                <td>Deprecated / unmaintained</td>
                <td>Actively maintained, recommended</td>
              </tr>
              <tr>
                <td>Dev Server Start</td>
                <td>Bundles entire app first (slower)</td>
                <td>Serves native ES modules (instant)</td>
              </tr>
              <tr>
                <td>Hot Reload (HMR)</td>
                <td>Webpack rebuilds affected chunks</td>
                <td>Near-instant module updates</td>
              </tr>
              <tr>
                <td>Production Build</td>
                <td>Webpack</td>
                <td>Rollup (optimized output)</td>
              </tr>
              <tr>
                <td>Config File</td>
                <td>Hidden inside react-scripts</td>
                <td>Simple, explicit vite.config.js</td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>

      <footer className="footer">
        <div className="container">Wipro TalentNext Phase 2 · React JS Lab</div>
      </footer>
    </div>
  );
}

export default App;
