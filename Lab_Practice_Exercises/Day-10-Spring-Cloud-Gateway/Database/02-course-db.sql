CREATE DATABASE IF NOT EXISTS wipro_day10_course;
USE wipro_day10_course;

DROP TABLE IF EXISTS courses;
CREATE TABLE courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_code VARCHAR(20) NOT NULL UNIQUE,
    title VARCHAR(120) NOT NULL,
    department VARCHAR(80) NOT NULL,
    credits INT NOT NULL
);

INSERT INTO courses (course_code, title, department, credits) VALUES
('CS301', 'Microservices Architecture', 'Computer Science', 4),
('CS302', 'Spring Cloud & API Gateway', 'Computer Science', 4),
('IT201', 'Database Systems', 'Information Technology', 3),
('EC101', 'Digital Electronics', 'Electronics', 3);
