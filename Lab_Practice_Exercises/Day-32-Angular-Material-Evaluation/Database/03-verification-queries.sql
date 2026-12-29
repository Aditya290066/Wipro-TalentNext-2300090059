-- Day 32: Verification Queries
USE wipro_day32_student;

SELECT DATABASE() AS active_database;
SHOW TABLES;
SELECT id, name, email, phone, department, marks, status, created_at FROM students ORDER BY id;
SELECT COUNT(*) AS total_students FROM students;
SELECT department, COUNT(*) AS count, ROUND(AVG(marks), 2) AS avg_marks
FROM students
GROUP BY department
ORDER BY avg_marks DESC;
