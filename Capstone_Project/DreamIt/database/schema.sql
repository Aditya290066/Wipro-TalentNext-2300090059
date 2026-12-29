-- DreamIT University Placement Management System
-- Consolidated database-per-service schema reference for university submission.
-- Runtime schema creation is executed automatically by Flyway inside each microservice.

-- 1. dreamit_auth (users, refresh_tokens)
-- 2. dreamit_student (students, academic_details, student_skills, semester_results)
-- 3. dreamit_company (companies, recruiters)
-- 4. dreamit_placement (placement_drives, outbox_events)
-- 5. dreamit_eligibility (eligibility_criteria)
-- 6. dreamit_application (applications, application_status_history, test_results, interviews, selection_results, outbox_events)
-- 7. dreamit_notification (notifications)

-- Physical Flyway migration sources live under:
-- backend/<service-name>/src/main/resources/db/migration/V1__init.sql
