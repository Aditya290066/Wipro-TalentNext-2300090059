-- Day 02: Read-only verification queries for studentdb
SHOW DATABASES;
USE studentdb;
SHOW TABLES;
DESC students;
SELECT * FROM students ORDER BY student_id;
SELECT department, COUNT(*) AS student_count, ROUND(AVG(marks), 2) AS avg_marks
FROM students
GROUP BY department
ORDER BY department;
