SELECT 'wipro_day10_student.students' AS table_name, COUNT(*) AS row_count FROM wipro_day10_student.students
UNION ALL
SELECT 'wipro_day10_course.courses', COUNT(*) FROM wipro_day10_course.courses
UNION ALL
SELECT 'wipro_day10_marks.marks', COUNT(*) FROM wipro_day10_marks.marks;
