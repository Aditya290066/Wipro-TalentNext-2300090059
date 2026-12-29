-- Day 30: Angular Routing & REST Integration
-- Database Schema (MySQL 5.7+ compatible)

CREATE DATABASE IF NOT EXISTS wipro_day30_student
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE wipro_day30_student;

CREATE TABLE IF NOT EXISTS students (
    id BIGINT NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    department VARCHAR(80) NOT NULL,
    marks DOUBLE NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_day30_students_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
