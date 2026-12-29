-- Day 09: Verify all 3 separate microservice databases
SHOW DATABASES LIKE 'wipro_day09_%';

SELECT 'wipro_day09_student.students' AS table_name, COUNT(*) AS row_count FROM wipro_day09_student.students
UNION ALL
SELECT 'wipro_day09_course.courses', COUNT(*) FROM wipro_day09_course.courses
UNION ALL
SELECT 'wipro_day09_marks.marks', COUNT(*) FROM wipro_day09_marks.marks;
