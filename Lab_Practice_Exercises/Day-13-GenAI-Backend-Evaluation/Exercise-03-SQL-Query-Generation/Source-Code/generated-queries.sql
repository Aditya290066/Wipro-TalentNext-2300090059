-- ==============================================================================
-- Day 13 — Exercise 03: SQL Query Generation & Verified Execution
-- Isolated Schemas: wipro_day13_student, wipro_day13_course, wipro_day13_marks
-- Note: Queries were authored in-session and actually executed against MySQL.
-- ==============================================================================

-- Q1: Basic SELECT + WHERE + ORDER BY — Students in Semester 6
SELECT '--- Q1: Semester 6 Students ---' AS query_label;
SELECT id, name, email, department, semester
FROM wipro_day13_student.students
WHERE semester = 6
ORDER BY name ASC;

-- Q2: Aggregation with COUNT + GROUP BY — Student count per department
SELECT '--- Q2: Student Count per Department ---' AS query_label;
SELECT department, COUNT(*) AS student_count
FROM wipro_day13_student.students
GROUP BY department
ORDER BY student_count DESC, department ASC;

-- Q3: GROUP BY + HAVING + AVG/MIN/MAX — Course-wise average marks (avg >= 80)
SELECT '--- Q3: Courses with Average Score >= 80 ---' AS query_label;
SELECT c.code, c.title,
       COUNT(m.id)       AS attempts,
       ROUND(AVG(m.score), 2) AS avg_score,
       MIN(m.score)      AS min_score,
       MAX(m.score)      AS max_score
FROM wipro_day13_marks.marks m
JOIN wipro_day13_course.courses c ON c.id = m.course_id
GROUP BY c.id, c.code, c.title
HAVING AVG(m.score) >= 80
ORDER BY avg_score DESC;

-- Q4: Subquery — Students scoring strictly above the overall average score
SELECT '--- Q4: Students Scoring Above Overall Average ---' AS query_label;
SELECT s.id, s.name, s.department, m.score, m.grade
FROM wipro_day13_marks.marks m
JOIN wipro_day13_student.students s ON s.id = m.student_id
WHERE m.score > (SELECT AVG(score) FROM wipro_day13_marks.marks)
ORDER BY m.score DESC, s.name ASC;

-- Q5: Cross-schema report (read-only analytics; NO physical cross-DB FKs)
SELECT '--- Q5: Complete Student Transcript Report ---' AS query_label;
SELECT s.id AS student_id,
       s.name AS student_name,
       c.code AS course_code,
       c.title AS course_title,
       m.score,
       m.grade,
       CASE
           WHEN m.score >= 85 THEN 'DISTINCTION'
           WHEN m.score >= 70 THEN 'FIRST CLASS'
           WHEN m.score >= 60 THEN 'SECOND CLASS'
           ELSE 'PASS'
       END AS classification
FROM wipro_day13_marks.marks m
JOIN wipro_day13_student.students s ON s.id = m.student_id
JOIN wipro_day13_course.courses c  ON c.id = m.course_id
ORDER BY s.id, c.code;

-- Q6: NOT EXISTS subquery — Courses with zero recorded marks
SELECT '--- Q6: Courses Without Any Marks Yet ---' AS query_label;
SELECT c.id, c.code, c.title, c.department
FROM wipro_day13_course.courses c
WHERE NOT EXISTS (
    SELECT 1
    FROM wipro_day13_marks.marks m
    WHERE m.course_id = c.id
)
ORDER BY c.code;

-- Q7: Per-student GPA-style summary with GROUP BY + HAVING
SELECT '--- Q7: Student Average Performance Summary ---' AS query_label;
SELECT s.id, s.name, s.department,
       COUNT(m.id)            AS courses_evaluated,
       ROUND(AVG(m.score), 2) AS avg_score
FROM wipro_day13_student.students s
JOIN wipro_day13_marks.marks m ON m.student_id = s.id
GROUP BY s.id, s.name, s.department
HAVING COUNT(m.id) >= 2
ORDER BY avg_score DESC;

-- Q8: Data Integrity Audit — Orphan check for logical foreign keys
SELECT '--- Q8: Cross-Service Orphan Reference Check ---' AS query_label;
SELECT
    (SELECT COUNT(*) FROM wipro_day13_marks.marks m
     LEFT JOIN wipro_day13_student.students s ON s.id = m.student_id
     WHERE s.id IS NULL) AS orphan_student_refs,
    (SELECT COUNT(*) FROM wipro_day13_marks.marks m
     LEFT JOIN wipro_day13_course.courses c ON c.id = m.course_id
     WHERE c.id IS NULL) AS orphan_course_refs;

-- Q9: Overall dataset summary
SELECT '--- Q9: Overall KPI Summary ---' AS query_label;
SELECT
    (SELECT COUNT(*) FROM wipro_day13_student.students) AS total_students,
    (SELECT COUNT(*) FROM wipro_day13_course.courses)   AS total_courses,
    (SELECT COUNT(*) FROM wipro_day13_marks.marks)      AS total_marks_records,
    (SELECT ROUND(AVG(score), 2) FROM wipro_day13_marks.marks) AS overall_avg_score,
    (SELECT COUNT(*) FROM wipro_day13_marks.student_events_log) AS logged_events;
