-- Day 31: Sample Student Data (Idempotent via INSERT IGNORE)
USE wipro_day31_student;

INSERT IGNORE INTO students (name, email, phone, department, marks, form_type) VALUES
('Aarav Sharma',   'aarav.sharma@campus.edu',   '9876543210', 'Computer Science', 89.0, 'template-driven'),
('Diya Menon',     'diya.menon@campus.edu',     '9876501122', 'Information Tech', 94.5, 'reactive'),
('Karan Joshi',    'karan.joshi@campus.edu',    '9811223355', 'Electronics',      78.0, 'template-driven'),
('Meera Rao',      'meera.rao@campus.edu',      '9822334466', 'Data Science',     91.5, 'reactive'),
('Siddharth Jain', 'siddharth.jain@campus.edu', '9833445577', 'Mechanical',       72.5, 'template-driven');
