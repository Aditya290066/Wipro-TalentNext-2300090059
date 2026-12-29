-- Day 07: Seed data for wipro_day07_monolith (idempotent via INSERT IGNORE)
USE wipro_day07_monolith;

INSERT IGNORE INTO departments (id, code, name, head_of_department) VALUES
  (1, 'CSE', 'Computer Science & Engineering', 'Dr. Ananya Rao'),
  (2, 'ECE', 'Electronics & Communication', 'Dr. Vikram Mehta'),
  (3, 'IT',  'Information Technology', 'Dr. Meera Iyer');

INSERT IGNORE INTO students (id, roll_number, full_name, email, semester, department_id) VALUES
  (1, 'CS2026-001', 'Aarav Sharma', 'aarav.sharma@wipro.edu', 6, 1),
  (2, 'CS2026-002', 'Kavya Menon',  'kavya.menon@wipro.edu',  6, 1),
  (3, 'IT2026-003', 'Rohan Verma',  'rohan.verma@wipro.edu',  4, 3);

INSERT IGNORE INTO courses (id, course_code, title, credits, instructor) VALUES
  (1, 'CS301', 'Spring Boot & REST APIs', 4, 'Prof. Sandeep Nair'),
  (2, 'CS302', 'Database Systems & JPA',  4, 'Prof. Priya Kulkarni'),
  (3, 'IT204', 'Distributed Systems',     3, 'Prof. Arjun Deshmukh');

INSERT IGNORE INTO marks (id, student_id, course_id, score, grade, exam_type) VALUES
  (1, 1, 1, 92, 'A+', 'FINAL'),
  (2, 1, 2, 85, 'A',  'FINAL'),
  (3, 2, 1, 88, 'A',  'FINAL'),
  (4, 3, 3, 79, 'B+', 'MIDTERM');
