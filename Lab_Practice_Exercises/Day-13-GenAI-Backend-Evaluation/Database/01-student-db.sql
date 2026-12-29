-- Day 13: Student Service Isolated Database Schema
-- Database: wipro_day13_student
-- Zero physical cross-database foreign keys (microservices database-per-service pattern).

CREATE DATABASE IF NOT EXISTS wipro_day13_student
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE wipro_day13_student;

DROP TABLE IF EXISTS students;

CREATE TABLE students (
    id         BIGINT       NOT NULL AUTO_INCREMENT,
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(150) NOT NULL,
    department VARCHAR(80)  NOT NULL,
    semester   INT          NOT NULL,
    created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT uk_students_email UNIQUE (email),
    CONSTRAINT chk_students_semester CHECK (semester BETWEEN 1 AND 8)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO students (id, name, email, department, semester) VALUES
    (1, 'Aarav Sharma',  'aarav.sharma@wipro.edu',  'Computer Science', 6),
    (2, 'Priya Nair',    'priya.nair@wipro.edu',    'Computer Science', 6),
    (3, 'Rohan Verma',   'rohan.verma@wipro.edu',   'Electronics',      4),
    (4, 'Sneha Iyer',    'sneha.iyer@wipro.edu',    'Information Tech', 6),
    (5, 'Vikram Reddy',  'vikram.reddy@wipro.edu',  'Electronics',      2);
