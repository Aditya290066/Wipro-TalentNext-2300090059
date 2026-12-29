-- =====================================================================
-- Day 04: Exception Handling & REST Validation
-- Isolated Schema: wipro_day04_validation
-- File: 02-sample-data.sql
-- =====================================================================

USE wipro_day04_validation;

INSERT INTO students (student_name, email, department, marks) VALUES
    ('Aarav Sharma',   'aarav.sharma@wipro.edu',   'Computer Science',        88),
    ('Priya Patel',    'priya.patel@wipro.edu',    'Information Technology',  92),
    ('Rohan Verma',    'rohan.verma@wipro.edu',    'Electronics',             76),
    ('Sneha Kulkarni', 'sneha.kulkarni@wipro.edu', 'Computer Science',        95),
    ('Vikram Nair',    'vikram.nair@wipro.edu',    'Mechanical',              69);
