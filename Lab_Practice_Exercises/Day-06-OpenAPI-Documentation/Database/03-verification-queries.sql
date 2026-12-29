-- =====================================================================
-- Day 06: OpenAPI & Swagger UI Documentation
-- Isolated Schema: wipro_day06_openapi
-- File: 03-verification-queries.sql
-- =====================================================================

USE wipro_day06_openapi;

SHOW CREATE TABLE students;

SELECT id, student_name, email, department, marks
FROM students
ORDER BY id;

SELECT department, COUNT(*) AS total_students, ROUND(AVG(marks), 2) AS average_marks
FROM students
GROUP BY department
ORDER BY average_marks DESC;
