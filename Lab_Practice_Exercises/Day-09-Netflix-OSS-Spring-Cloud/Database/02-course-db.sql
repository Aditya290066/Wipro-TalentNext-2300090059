-- Day 09: Isolated Course Service Database (wipro_day09_course)
CREATE DATABASE IF NOT EXISTS wipro_day09_course
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE wipro_day09_course;

CREATE TABLE IF NOT EXISTS courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_code VARCHAR(20) NOT NULL UNIQUE,
    title VARCHAR(150) NOT NULL,
    credits INT NOT NULL,
    instructor VARCHAR(120) NOT NULL
);

INSERT IGNORE INTO courses (id, course_code, title, credits, instructor) VALUES
  (1, 'CS301', 'Spring Boot & REST APIs', 4, 'Prof. Sandeep Nair'),
  (2, 'CS302', 'Database Systems & JPA',  4, 'Prof. Priya Kulkarni'),
  (3, 'IT204', 'Distributed Systems',     3, 'Prof. Arjun Deshmukh');
