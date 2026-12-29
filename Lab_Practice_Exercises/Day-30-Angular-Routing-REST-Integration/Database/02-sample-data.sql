-- Day 30: Sample Student Data (Idempotent via INSERT IGNORE)
USE wipro_day30_student;

INSERT IGNORE INTO students (name, email, phone, department, marks) VALUES
('Aarav Sharma',    'aarav.sharma@campus.edu',    '9876543210', 'Computer Science',    88.5),
('Priya Nair',      'priya.nair@campus.edu',      '9876501234', 'Information Tech',    92.0),
('Rohan Verma',     'rohan.verma@campus.edu',     '9811223344', 'Electronics',         76.5),
('Sneha Kulkarni',  'sneha.kulkarni@campus.edu',  '9822334455', 'Computer Science',    95.0),
('Vikram Patel',    'vikram.patel@campus.edu',    '9833445566', 'Mechanical',          69.0),
('Ananya Iyer',     'ananya.iyer@campus.edu',     '9844556677', 'Data Science',        84.5);
