-- Day 22: React + Spring Boot Student Management Database Schema
-- Compatible with MySQL 5.7+ and MySQL 8.x

CREATE DATABASE IF NOT EXISTS wipro_day22_student
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE wipro_day22_student;

CREATE TABLE IF NOT EXISTS students (
  student_id BIGINT NOT NULL AUTO_INCREMENT,
  student_name VARCHAR(100) NOT NULL,
  department VARCHAR(80) NOT NULL,
  email VARCHAR(120) NOT NULL,
  marks DOUBLE NOT NULL,
  PRIMARY KEY (student_id),
  UNIQUE KEY uk_students_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
