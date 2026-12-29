-- Day 13: Marks Service Isolated Database Schema
-- Database: wipro_day13_marks
-- Logical references: student_id -> wipro_day13_student.students(id), course_id -> wipro_day13_course.courses(id)
-- No physical cross-database FK constraints are declared.

CREATE DATABASE IF NOT EXISTS wipro_day13_marks
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE wipro_day13_marks;

DROP TABLE IF EXISTS student_events_log;
DROP TABLE IF EXISTS marks;

CREATE TABLE marks (
    id         BIGINT      NOT NULL AUTO_INCREMENT,
    student_id BIGINT      NOT NULL,
    course_id  BIGINT      NOT NULL,
    score      INT         NOT NULL,
    grade      VARCHAR(5)  NOT NULL,
    exam_type  VARCHAR(30) NOT NULL DEFAULT 'FINAL',
    PRIMARY KEY (id),
    CONSTRAINT chk_marks_score CHECK (score BETWEEN 0 AND 100),
    INDEX idx_marks_student_id (student_id),
    INDEX idx_marks_course_id (course_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE student_events_log (
    id         BIGINT       NOT NULL AUTO_INCREMENT,
    student_id BIGINT       NOT NULL,
    event_type VARCHAR(40)  NOT NULL,
    payload    VARCHAR(500) NOT NULL,
    received_at TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    INDEX idx_events_student_id (student_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO marks (id, student_id, course_id, score, grade, exam_type) VALUES
    (1, 1, 1, 92, 'A+', 'FINAL'),
    (2, 1, 2, 85, 'A',  'FINAL'),
    (3, 2, 1, 88, 'A',  'FINAL'),
    (4, 2, 5, 94, 'A+', 'FINAL'),
    (5, 3, 3, 76, 'B+', 'FINAL'),
    (6, 4, 1, 81, 'A',  'FINAL'),
    (7, 4, 4, 69, 'B',  'FINAL'),
    (8, 5, 3, 58, 'C',  'FINAL');

INSERT INTO student_events_log (student_id, event_type, payload) VALUES
    (1, 'SEEDED', '{"studentId":1,"email":"aarav.sharma@wipro.edu","action":"INITIAL_LOAD"}');
