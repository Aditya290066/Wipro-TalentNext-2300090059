# Day 13 — Exercise 01: REST API Test Case Generation & Verification

> **Provenance note:** These test cases were **authored in-session** (no fabricated external LLM transcripts) and **actually executed** via JUnit 5 / MockMvc (`StudentControllerIntegrationTest`, `MarkControllerIntegrationTest`, `CourseControllerIntegrationTest`) and live HTTP calls against the Day 13 Student Management microservices.

## 1. Student Service (`POST /api/students`, `GET /api/students`, `GET /api/students/{id}/details`)

| ID | Category | Endpoint | Input Summary | Expected Status | Expected Assertion | Verification Method |
| --- | --- | --- | --- | --- | --- | --- |
| TC-01 | Positive | `GET /api/students` | Seeded DB | `200 OK` | Returns list containing `aarav.sharma@wipro.edu` | MockMvc (`tc01_getAllStudentsReturns200`) + Live HTTP |
| TC-02 | Positive | `POST /api/students` | Valid name, email, department, semester `4` | `201 Created` | Persists student, returns `id` & normalized lowercase email | MockMvc (`tc02_registerValidStudentReturns201`) |
| TC-03 | Boundary | `POST /api/students` | `semester = 1` and `semester = 8` | `201 Created` | Both inclusive bounds accepted | MockMvc (`tc03_registerBoundarySemester1And8Return201`) |
| TC-04 | Negative / Boundary | `POST /api/students` | `semester = 9` (above max `8`) | `400 Bad Request` | `validationErrors.semester` present | MockMvc (`tc04_registerInvalidSemesterReturns400`) + Live HTTP |
| TC-05 | Negative | `POST /api/students` | Blank `name` + malformed email `not-an-email` | `400 Bad Request` | `validationErrors.name` & `validationErrors.email` present | MockMvc (`tc05_registerMissingNameAndBadEmailReturns400`) |
| TC-06 | Duplicate / Conflict | `POST /api/students` | Duplicate email `AARAV.SHARMA@WIPRO.EDU` (case-insensitive) | `409 Conflict` | `status: 409`, `error: "Conflict"` (not unhandled `500`) | MockMvc (`tc06_registerDuplicateEmailReturns409Conflict`) + Live HTTP |
| TC-07 | Negative (Not Found) | `GET /api/students/9999` | Non-existent ID | `404 Not Found` | `status: 404` structured `ApiErrorResponse` | MockMvc (`tc07_getMissingStudentReturns404`) + Live HTTP |
| TC-08 | Integration / Feign | `GET /api/students/{id}/details` | Existing student with marks + courses | `200 OK` | Combined `student`, `marks`, `courses`, flags `true` | MockMvc (`tc08_getStudentDetailsAggregatesDownstreamData`) + Live HTTP |
| TC-09 | Resilience4J Fallback | `AcademicClientService.fetchCourse` | Downstream failure simulated | Degraded DTO | Returns course code `UNAVAILABLE` and empty marks list | Unit test (`fallbackReturnsGracefulDegradedCourseAndEmptyMarks`) |

## 2. Course Service (`GET/POST /api/courses`)

| ID | Category | Endpoint | Input Summary | Expected Status | Expected Assertion | Verification Method |
| --- | --- | --- | --- | --- | --- | --- |
| TC-10 | Positive | `GET /api/courses` | Seeded DB | `200 OK` | Returns `CS301` course | MockMvc (`getAllCoursesReturnsSeededCourse`) + Live HTTP |
| TC-11 | Boundary / Negative | `POST /api/courses` | `credits = 9` (outside `1..6`) | `400 Bad Request` | `validationErrors.credits` present | MockMvc (`createCourseWithInvalidCreditsReturns400`) |
| TC-12 | Duplicate | `POST /api/courses` | Existing code `CS301` | `409 Conflict` | `status: 409` | MockMvc (`createDuplicateCourseReturns409`) |
| TC-13 | Negative (Not Found) | `GET /api/courses/999` | Non-existent ID | `404 Not Found` | `status: 404` | MockMvc (`getMissingCourseReturns404`) |

## 3. Marks Service (`GET/POST /api/marks`)

| ID | Category | Endpoint | Input Summary | Expected Status | Expected Assertion | Verification Method |
| --- | --- | --- | --- | --- | --- | --- |
| TC-14 | Positive | `GET /api/marks/student/1` | Existing student ID `1` | `200 OK` | Returns score `92`, grade `A+` | MockMvc (`getMarksByStudentReturnsRecords`) + Live HTTP |
| TC-15 | Positive | `POST /api/marks` | `score = 84`, `examType = "midterm"` | `201 Created` | Auto-computes `grade = "A"`, uppercases `MIDTERM` | MockMvc (`createMarkAutoComputesGrade`) |
| TC-16 | Boundary / Negative | `POST /api/marks` | `score = 105` (outside `0..100`) | `400 Bad Request` | `validationErrors.score` present | MockMvc (`createMarkOutOfRangeScoreReturns400`) + Live HTTP |
| TC-17 | Negative (Not Found) | `GET /api/marks/999` | Non-existent ID | `404 Not Found` | `status: 404` | MockMvc (`getMissingMarkReturns404`) |
| TC-18 | Kafka Consumer (Valid) | `StudentEventConsumer.consume` | Valid `STUDENT_CREATED` JSON | Persisted log | `StudentEventLogRepository.save()` with `studentId=7` | Mockito (`consumesValidStudentCreatedEventAndPersistsLog`) |
| TC-19 | Kafka Consumer (Error) | `StudentEventConsumer.consume` | Malformed JSON `{not-valid-json` | Graceful log | Saves `eventType="PARSE_ERROR"` without crashing listener | Mockito (`handlesMalformedJsonPayloadGracefully`) |
