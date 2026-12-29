-- Day 13: Course Service Isolated Database Schema
-- Database: wipro_day13_course

CREATE DATABASE IF NOT EXISTS wipro_day13_course
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE wipro_day13_course;

DROP TABLE IF EXISTS courses;

CREATE TABLE courses (
    id         BIGINT       NOT NULL AUTO_INCREMENT,
    code       VARCHAR(20)  NOT NULL,
    title      VARCHAR(120) NOT NULL,
    credits    INT          NOT NULL,
    department VARCHAR(80)  NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_courses_code UNIQUE (code),
    CONSTRAINT chk_courses_credits CHECK (credits BETWEEN 1 AND 6)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO courses (id, code, title, credits, department) VALUES
    (1, 'CS301', 'Spring Boot Microservices', 4, 'Computer Science'),
    (2, 'CS302', 'Distributed Systems',       4, 'Computer Science'),
    (3, 'EC201', 'Digital Signal Processing', 3, 'Electronics'),
    (4, 'IT305', 'Cloud Native DevOps',       3, 'Information Tech'),
    (5, 'CS310', 'Applied Database Systems',  4, 'Computer Science');
