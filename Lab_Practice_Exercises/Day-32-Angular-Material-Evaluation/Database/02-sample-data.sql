-- Day 32: 8 Sample Student Records (Idempotent via INSERT IGNORE)
USE wipro_day32_student;

INSERT IGNORE INTO students (name, email, phone, department, marks, status) VALUES
('Aarav Sharma',    'aarav.sharma@campus.edu',    '9876543210', 'Computer Science', 88.5, 'Active'),
('Priya Nair',      'priya.nair@campus.edu',      '9876501234', 'Information Tech', 92.0, 'Active'),
('Rohan Verma',     'rohan.verma@campus.edu',     '9811223344', 'Electronics',      76.5, 'Active'),
('Sneha Kulkarni',  'sneha.kulkarni@campus.edu',  '9822334455', 'Computer Science', 95.0, 'Active'),
('Vikram Patel',    'vikram.patel@campus.edu',    '9833445566', 'Mechanical',       69.0, 'Active'),
('Ananya Iyer',     'ananya.iyer@campus.edu',     '9844556677', 'Data Science',     84.5, 'Active'),
('Kabir Mehta',     'kabir.mehta@campus.edu',     '9898765432', 'Data Science',     91.0, 'Active'),
('Ishita Banerjee', 'ishita.banerjee@campus.edu', '9866778899', 'Information Tech', 81.5, 'Inactive');
