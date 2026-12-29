import { useEffect, useState } from 'react';

const EMPTY_FORM = {
  studentName: '',
  department: 'Computer Science',
  email: '',
  marks: '',
};

const DEPARTMENTS = [
  'Computer Science',
  'Information Technology',
  'Electronics',
  'Mechanical',
  'Data Science',
];

export default function StudentForm({ editingStudent, onSubmit, onCancelEdit, submitting, serverFieldErrors }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [clientErrors, setClientErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setForm({
        studentName: editingStudent.studentName ?? '',
        department: editingStudent.department ?? 'Computer Science',
        email: editingStudent.email ?? '',
        marks: editingStudent.marks ?? '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setClientErrors({});
  }, [editingStudent]);

  const errors = { ...(serverFieldErrors || {}), ...clientErrors };

  const validate = () => {
    const next = {};
    if (!form.studentName.trim()) {
      next.studentName = 'Student name is required.';
    }
    if (!form.department.trim()) {
      next.department = 'Department is required.';
    }
    if (!form.email.trim()) {
      next.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    const marksNum = Number(form.marks);
    if (form.marks === '' || Number.isNaN(marksNum) || marksNum < 0 || marksNum > 100) {
      next.marks = 'Marks must be between 0 and 100.';
    }
    return next;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (clientErrors[name]) {
      setClientErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setClientErrors(validationErrors);
      return;
    }

    const ok = await onSubmit({
      studentName: form.studentName.trim(),
      department: form.department.trim(),
      email: form.email.trim(),
      marks: Number(form.marks),
    });

    if (ok && !editingStudent) {
      setForm(EMPTY_FORM);
      setClientErrors({});
    }
  };

  return (
    <form className="panel form-card" onSubmit={handleSubmit} noValidate>
      <div className="form-header">
        <h2>{editingStudent ? `Edit Student #${editingStudent.studentId}` : 'Register Student'}</h2>
        {editingStudent && (
          <button type="button" className="btn btn-sm" onClick={onCancelEdit} disabled={submitting}>
            Cancel
          </button>
        )}
      </div>

      <label>
        <span>Student Name</span>
        <input
          type="text"
          name="studentName"
          value={form.studentName}
          onChange={handleChange}
          placeholder="e.g., Meera Iyer"
          className={errors.studentName ? 'input-error' : ''}
        />
        {errors.studentName && <small className="field-error">{errors.studentName}</small>}
      </label>

      <label>
        <span>Department</span>
        <select
          name="department"
          value={form.department}
          onChange={handleChange}
          className={errors.department ? 'input-error' : ''}
        >
          {DEPARTMENTS.map((dept) => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
        {errors.department && <small className="field-error">{errors.department}</small>}
      </label>

      <label>
        <span>Email Address</span>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="e.g., meera.iyer@campus.edu"
          className={errors.email ? 'input-error' : ''}
        />
        {errors.email && <small className="field-error">{errors.email}</small>}
      </label>

      <label>
        <span>Marks (0–100)</span>
        <input
          type="number"
          name="marks"
          min="0"
          max="100"
          step="0.5"
          value={form.marks}
          onChange={handleChange}
          placeholder="e.g., 89.5"
          className={errors.marks ? 'input-error' : ''}
        />
        {errors.marks && <small className="field-error">{errors.marks}</small>}
      </label>

      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting
          ? 'Saving...'
          : editingStudent
            ? 'Update Student'
            : 'Add Student'}
      </button>
    </form>
  );
}
