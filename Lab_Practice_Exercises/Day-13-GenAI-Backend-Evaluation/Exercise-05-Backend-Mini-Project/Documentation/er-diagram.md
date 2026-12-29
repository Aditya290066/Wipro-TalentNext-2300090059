# Day 13 — Database ER Diagram (Database-per-Service Pattern)

> Each microservice owns an **isolated MySQL schema**. Cross-service references (`student_id`, `course_id`) are **logical references only** — zero physical cross-database foreign keys exist.

```mermaid
erDiagram
    STUDENTS {
        BIGINT id PK "AUTO_INCREMENT"
        VARCHAR name "NOT NULL (100)"
        VARCHAR email UK "UNIQUE, NOT NULL (150)"
        VARCHAR department "NOT NULL (80)"
        INT semester "CHECK 1..8"
        TIMESTAMP created_at "DEFAULT CURRENT_TIMESTAMP"
    }

    COURSES {
        BIGINT id PK "AUTO_INCREMENT"
        VARCHAR code UK "UNIQUE, NOT NULL (20)"
        VARCHAR title "NOT NULL (120)"
        INT credits "CHECK 1..6"
        VARCHAR department "NOT NULL (80)"
    }

    MARKS {
        BIGINT id PK "AUTO_INCREMENT"
        BIGINT student_id "Logical ref -> wipro_day13_student.students(id)"
        BIGINT course_id "Logical ref -> wipro_day13_course.courses(id)"
        INT score "CHECK 0..100"
        VARCHAR grade "NOT NULL (5)"
        VARCHAR exam_type "DEFAULT FINAL"
    }

    STUDENT_EVENTS_LOG {
        BIGINT id PK "AUTO_INCREMENT"
        BIGINT student_id "Logical ref -> students(id)"
        VARCHAR event_type "NOT NULL (40)"
        VARCHAR payload "NOT NULL (500)"
        TIMESTAMP received_at "DEFAULT CURRENT_TIMESTAMP"
    }

    STUDENTS ||..o{ MARKS : "logical student_id (HTTP/Feign)"
    COURSES ||..o{ MARKS : "logical course_id (HTTP/Feign)"
    STUDENTS ||..o{ STUDENT_EVENTS_LOG : "async Kafka student-events"
```

## Schema Ownership Summary
| Service | Schema | Tables |
| --- | --- | --- |
| `student-service` | `wipro_day13_student` | `students` |
| `course-service` | `wipro_day13_course` | `courses` |
| `marks-service` | `wipro_day13_marks` | `marks`, `student_events_log` |
