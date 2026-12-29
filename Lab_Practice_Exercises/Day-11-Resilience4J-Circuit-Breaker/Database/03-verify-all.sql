SELECT 'wipro_day11_student.students' AS table_name, COUNT(*) AS row_count FROM wipro_day11_student.students
UNION ALL
SELECT 'wipro_day11_course.courses', COUNT(*) FROM wipro_day11_course.courses;
