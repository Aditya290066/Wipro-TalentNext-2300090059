-- Day 31: Verification Queries
USE wipro_day31_student;

SELECT DATABASE() AS active_database;
SHOW TABLES;
SELECT id, name, email, phone, department, marks, form_type, created_at FROM students ORDER BY id;
SELECT COUNT(*) AS total_students FROM students;
SELECT form_type, COUNT(*) AS submissions, ROUND(AVG(marks), 2) AS avg_marks
FROM students
GROUP BY form_type;
