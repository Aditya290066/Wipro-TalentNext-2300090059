CREATE DATABASE IF NOT EXISTS wipro_day10_student;
USE wipro_day10_student;

DROP TABLE IF EXISTS students;
CREATE TABLE students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    department VARCHAR(80) NOT NULL,
    semester INT NOT NULL
);

INSERT INTO students (name, email, department, semester) VALUES
('Aarav Sharma', 'aarav.sharma@wipro.edu', 'Computer Science', 6),
('Diya Patel', 'diya.patel@wipro.edu', 'Information Technology', 4),
('Rohan Verma', 'rohan.verma@wipro.edu', 'Computer Science', 6),
('Sneha Nair', 'sneha.nair@wipro.edu', 'Electronics', 2);
