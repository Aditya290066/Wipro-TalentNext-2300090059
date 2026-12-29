CREATE DATABASE IF NOT EXISTS wipro_day12_marks;
USE wipro_day12_marks;

DROP TABLE IF EXISTS marks;
DROP TABLE IF EXISTS received_events;

CREATE TABLE marks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    student_name VARCHAR(100) NOT NULL,
    course_code VARCHAR(20) NOT NULL,
    score INT NOT NULL,
    grade VARCHAR(10) NOT NULL,
    status VARCHAR(30) NOT NULL
);

CREATE TABLE received_events (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    event_id VARCHAR(64) NOT NULL UNIQUE,
    event_type VARCHAR(40) NOT NULL,
    student_id BIGINT NOT NULL,
    student_name VARCHAR(100) NOT NULL,
    student_email VARCHAR(120) NOT NULL,
    department VARCHAR(80) NOT NULL,
    semester INT NOT NULL,
    topic VARCHAR(80) NOT NULL,
    received_at VARCHAR(40) NOT NULL
);

INSERT INTO marks (student_id, student_name, course_code, score, grade, status) VALUES
(1, 'Aarav Sharma', 'CS501', 90, 'A+', 'EVALUATED'),
(2, 'Diya Patel', 'IT501', 84, 'A', 'EVALUATED');
