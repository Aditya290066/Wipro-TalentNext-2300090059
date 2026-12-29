-- Day 02: Spring Data JPA Database Connectivity
-- Schema script for existing studentdb (safe / non-destructive)

CREATE DATABASE IF NOT EXISTS studentdb;
USE studentdb;

CREATE TABLE IF NOT EXISTS students (
    student_id BIGINT NOT NULL AUTO_INCREMENT,
    department VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    marks DOUBLE DEFAULT NULL,
    student_name VARCHAR(255) NOT NULL,
    PRIMARY KEY (student_id),
    UNIQUE KEY uk_students_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
