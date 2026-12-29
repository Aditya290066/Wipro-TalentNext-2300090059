-- Day 08: Verify all 3 separate microservice databases
SHOW DATABASES LIKE 'wipro_day08_%';

SELECT 'wipro_day08_student.students' AS table_name, COUNT(*) AS row_count FROM wipro_day08_student.students
UNION ALL
SELECT 'wipro_day08_course.courses', COUNT(*) FROM wipro_day08_course.courses
UNION ALL
SELECT 'wipro_day08_marks.marks', COUNT(*) FROM wipro_day08_marks.marks;

SELECT * FROM wipro_day08_student.students;
SELECT * FROM wipro_day08_course.courses;
SELECT * FROM wipro_day08_marks.marks;
