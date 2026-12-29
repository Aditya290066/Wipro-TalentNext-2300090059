# DreamIT — Database-per-Service Design

Each microservice owns a dedicated `utf8mb4` MySQL schema managed via **Flyway** (`V1__init.sql`, `ddl-auto=validate`). Cross-service relationships use logical IDs rather than cross-database foreign keys.

| Microservice | Schema | Tables |
| --- | --- | --- |
| `auth-service` | `dreamit_auth` | `users`, `refresh_tokens` |
| `student-service` | `dreamit_student` | `students`, `academic_details`, `student_skills`, `semester_results` |
| `company-service` | `dreamit_company` | `companies`, `recruiters` |
| `placement-service` | `dreamit_placement` | `placement_drives`, `outbox_events` |
| `eligibility-service` | `dreamit_eligibility` | `eligibility_criteria` |
| `application-service` | `dreamit_application` | `applications` (`UNIQUE(student_id, drive_id)`), `application_status_history`, `test_results`, `interviews`, `selection_results`, `outbox_events` |
| `notification-service` | `dreamit_notification` | `notifications` (`UNIQUE(event_id)`) |

```mermaid
erDiagram
  USERS ||--o{ REFRESH_TOKENS : has
  STUDENTS ||--|| ACADEMIC_DETAILS : owns
  STUDENTS ||--o{ STUDENT_SKILLS : lists
  STUDENTS ||--o{ SEMESTER_RESULTS : tracks
  COMPANIES ||--o{ RECRUITERS : employs
  APPLICATIONS ||--o{ APPLICATION_STATUS_HISTORY : records
  APPLICATIONS ||--o{ TEST_RESULTS : has
  APPLICATIONS ||--o{ INTERVIEWS : schedules
  APPLICATIONS ||--o| SELECTION_RESULTS : yields
```
