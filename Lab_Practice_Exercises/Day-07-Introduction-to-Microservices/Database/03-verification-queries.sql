-- Day 07: Verification queries for wipro_day07_monolith
USE wipro_day07_monolith;

SHOW TABLES;

SELECT 'departments' AS table_name, COUNT(*) AS row_count FROM departments
UNION ALL
SELECT 'students', COUNT(*) FROM students
UNION ALL
SELECT 'courses', COUNT(*) FROM courses
UNION ALL
SELECT 'marks', COUNT(*) FROM marks;

SELECT s.roll_number,
       s.full_name,
       d.code AS department,
       c.course_code,
       c.title AS course_title,
       m.score,
       m.grade,
       m.exam_type
FROM marks m
JOIN students s ON m.student_id = s.id
JOIN departments d ON s.department_id = d.id
JOIN courses c ON m.course_id = c.id
ORDER BY s.roll_number, c.course_code;
