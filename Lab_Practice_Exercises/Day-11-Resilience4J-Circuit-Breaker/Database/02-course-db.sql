CREATE DATABASE IF NOT EXISTS wipro_day11_course;
USE wipro_day11_course;

DROP TABLE IF EXISTS courses;
CREATE TABLE courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_code VARCHAR(20) NOT NULL UNIQUE,
    title VARCHAR(120) NOT NULL,
    department VARCHAR(80) NOT NULL,
    credits INT NOT NULL
);

INSERT INTO courses (course_code, title, department, credits) VALUES
('CS401', 'Resilient Microservices with Resilience4J', 'Computer Science', 4),
('IT302', 'Distributed Systems Fault Tolerance', 'Information Technology', 3),
('CS403', 'Cloud Native Design Patterns', 'Computer Science', 4);
