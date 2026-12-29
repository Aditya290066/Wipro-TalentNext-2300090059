# Day 08 — Monolith to Microservices

**Module:** Backend Development

## Aim

Decompose the monolithic Student Management app into three independent Spring Boot microservices with separate MySQL databases.

## Technologies Used

Java 21, Maven, Spring Boot 3.4.5, Spring Data JPA, MySQL 9.3.0, Postman

## Concepts Covered

Database-per-service pattern, independent ports (`8081`, `8082`, `8083`), decoupled scalar IDs (`studentId`, `courseId`), separate Postman collections

## Individual Exercises

| Exercise | Folder | Source Code |
| --- | --- | --- |
| Exercise 01 — Independent Services | [Exercise-01-Independent-Services/](./Exercise-01-Independent-Services) | [Source-Code/](./Exercise-01-Independent-Services/Source-Code) |
| Exercise 02 — Controllers and Services | [Exercise-02-Controllers-and-Services/](./Exercise-02-Controllers-and-Services) | Conceptual / shared project |
| Exercise 03 — Separate Databases | [Exercise-03-Separate-Databases/](./Exercise-03-Separate-Databases) | Conceptual / shared project |
| Exercise 04 — Postman Testing | [Exercise-04-Postman-Testing/](./Exercise-04-Postman-Testing) | Conceptual / shared project |

## Implementation Summary

Splits Day 07 into `student-service` (`8081`, `wipro_day08_student`), `course-service` (`8082`, `wipro_day08_course`), and `marks-service` (`8083`, `wipro_day08_marks`) under `Exercise-01-Independent-Services/Source-Code/`, with zero shared JPA entities and three separate Postman collections.

## Supporting Files

- Database script: [`Database/01-student-db.sql`](./Database/01-student-db.sql)
- Database script: [`Database/02-course-db.sql`](./Database/02-course-db.sql)
- Database script: [`Database/03-marks-db.sql`](./Database/03-marks-db.sql)
- Database script: [`Database/04-verify-all.sql`](./Database/04-verify-all.sql)
- Postman collection: [`Postman/Day-08-Course-Service.postman_collection.json`](./Postman/Day-08-Course-Service.postman_collection.json)
- Postman collection: [`Postman/Day-08-Marks-Service.postman_collection.json`](./Postman/Day-08-Marks-Service.postman_collection.json)
- Postman collection: [`Postman/Day-08-Student-Service.postman_collection.json`](./Postman/Day-08-Student-Service.postman_collection.json)

## Output Screenshots

> **Screenshot Status:** No day-specific screenshots are currently saved for this day. The image file(s) present in this day's `Screenshots/` folders are identical copies of earlier days' captures (preserved untouched and intentionally **not** embedded here to avoid mislabeling):
> - `Screenshot 2026-12-29 at 9.26.00 PM.png` — matches Day 07 Exercise 01 — Monolithic Student App Maven test output (`Tests run: 3, Failures: 0, Errors: 0, Skipped: 0 — BUILD SUCCESS`)
> - `Screenshot 2026-12-29 at 9.26.45 PM.png` — matches Day 07 Exercise 01 — `Day07MonolithApplication` Spring Boot startup on port `8110`
>
> Capture and save dedicated screenshots for this day inside the corresponding `Screenshots/` folders before final review.

## Result

All three independent microservices, separate schemas, SQL scripts, and Postman collections are implemented cleanly.

## Navigation

[Back to Main README](../../README.md) | [Previous Day (07)](../Day-07-Introduction-to-Microservices/README.md) | [Next Day (09)](../Day-09-Netflix-OSS-Spring-Cloud/README.md)
