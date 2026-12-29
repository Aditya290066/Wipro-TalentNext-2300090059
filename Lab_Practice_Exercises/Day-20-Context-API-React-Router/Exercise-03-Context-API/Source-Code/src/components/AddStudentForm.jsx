import { useState } from 'react';
import { useStudents } from '../context/StudentContext.jsx';

export default function AddStudentForm() {
  const { addStudent } = useStudents();
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('Computer Science');
  const [marks, setMarks] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const numericMarks = Number(marks);
    if (!name.trim()) {
      setError('Student name is required.');
      return;
    }
    if (marks === '' || Number.isNaN(numericMarks) || numericMarks < 0 || numericMarks > 100) {
      setError('Marks must be a number between 0 and 100.');
      return;
    }
    addStudent({ name: name.trim(), department, marks: numericMarks });
    setName('');
    setMarks('');
    setError('');
  };

  return (
    <form className="panel form-card" onSubmit={handleSubmit}>
      <h2>Add Student</h2>
      <p className="muted">Dispatches directly to <code>StudentContext</code> — no props passed from <code>App</code>.</p>
      {error && <div className="error-box" role="alert">{error}</div>}
      <label>
        <span>Full Name</span>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Meera Iyer"
        />
      </label>
      <label>
        <span>Department</span>
        <select value={department} onChange={(e) => setDepartment(e.target.value)}>
          <option value="Computer Science">Computer Science</option>
          <option value="Information Technology">Information Technology</option>
          <option value="Electronics">Electronics</option>
          <option value="Mechanical">Mechanical</option>
        </select>
      </label>
      <label>
        <span>Marks (0–100)</span>
        <input
          type="number"
          min="0"
          max="100"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
          placeholder="e.g., 88"
        />
      </label>
      <button type="submit" className="btn btn-primary">Add to Shared Context</button>
    </form>
  );
}
