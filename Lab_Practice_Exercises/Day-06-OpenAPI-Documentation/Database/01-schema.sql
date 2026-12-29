-- =====================================================================
-- Day 06: OpenAPI & Swagger UI Documentation
-- Isolated Schema: wipro_day06_openapi
-- File: 01-schema.sql
-- =====================================================================

CREATE DATABASE IF NOT EXISTS wipro_day06_openapi
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE wipro_day06_openapi;

DROP TABLE IF EXISTS students;

CREATE TABLE students (
    id BIGINT NOT NULL AUTO_INCREMENT,
    student_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    department VARCHAR(80) NOT NULL,
    marks INT NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_day06_students_email UNIQUE (email),
    CONSTRAINT chk_day06_students_marks CHECK (marks >= 0 AND marks <= 100)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
