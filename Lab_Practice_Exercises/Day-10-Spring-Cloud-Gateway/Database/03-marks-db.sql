CREATE DATABASE IF NOT EXISTS wipro_day10_marks;
USE wipro_day10_marks;

DROP TABLE IF EXISTS marks;
CREATE TABLE marks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    score INT NOT NULL,
    grade VARCHAR(5) NOT NULL,
    exam_type VARCHAR(40) NOT NULL
);

INSERT INTO marks (student_id, course_id, score, grade, exam_type) VALUES
(1, 1, 92, 'A+', 'Final'),
(1, 2, 86, 'A', 'Final'),
(2, 3, 78, 'B+', 'Midterm'),
(3, 1, 88, 'A', 'Final'),
(4, 4, 81, 'A', 'Midterm');
