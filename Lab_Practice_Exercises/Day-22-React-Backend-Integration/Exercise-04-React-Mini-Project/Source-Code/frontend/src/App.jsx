import { useCallback, useEffect, useState } from 'react';
import StudentForm from './components/StudentForm.jsx';
import StudentTable from './components/StudentTable.jsx';
import {
  createStudent,
  deleteStudent,
  fetchStudents,
  getApiBaseUrl,
  searchStudents,
  updateStudent,
} from './services/studentApi.js';
import './App.css';

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingStudent, setEditingStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [error, setError] = useState('');
  const [isBackendDown, setIsBackendDown] = useState(false);
  const [fieldErrors, setFieldErrors] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  const showSuccess = (msg) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  const loadStudents = useCallback(async (keyword = '') => {
    setLoading(true);
    setError('');
    setIsBackendDown(false);
    try {
      const data = keyword.trim()
        ? await searchStudents(keyword)
        : await fetchStudents();
      setStudents(data);
    } catch (err) {
      setStudents([]);
      setIsBackendDown(Boolean(err.isNetworkError));
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStudents('');
  }, [loadStudents]);

  const handleSaveStudent = async (payload) => {
    setSubmitting(true);
    setError('');
    setFieldErrors(null);
    setIsBackendDown(false);
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.studentId, payload);
        showSuccess(`Updated student "${payload.studentName}" successfully.`);
        setEditingStudent(null);
      } else {
        await createStudent(payload);
        showSuccess(`Registered student "${payload.studentName}" successfully.`);
      }
      await loadStudents(activeSearch);
      return true;
    } catch (err) {
      setIsBackendDown(Boolean(err.isNetworkError));
      setFieldErrors(err.fieldErrors || null);
      setError(err.message);
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (student) => {
    const confirmed = window.confirm(
      `Delete student "${student.studentName}" (${student.email})? This action cannot be undone.`
    );
    if (!confirmed) return;

    setDeletingId(student.studentId);
    setError('');
    setIsBackendDown(false);
    try {
      await deleteStudent(student.studentId);
      if (editingStudent?.studentId === student.studentId) {
        setEditingStudent(null);
      }
      showSuccess(`Deleted student "${student.studentName}".`);
      await loadStudents(activeSearch);
    } catch (err) {
      setIsBackendDown(Boolean(err.isNetworkError));
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    setActiveSearch(searchTerm);
    loadStudents(searchTerm);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setActiveSearch('');
    loadStudents('');
  };

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <span className="eyebrow">Day 22 · Full-Stack Mini-Project</span>
          <h1>Student Management System</h1>
          <p className="lead">
            Live React 18 frontend integrated with Spring Boot 3.4.5 REST API &amp; MySQL.
            API endpoint: <code>{getApiBaseUrl()}</code>
          </p>
        </div>
        <button type="button" className="btn" onClick={() => loadStudents(activeSearch)} disabled={loading}>
          {loading ? 'Refreshing...' : 'Refresh List'}
        </button>
      </header>

      {successMessage && (
        <div className="banner banner-success" role="status">
          {successMessage}
        </div>
      )}

      {error && (
        <div className="banner banner-error" role="alert">
          <strong>{isBackendDown ? 'Backend Unreachable:' : 'API Error:'}</strong> {error}
          {isBackendDown && (
            <p className="banner-sub">
              No mock fallback data is shown. Start the Spring Boot backend (or configure <code>VITE_API_BASE_URL</code>) and click <strong>Refresh List</strong>.
            </p>
          )}
        </div>
      )}

      <main className="layout">
        <StudentForm
          editingStudent={editingStudent}
          onSubmit={handleSaveStudent}
          onCancelEdit={() => {
            setEditingStudent(null);
            setFieldErrors(null);
          }}
          submitting={submitting}
          serverFieldErrors={fieldErrors}
        />

        <section className="panel list-panel">
          <div className="list-toolbar">
            <div>
              <h2>Students Directory</h2>
              <p className="muted">
                {activeSearch
                  ? `Search results for "${activeSearch}" (${students.length})`
                  : `${students.length} total records from MySQL`}
              </p>
            </div>
            <form className="search-form" onSubmit={handleSearchSubmit}>
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search name, dept, or email..."
                aria-label="Search students"
              />
              <button type="submit" className="btn btn-primary btn-sm">Search</button>
              {activeSearch && (
                <button type="button" className="btn btn-sm" onClick={handleClearSearch}>Clear</button>
              )}
            </form>
          </div>

          <StudentTable
            students={students}
            loading={loading}
            onEdit={(student) => {
              setEditingStudent(student);
              setFieldErrors(null);
            }}
            onDelete={handleDelete}
            deletingId={deletingId}
          />
        </section>
      </main>
    </div>
  );
}
