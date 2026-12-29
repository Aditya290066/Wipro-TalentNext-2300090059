-- Day 13: Verify All Three Isolated Microservice Schemas

SELECT 'wipro_day13_student.students' AS table_name, COUNT(*) AS row_count FROM wipro_day13_student.students
UNION ALL
SELECT 'wipro_day13_course.courses', COUNT(*) FROM wipro_day13_course.courses
UNION ALL
SELECT 'wipro_day13_marks.marks', COUNT(*) FROM wipro_day13_marks.marks
UNION ALL
SELECT 'wipro_day13_marks.student_events_log', COUNT(*) FROM wipro_day13_marks.student_events_log;

SELECT id, name, email, department, semester FROM wipro_day13_student.students ORDER BY id;
SELECT id, code, title, credits, department FROM wipro_day13_course.courses ORDER BY id;
SELECT id, student_id, course_id, score, grade, exam_type FROM wipro_day13_marks.marks ORDER BY id;
