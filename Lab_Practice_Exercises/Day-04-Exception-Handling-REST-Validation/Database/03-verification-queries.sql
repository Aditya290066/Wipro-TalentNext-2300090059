-- =====================================================================
-- Day 04: Exception Handling & REST Validation
-- Isolated Schema: wipro_day04_validation
-- File: 03-verification-queries.sql
-- =====================================================================

USE wipro_day04_validation;

-- 1. Confirm table structure and constraints
SHOW CREATE TABLE students;

-- 2. View all student records
SELECT id, student_name, email, department, marks
FROM students
ORDER BY id;

-- 3. Count records by department
SELECT department, COUNT(*) AS student_count, ROUND(AVG(marks), 2) AS avg_marks
FROM students
GROUP BY department
ORDER BY avg_marks DESC;

-- 4. Verify no invalid marks exist
SELECT COUNT(*) AS invalid_marks_count
FROM students
WHERE marks < 0 OR marks > 100;

-- 5. Verify email uniqueness
SELECT email, COUNT(*) AS occurrences
FROM students
GROUP BY email
HAVING COUNT(*) > 1;
