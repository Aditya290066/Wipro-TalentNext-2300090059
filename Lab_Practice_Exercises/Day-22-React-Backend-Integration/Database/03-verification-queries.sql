-- Day 22: Verification Queries for wipro_day22_student
USE wipro_day22_student;

SELECT DATABASE() AS active_database;
SHOW TABLES;
DESCRIBE students;

SELECT student_id, student_name, department, email, marks
FROM students
ORDER BY student_id ASC;

SELECT department, COUNT(*) AS student_count, ROUND(AVG(marks), 2) AS avg_marks
FROM students
GROUP BY department
ORDER BY avg_marks DESC;
