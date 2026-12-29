-- Day 02: Non-destructive sample data seed using INSERT IGNORE
USE studentdb;

INSERT IGNORE INTO students (student_name, department, email, marks) VALUES
('Aarav Sharma', 'CSE', 'aarav@university.edu', 88.5),
('Diya Patel', 'CSE', 'diya@university.edu', 94.0),
('Kabir Mehta', 'IT', 'kabir@university.edu', 68.0),
('Riya Gupta', 'ECE', 'riya@university.edu', 81.5),
('Arjun Nair', 'AI&ML', 'arjun@university.edu', 90.0),
('Meera Iyer', 'CSE', 'meera@university.edu', 76.5);
