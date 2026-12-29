# Day 07 — Introduction to Microservices

**Module:** Backend Development

## Aim

Build a modular monolithic Student Management application, document module dependencies and Mermaid architecture/ER diagrams, and compare monolith vs. microservices.

## Technologies Used

Java 21, Maven, Spring Boot 3.4.5, Spring Data JPA, MySQL 9.3.0, Mermaid, Postman

## Concepts Covered

Monolithic architecture, modular packages (`department`, `student`, `course`, `marks`), module dependencies, Mermaid `flowchart TD` & `erDiagram`, monolith vs. microservices trade-offs

## Individual Exercises

| Exercise | Folder | Source Code |
| --- | --- | --- |
| Exercise 01 — Monolithic Student App | [Exercise-01-Monolithic-Student-App/](./Exercise-01-Monolithic-Student-App) | [Source-Code/](./Exercise-01-Monolithic-Student-App/Source-Code) |
| Exercise 02 — Module Dependencies | [Exercise-02-Module-Dependencies/](./Exercise-02-Module-Dependencies) | Conceptual / shared project |
| Exercise 03 — Architecture Diagram | [Exercise-03-Architecture-Diagram/](./Exercise-03-Architecture-Diagram) | Conceptual / shared project |
| Exercise 04 — Monolith vs Microservices | [Exercise-04-Monolith-vs-Microservices/](./Exercise-04-Monolith-vs-Microservices) | Conceptual / shared project |

## Implementation Summary

Provides a single deployable Spring Boot monolith (`wipro_day07_monolith`) containing Department, Student, Course, and Marks CRUD modules, alongside retained architecture/ER diagram Markdown (`ARCHITECTURE_DIAGRAM.md`) and a detailed monolith vs. microservices comparison (`MONOLITH_VS_MICROSERVICES.md`).

## Supporting Files

- Database script: [`Database/01-schema.sql`](./Database/01-schema.sql)
- Database script: [`Database/02-sample-data.sql`](./Database/02-sample-data.sql)
- Database script: [`Database/03-verification-queries.sql`](./Database/03-verification-queries.sql)
- Postman collection: [`Postman/Day-07-Monolithic-Student-App.postman_collection.json`](./Postman/Day-07-Monolithic-Student-App.postman_collection.json)
- Reference document: [`Exercise-03-Architecture-Diagram/ARCHITECTURE_DIAGRAM.md`](./Exercise-03-Architecture-Diagram/ARCHITECTURE_DIAGRAM.md)
- Reference document: [`Exercise-04-Monolith-vs-Microservices/MONOLITH_VS_MICROSERVICES.md`](./Exercise-04-Monolith-vs-Microservices/MONOLITH_VS_MICROSERVICES.md)

## Output Screenshots

### Exercise 01 — Monolithic Student App

#### Output 1 — Day 07 Exercise 01 — Monolithic Student App Maven test output (`Tests run: 3, Failures: 0, Errors: 0, Skipped: 0 — BUILD SUCCESS`)

![Day 07 Exercise 01 — Monolithic Student App Maven test output (`Tests run: 3, Failures: 0, Errors: 0, Skipped: 0 — BUILD SUCCESS`)](./Exercise-01-Monolithic-Student-App/Screenshots/Screenshot%202026-12-29%20at%209.26.00%E2%80%AFPM.png)

#### Output 2 — Day 07 Exercise 01 — `Day07MonolithApplication` Spring Boot startup on port `8110`

![Day 07 Exercise 01 — `Day07MonolithApplication` Spring Boot startup on port `8110`](./Exercise-01-Monolithic-Student-App/Screenshots/Screenshot%202026-12-29%20at%209.26.45%E2%80%AFPM.png)

## Result

Complete monolithic application, diagrams, comparison, SQL scripts, and Postman collection verified with captured Maven test and startup screenshots.

## Navigation

[Back to Main README](../../README.md) | [Previous Day (06)](../Day-06-OpenAPI-Documentation/README.md) | [Next Day (08)](../Day-08-Monolith-to-Microservices/README.md)
