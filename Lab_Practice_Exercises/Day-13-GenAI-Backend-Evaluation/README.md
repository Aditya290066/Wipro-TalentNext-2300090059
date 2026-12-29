# Day 13 — GenAI and Backend Evaluation

**Module:** Backend Development

## Aim

Complete GenAI-assisted backend engineering tasks (test generation, exception debugging, SQL verification, code review) and a full microservices backend mini-project.

## Technologies Used

Java 21, Maven, Spring Boot 3.4.5, Spring Cloud 2024.0.1, Eureka, Gateway, OpenFeign, Resilience4J, Kafka, OpenAPI 2.8.6, MySQL 9.3.0, JUnit 5, Mockito

## Concepts Covered

API test-case design, exception debugging, cross-schema SQL analysis, code review checklist, full microservices mini-project architecture & ER diagrams

## Individual Exercises

| Exercise | Folder | Source Code |
| --- | --- | --- |
| Exercise 01 — REST API Test Case Generation | [Exercise-01-REST-API-Test-Case-Generation/](./Exercise-01-REST-API-Test-Case-Generation) | [Source-Code/](./Exercise-01-REST-API-Test-Case-Generation/Source-Code) |
| Exercise 02 — Exception Debugging | [Exercise-02-Exception-Debugging/](./Exercise-02-Exception-Debugging) | [Source-Code/](./Exercise-02-Exception-Debugging/Source-Code) |
| Exercise 03 — SQL Query Generation | [Exercise-03-SQL-Query-Generation/](./Exercise-03-SQL-Query-Generation) | [Source-Code/](./Exercise-03-SQL-Query-Generation/Source-Code) |
| Exercise 04 — Code Review | [Exercise-04-Code-Review/](./Exercise-04-Code-Review) | [Source-Code/](./Exercise-04-Code-Review/Source-Code) |
| Exercise 05 — Backend Mini Project | [Exercise-05-Backend-Mini-Project/](./Exercise-05-Backend-Mini-Project) | [Source-Code/](./Exercise-05-Backend-Mini-Project/Source-Code) |

## Implementation Summary

Combines four practical evaluation artifacts (`rest-api-test-cases.md`, `debugging-walkthrough.md`, `generated-queries.sql`, `code-review-checklist.md`) with a complete five-service Student Management mini-project (`eureka-server`, `api-gateway`, `student-service`, `course-service`, `marks-service`) plus KRaft `docker-compose.yml`, Mermaid architecture/ER diagrams, SQL scripts, and Postman collection.

## Supporting Files

- Database script: [`Database/01-student-db.sql`](./Database/01-student-db.sql)
- Database script: [`Database/02-course-db.sql`](./Database/02-course-db.sql)
- Database script: [`Database/03-marks-db.sql`](./Database/03-marks-db.sql)
- Database script: [`Database/04-verify-all.sql`](./Database/04-verify-all.sql)
- Postman collection: [`Postman/Day-13-Backend-Mini-Project.postman_collection.json`](./Postman/Day-13-Backend-Mini-Project.postman_collection.json)
- Reference document: [`Exercise-01-REST-API-Test-Case-Generation/Source-Code/rest-api-test-cases.md`](./Exercise-01-REST-API-Test-Case-Generation/Source-Code/rest-api-test-cases.md)
- Reference document: [`Exercise-02-Exception-Debugging/Source-Code/debugging-walkthrough.md`](./Exercise-02-Exception-Debugging/Source-Code/debugging-walkthrough.md)
- Reference document: [`Exercise-04-Code-Review/Source-Code/code-review-checklist.md`](./Exercise-04-Code-Review/Source-Code/code-review-checklist.md)
- Reference document: [`Exercise-05-Backend-Mini-Project/Documentation/architecture-diagram.md`](./Exercise-05-Backend-Mini-Project/Documentation/architecture-diagram.md)
- Reference document: [`Exercise-05-Backend-Mini-Project/Documentation/er-diagram.md`](./Exercise-05-Backend-Mini-Project/Documentation/er-diagram.md)

## Output Screenshots

> **Screenshot Status:** No day-specific screenshots are currently saved for this day. The image file(s) present in this day's `Screenshots/` folders are identical copies of earlier days' captures (preserved untouched and intentionally **not** embedded here to avoid mislabeling):
> - `Screenshot 2026-12-29 at 9.26.00 PM.png` — matches Day 07 Exercise 01 — Monolithic Student App Maven test output (`Tests run: 3, Failures: 0, Errors: 0, Skipped: 0 — BUILD SUCCESS`)
> - `Screenshot 2026-12-29 at 9.26.45 PM.png` — matches Day 07 Exercise 01 — `Day07MonolithApplication` Spring Boot startup on port `8110`
>
> Capture and save dedicated screenshots for this day inside the corresponding `Screenshots/` folders before final review.

## Result

All evaluation deliverables and five microservices projects are implemented cleanly with automated tests and retained technical diagrams.

## Navigation

[Back to Main README](../../README.md) | [Previous Day (12)](../Day-12-Apache-Kafka/README.md) | [Next Day (14)](../Day-14-React-Introduction-Setup/README.md)
