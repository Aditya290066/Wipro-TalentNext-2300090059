CREATE DATABASE IF NOT EXISTS wipro_day11_student;
USE wipro_day11_student;

DROP TABLE IF EXISTS students;
CREATE TABLE students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    department VARCHAR(80) NOT NULL,
    course_id BIGINT NOT NULL
);

INSERT INTO students (name, email, department, course_id) VALUES
('Aarav Sharma', 'aarav.sharma@wipro.edu', 'Computer Science', 1),
('Diya Patel', 'diya.patel@wipro.edu', 'Information Technology', 2),
('Rohan Verma', 'rohan.verma@wipro.edu', 'Computer Science', 3);
