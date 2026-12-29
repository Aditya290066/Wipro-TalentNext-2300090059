import { useEffect, useState } from 'react';
import './App.css';

const SAMPLE_STUDENTS = [
  { id: 1, name: 'Aarav Sharma', dept: 'CSE', marks: 91 },
  { id: 2, name: 'Diya Patel', dept: 'IT', marks: 94 },
  { id: 3, name: 'Rohan Verma', dept: 'ECE', marks: 82 },
];

// Pattern 1: Normal Component (owns its own state & rendering)
function NormalStudentSummary() {
  const [selectedDept, setSelectedDept] = useState('All');
  const filtered =
    selectedDept === 'All'
      ? SAMPLE_STUDENTS
      : SAMPLE_STUDENTS.filter((s) => s.dept === selectedDept);

  return (
    <div className="demo-card">
      <div className="pattern-label label-normal">Normal Component</div>
      <p className="muted">State and JSX live together directly inside one component.</p>
      <div className="filter-row">
        {['All', 'CSE', 'IT', 'ECE'].map((d) => (
          <button
            key={d}
            type="button"
            className={selectedDept === d ? 'chip chip-active' : 'chip'}
            onClick={() => setSelectedDept(d)}
          >
            {d}
          </button>
        ))}
      </div>
      <ul className="mini-list">
        {filtered.map((s) => (
          <li key={s.id}><strong>{s.name}</strong><span>{s.dept} · {s.marks}%</span></li>
        ))}
      </ul>
    </div>
  );
}

// Pattern 2: Higher Order Component (wraps another component to inject props/behavior)
function withDepartmentFilter(WrappedComponent) {
  return function WithDepartmentFilter(props) {
    const [selectedDept, setSelectedDept] = useState('All');
    const filtered =
      selectedDept === 'All'
        ? props.students
        : props.students.filter((s) => s.dept === selectedDept);

    useEffect(() => {
      console.log(`[withDepartmentFilter] active dept: ${selectedDept}`);
    }, [selectedDept]);

    return (
      <div className="demo-card">
        <div className="pattern-label label-hoc">Higher Order Component</div>
        <p className="muted">Wrapper injects <code>filteredStudents</code> &amp; filter controls.</p>
        <div className="filter-row">
          {['All', 'CSE', 'IT', 'ECE'].map((d) => (
            <button
              key={d}
              type="button"
              className={selectedDept === d ? 'chip chip-active' : 'chip'}
              onClick={() => setSelectedDept(d)}
            >
              {d}
            </button>
          ))}
        </div>
        <WrappedComponent {...props} filteredStudents={filtered} />
      </div>
    );
  };
}

function StudentRows({ filteredStudents }) {
  return (
    <ul className="mini-list">
      {filteredStudents.map((s) => (
        <li key={s.id}><strong>{s.name}</strong><span>{s.dept} · {s.marks}%</span></li>
      ))}
    </ul>
  );
}

const EnhancedStudentRows = withDepartmentFilter(StudentRows);

// Pattern 3: Render Props (delegates UI rendering to a function prop)
function StudentFilterProvider({ students, render }) {
  const [selectedDept, setSelectedDept] = useState('All');
  const filtered =
    selectedDept === 'All'
      ? students
      : students.filter((s) => s.dept === selectedDept);

  return render({ filtered, selectedDept, setSelectedDept });
}

const COMPARISON_ROWS = [
  {
    aspect: 'Core Idea',
    normal: 'Self-contained component combining logic and UI.',
    hoc: 'Function taking a component and returning an enhanced component.',
    renderProps: 'Component accepting a function prop that returns JSX.',
  },
  {
    aspect: 'Logic Reuse',
    normal: 'Low — logic is duplicated if another component needs it.',
    hoc: 'High — wrap multiple components with the same HOC.',
    renderProps: 'High — share stateful behavior with any custom UI.',
  },
  {
    aspect: 'Flexibility',
    normal: 'Simple & direct for one-off UI pieces.',
    hoc: 'Fixed prop contract; prop-name collisions possible when stacking.',
    renderProps: 'Very flexible; caller controls exact markup and prop names.',
  },
  {
    aspect: 'Readability / Tree',
    normal: 'Flat React tree, easiest to read and debug.',
    hoc: 'Creates wrapper nesting ("wrapper hell") in React DevTools.',
    renderProps: 'Deep JSX nesting when multiple providers are combined.',
  },
  {
    aspect: 'Best Use Case',
    normal: 'Everyday screens, cards, tables, forms.',
    hoc: 'Cross-cutting concerns (logging, analytics, legacy class auth wrappers).',
    renderProps: 'Headless UI/data providers needing dynamic rendering.',
  },
];

export default function App() {
  return (
    <div className="page">
      <header className="page-header">
        <span className="eyebrow">Day 19 · Exercise 04</span>
        <h1>Normal Components vs HOC vs Render Props</h1>
        <p className="lead">
          Side-by-side live demos implementing the exact same department filter using all three React composition patterns.
        </p>
      </header>

      <section className="demo-grid">
        <NormalStudentSummary />

        <EnhancedStudentRows students={SAMPLE_STUDENTS} />

        <StudentFilterProvider
          students={SAMPLE_STUDENTS}
          render={({ filtered, selectedDept, setSelectedDept }) => (
            <div className="demo-card">
              <div className="pattern-label label-rp">Render Props</div>
              <p className="muted">Caller receives <code>filtered</code> and controls the exact JSX.</p>
              <div className="filter-row">
                {['All', 'CSE', 'IT', 'ECE'].map((d) => (
                  <button
                    key={d}
                    type="button"
                    className={selectedDept === d ? 'chip chip-active' : 'chip'}
                    onClick={() => setSelectedDept(d)}
                  >
                    {d}
                  </button>
                ))}
              </div>
              <ul className="mini-list">
                {filtered.map((s) => (
                  <li key={s.id}><strong>{s.name}</strong><span>{s.dept} · {s.marks}%</span></li>
                ))}
              </ul>
            </div>
          )}
        />
      </section>

      <section className="panel">
        <h2>Pattern Comparison Matrix</h2>
        <div className="table-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th>Criteria</th>
                <th>Normal Component</th>
                <th>Higher Order Component (HOC)</th>
                <th>Render Props</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.aspect}>
                  <td className="aspect-col">{row.aspect}</td>
                  <td>{row.normal}</td>
                  <td>{row.hoc}</td>
                  <td>{row.renderProps}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <aside className="hooks-note">
        <h3>Modern React Note — Custom Hooks</h3>
        <p>
          In modern React (16.8+), <strong>Custom Hooks</strong> (such as <code>useDepartmentFilter()</code>) replace most
          new HOC and Render Props use cases because they share stateful logic with zero wrapper nesting and no prop
          collisions. HOCs and Render Props remain valuable to know when maintaining older codebases or building
          specialized wrapper/headless APIs.
        </p>
      </aside>
    </div>
  );
}
