# DreamIT — Final Capstone Project Report

**Title:** DreamIT — University Placement Management System  
**Tagline:** *Connecting Talent with Opportunities.*  

## Abstract
DreamIT is a centralized, full-stack university placement management platform designed using a **React 19 + Vite + Tailwind CSS v4** frontend connected through a **Spring Cloud API Gateway** to **seven independently deployable Spring Boot 3.4.5 microservices** with **database-per-service MySQL persistence**, **RSA-2048 JWT authentication**, **Netflix Eureka discovery**, **OpenFeign synchronous calls**, **Resilience4j circuit breakers**, and **Apache Kafka (KRaft)** event-driven notifications via the **Transactional Outbox** pattern.

## Architecture & Module Summary
1. **Eureka Discovery Server (`discovery-server`, 8761)** — Dynamic service registry.
2. **Spring Cloud API Gateway (`api-gateway`, 8080)** — Central entry point, RSA JWT validation, CORS, correlation IDs.
3. **AuthService (`auth-service`, 8081, `dreamit_auth`)** — BCrypt hashing, RSA-2048 JWT + JWK Set, refresh token rotation via HttpOnly cookie.
4. **StudentService (`student-service`, 8082, `dreamit_student`)** — Profiles, academics, verification reset on update, PDF resume storage.
5. **CompanyService (`company-service`, 8083, `dreamit_company`)** — Companies, recruiter approvals, AuthService status sync.
6. **PlacementService (`placement-service`, 8084, `dreamit_placement`)** — Drives lifecycle + Kafka outbox producer.
7. **EligibilityService (`eligibility-service`, 8085, `dreamit_eligibility`)** — Inclusive CGPA/backlog/department/verification checks + Resilience4j CB.
8. **ApplicationService (`application-service`, 8086, `dreamit_application`)** — Applications (`UNIQUE(student_id, drive_id)`), tests, interviews, selections, analytics, Kafka outbox.
9. **NotificationService (`notification-service`, 8087, `dreamit_notification`)** — Idempotent Kafka consumer storing persistent notifications.

## Key Case Study (Minimum CGPA 7.0)
- `student@dreamit.com` (CGPA `9.02`, 0 backlogs) → **Eligible** → can apply, tracked through tests/interviews/selection.
- Boundary student (CGPA `7.00`, 0 backlogs) → **Eligible** (`>=` inclusive comparison).
- `ineligible@dreamit.com` (CGPA `6.50`, 0 backlogs) → **Not Eligible** → blocked server-side with HTTP `422 Unprocessable Entity` and explicit reason.

## Limitations & Environment Notes
- Docker and Kafka CLI were not installed on the development MacBook at build time; Docker Compose manifests and Dockerfiles are provided for full deployment once Docker Desktop is available.
- Live runtime verification against MySQL and Kafka containers requires Docker or local MySQL/Kafka instances.
