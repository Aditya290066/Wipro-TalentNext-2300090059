-- Day 22: Sample Student Records (idempotent via INSERT IGNORE)
USE wipro_day22_student;

INSERT IGNORE INTO students (student_name, department, email, marks) VALUES
  ('Aarav Sharma', 'Computer Science', 'aarav.sharma@campus.edu', 91.5),
  ('Diya Patel', 'Information Technology', 'diya.patel@campus.edu', 94.0),
  ('Rohan Verma', 'Electronics', 'rohan.verma@campus.edu', 82.5),
  ('Ananya Rao', 'Computer Science', 'ananya.rao@campus.edu', 88.0),
  ('Kabir Nair', 'Mechanical', 'kabir.nair@campus.edu', 79.0);
