# Day 13 — Exercise 02: Exception Debugging Walkthrough

## Bug Investigated
**Symptom:** Registering a student with an already-existing email (or different letter casing like `AARAV.SHARMA@WIPRO.EDU`) triggered an unhandled `org.springframework.dao.DataIntegrityViolationException` (`Duplicate entry ... for key 'students.uk_students_email'`), causing Spring Boot to return **HTTP `500 Internal Server Error`** instead of a meaningful client error.

## Root Cause Analysis
1. Missing `@Valid` request validation allowed malformed payloads straight into JPA/MySQL.
2. No email normalization (`trim().toLowerCase()`) or proactive `existsByEmailIgnoreCase(...)` check existed in the service layer.
3. No `@RestControllerAdvice` handler caught `DuplicateStudentException` or concurrent `DataIntegrityViolationException` race conditions.
4. Controller returned the raw JPA `@Entity` instead of a stable response DTO.

## Fix Implemented & Verified
See [`After-DuplicateEmailFixed.java.txt`](./After-DuplicateEmailFixed.java.txt) and the live implementation inside `Exercise-05-Backend-Mini-Project/Source-Code/student-service/`.

- Added `StudentRequest` record with Jakarta Bean Validation (`@NotBlank`, `@Email`, `@Min(1)`, `@Max(8)`).
- Added `DuplicateStudentException` thrown proactively before `save()`.
- Added `GlobalExceptionHandler` (`@RestControllerAdvice`) returning structured `ApiErrorResponse` JSON with HTTP `409 Conflict` for both `DuplicateStudentException` and fallback `DataIntegrityViolationException` (concurrent inserts).
- Verified by:
  - JUnit/Mockito: `StudentServiceTest.registerDuplicateEmailThrowsConflictException`
  - MockMvc: `StudentControllerIntegrationTest.tc06_registerDuplicateEmailReturns409Conflict`
  - Live HTTP call via API Gateway returning `409 Conflict` with structured JSON error payload.
