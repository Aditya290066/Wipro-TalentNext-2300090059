-- Day 32: Angular Material Full-Stack Student Management Mini-Project
-- Database Schema (MySQL 5.7+ compatible)

CREATE DATABASE IF NOT EXISTS wipro_day32_student
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE wipro_day32_student;

CREATE TABLE IF NOT EXISTS students (
    id BIGINT NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    department VARCHAR(80) NOT NULL,
    marks DOUBLE NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'Active',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_day32_students_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
