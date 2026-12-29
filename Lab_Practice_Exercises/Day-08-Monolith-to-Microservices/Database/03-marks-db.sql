-- Day 08: Isolated Marks Service Database (wipro_day08_marks)
-- No cross-database foreign keys: stores student_id and course_id by value.
CREATE DATABASE IF NOT EXISTS wipro_day08_marks
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE wipro_day08_marks;

CREATE TABLE IF NOT EXISTS marks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    score INT NOT NULL,
    grade VARCHAR(5) NOT NULL,
    exam_type VARCHAR(40) NOT NULL
);

INSERT IGNORE INTO marks (id, student_id, course_id, score, grade, exam_type) VALUES
  (1, 1, 1, 92, 'A+', 'FINAL'),
  (2, 1, 2, 85, 'A',  'FINAL'),
  (3, 2, 1, 88, 'A',  'FINAL'),
  (4, 3, 3, 79, 'B+', 'MIDTERM');
