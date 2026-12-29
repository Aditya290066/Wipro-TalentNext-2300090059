-- Day 08: Isolated Student Service Database (wipro_day08_student)
CREATE DATABASE IF NOT EXISTS wipro_day08_student
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE wipro_day08_student;

CREATE TABLE IF NOT EXISTS students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    roll_number VARCHAR(30) NOT NULL UNIQUE,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    department_code VARCHAR(20) NOT NULL,
    semester INT NOT NULL
);

INSERT IGNORE INTO students (id, roll_number, full_name, email, department_code, semester) VALUES
  (1, 'CS2026-001', 'Aarav Sharma', 'aarav.sharma@wipro.edu', 'CSE', 6),
  (2, 'CS2026-002', 'Kavya Menon',  'kavya.menon@wipro.edu',  'CSE', 6),
  (3, 'IT2026-003', 'Rohan Verma',  'rohan.verma@wipro.edu',  'IT',  4);
