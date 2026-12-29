SELECT 'wipro_day12_student.students' AS table_name, COUNT(*) AS row_count FROM wipro_day12_student.students
UNION ALL
SELECT 'wipro_day12_marks.marks', COUNT(*) FROM wipro_day12_marks.marks
UNION ALL
SELECT 'wipro_day12_marks.received_events', COUNT(*) FROM wipro_day12_marks.received_events;
